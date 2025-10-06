const SpeechRecognition = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;

export function parseVoiceCommand(transcript) {
  if (!transcript) return null;
  const text = transcript.toLowerCase().trim();

  if (text.startsWith('schreib') || text.startsWith('fuege') || text.includes('einkaufszettel')) {
    const match = text.match(/(?:schreib|schreibe|fuege|setz[e]?)(?:\s+auf)?(?:\s+meinen)?\s+einkaufs(?:zettel|liste)?\s+(.*)/);
    if (match && match[1]) {
      const label = match[1].replace(/hinzu|bitte|dazu|auf\s*$/g, '').trim();
      return label ? { type: 'shopping:add', payload: { label } } : null;
    }
  }

  if (text.includes('was') && text.includes('plan')) {
    const days = ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag'];
    const slots = [
      { key: 'breakfast', variants: ['fruehstueck', 'fruhstuck', 'morgen'] },
      { key: 'lunch', variants: ['mittag', 'mittagessen'] },
      { key: 'dinner', variants: ['abendessen', 'abend', 'abends'] },
      { key: 'snack', variants: ['snack', 'zwischenmahlzeit'] }
    ];
    const day = days.find((d) => text.includes(d));
    const slot = slots.find((slot) => slot.variants.some((variant) => text.includes(variant)))?.key ?? 'dinner';
    if (day) {
      return { type: 'planning:query', payload: { day, slot } };
    }
  }

  if (text.includes('atem') || text.includes('ruhe') || text.includes('beruhige')) {
    return { type: 'wellbeing:breath' };
  }

  if (text.includes('affirmation') || text.includes('motivieren') || text.includes('lob mich')) {
    return { type: 'wellbeing:affirmation' };
  }

  if (text.includes('hilfe') && text.includes('geraet')) {
    return { type: 'household:prompt' };
  }

  return null;
}

function downsampleBuffer(buffer, inputSampleRate, targetSampleRate) {
  if (targetSampleRate === inputSampleRate) {
    return buffer;
  }
  const sampleRateRatio = inputSampleRate / targetSampleRate;
  const newLength = Math.round(buffer.length / sampleRateRatio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetBuffer = 0;
  while (offsetResult < result.length) {
    const nextOffsetBuffer = Math.round((offsetResult + 1) * sampleRateRatio);
    let accum = 0;
    let count = 0;
    for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i += 1) {
      accum += buffer[i];
      count += 1;
    }
    result[offsetResult] = accum / count;
    offsetResult += 1;
    offsetBuffer = nextOffsetBuffer;
  }
  return result;
}

function floatTo16BitPCM(float32Array) {
  const output = new Int16Array(float32Array.length);
  for (let i = 0; i < float32Array.length; i += 1) {
    const s = Math.max(-1, Math.min(1, float32Array[i]));
    output[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return output;
}

function bufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

class RealtimeVoiceSession {
  constructor(emit) {
    this.emit = emit;
    this.socket = null;
    this.stream = null;
    this.audioContext = null;
    this.processor = null;
    this.input = null;
    this.silenceGain = null;
    this.sampleRate = 16000;
    this.isRecording = false;
    this.waitingForFinal = false;
    this.closedByClient = false;
    this.autoCommitMs = 1800;
    this.maxRecordingMs = 10000;
    this.minSamplesForCommit = Math.round(16000 * 0.15);
    this.lastSpeechAt = 0;
    this.hasSpeech = false;
    this.listeningNotified = false;
    this.silenceThreshold = 0.008;
    this.totalSamplesSent = 0;
    this.sessionStartedAt = 0;
    this.endEmitted = false;
  }

  async start() {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Kein Zugriff auf Mikrofon verfuegbar.');
    }
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, sampleRate: 48000 } });
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    try {
      await this.audioContext.resume();
    } catch (error) {
      // ignore resume errors, continue with available context state
    }
    this.sampleRate = this.audioContext.sampleRate;
    this.input = this.audioContext.createMediaStreamSource(this.stream);
    this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);
    this.silenceGain = this.audioContext.createGain();
    this.silenceGain.gain.value = 0;
    this.input.connect(this.processor);
    this.processor.connect(this.silenceGain);
    this.silenceGain.connect(this.audioContext.destination);
    this.hasSpeech = false;
    this.listeningNotified = false;
    this.lastSpeechAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this.sessionStartedAt = this.lastSpeechAt;
    this.totalSamplesSent = 0;
    this.endEmitted = false;

    return new Promise((resolve, reject) => {
      const wsUrl = `${window.location.origin.replace(/^http/, 'ws')}/ws/speech`;
      this.socket = new WebSocket(wsUrl);
      const onError = (error) => {
        this.cleanup();
        reject(new Error(error?.message || 'Verbindung zum Realtime-Server fehlgeschlagen.'));
      };
      this.socket.onerror = onError;
      this.socket.onclose = () => {
        if (!this.waitingForFinal && !this.closedByClient) {
          this.emit({ type: 'error', message: 'Verbindung zum Realtime-Server beendet.' });
        }
        this.cleanup();
      };
      this.socket.onopen = () => {
        this.installHandlers();
        this.startStreaming();
        this.isRecording = true;
        this.emit({ type: 'system', message: 'Sprachaufnahme aktiv. Sprich jetzt, ich schliesse nach kurzer Pause automatisch.' });
        resolve();
      };
    });
  }

  installHandlers() {
    this.socket.onmessage = (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch (error) {
        this.emit({ type: 'error', message: 'Antwort vom Server konnte nicht gelesen werden.' });
        return;
      }
      switch (data.type) {
        case 'ready': {
          this.emit({ type: 'system', message: 'Realtime Sitzung bereit.' });
          break;
        }
        case 'partial': {
          this.emit({ type: 'partial', transcript: data.text });
          break;
        }
        case 'transcript': {
          this.waitingForFinal = false;
          this.emit({ type: 'result', transcript: data.text, command: parseVoiceCommand(data.text) });
          if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.closedByClient = true;
            this.socket.close();
          }
          if (!this.endEmitted) {
            this.emit({ type: 'end' });
            this.endEmitted = true;
          }
          break;
        }
        case 'error': {
          this.waitingForFinal = false;
          this.emit({ type: 'error', message: data.message || 'Unbekannter Realtime-Fehler.' });
          if (!this.endEmitted) {
            this.emit({ type: 'end' });
            this.endEmitted = true;
          }
          this.abort();
          break;
        }
        default: {
          // ignore other events
        }
      }
    };
  }

  startStreaming() {
    this.processor.onaudioprocess = (event) => {
      if (!this.isRecording || this.waitingForFinal || this.socket.readyState !== WebSocket.OPEN) {
        return;
      }
      const inputBuffer = event.inputBuffer.getChannelData(0);
      const downsampled = downsampleBuffer(inputBuffer, this.sampleRate, 16000);
      if (!downsampled.length) return;
      let sumSquares = 0;
      for (let i = 0; i < downsampled.length; i += 1) {
        const sample = downsampled[i];
        sumSquares += sample * sample;
      }
      const energy = Math.sqrt(sumSquares / downsampled.length);
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (energy > this.silenceThreshold) {
        this.lastSpeechAt = now;
        if (!this.hasSpeech) {
          this.hasSpeech = true;
          if (!this.listeningNotified) {
            this.listeningNotified = true;
            this.emit({ type: 'system', message: 'Ich hoere zu...' });
          }
        }
      } else if (this.hasSpeech && !this.waitingForFinal) {
        if (now - this.lastSpeechAt >= this.autoCommitMs) {
          this.hasSpeech = false;
          this.commit({ reason: 'silence' });
        }
      }
      const pcm = floatTo16BitPCM(downsampled);
      const base64 = bufferToBase64(pcm.buffer);
      this.socket.send(JSON.stringify({ type: 'audio', audio: base64 }));
      this.totalSamplesSent += downsampled.length;
      if (!this.waitingForFinal && this.totalSamplesSent > 0) {
        const elapsed = now - this.sessionStartedAt;
        if (elapsed >= this.maxRecordingMs) {
          this.commit({ reason: 'timeout' });
        }
      }
    };
  }

  commit({ force = false, reason = 'manual' } = {}) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN || this.waitingForFinal) {
      return;
    }
    const hasEnoughAudio = this.totalSamplesSent >= this.minSamplesForCommit;
    if (!force && !hasEnoughAudio) {
      const message = this.listeningNotified
        ? 'Ich habe zu wenig Sprache erkannt. Bitte versuche es erneut.'
        : 'Ich habe nichts gehoert. Bitte versuche es erneut.';
      this.emit({ type: 'error', message });
      if (reason !== 'manual') {
        if (!this.endEmitted) {
          this.emit({ type: 'end' });
          this.endEmitted = true;
        }
      } else {
        this.endEmitted = true;
      }
      this.abort();
      return;
    }
    if (reason === 'manual') {
      this.endEmitted = true;
    }
    if (reason === 'timeout') {
      this.emit({ type: 'system', message: 'Ich schliesse die Aufnahme, um das Gesagte zu verarbeiten.' });
    } else {
      this.emit({ type: 'system', message: 'Ich verarbeite dein Gesagtes...' });
    }
    this.waitingForFinal = true;
    this.socket.send(JSON.stringify({ type: 'commit' }));
  }

  stop() {
    this.isRecording = false;
    if (this.processor) {
      this.processor.disconnect();
      this.processor.onaudioprocess = null;
    }
    if (this.input) {
      this.input.disconnect();
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
    if (this.audioContext) {
      this.audioContext.close().catch(() => null);
    }
    this.commit({ reason: 'manual' });
    this.hasSpeech = false;
    this.listeningNotified = false;
    this.totalSamplesSent = 0;
  }

  abort() {
    this.isRecording = false;
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.closedByClient = true;
      this.socket.close();
    }
    this.cleanup();
  }

  cleanup() {
    if (this.processor) {
      this.processor.disconnect();
      this.processor.onaudioprocess = null;
    }
    if (this.input) {
      this.input.disconnect();
    }
    if (this.silenceGain) {
      this.silenceGain.disconnect();
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.audioContext) {
      this.audioContext.close().catch(() => null);
      this.audioContext = null;
    }
    this.waitingForFinal = false;
    this.closedByClient = false;
    this.hasSpeech = false;
    this.listeningNotified = false;
    this.lastSpeechAt = 0;
    this.totalSamplesSent = 0;
    this.sessionStartedAt = 0;
    this.endEmitted = false;
    this.socket = null;
  }
}

class LocalSpeechSession {
  constructor(emit) {
    this.emit = emit;
    this.recognition = null;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.lang = 'de-DE';
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
    }
  }

  start() {
    if (!this.recognition) {
      throw new Error('Lokale Spracherkennung nicht verfuegbar.');
    }
    this.recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? '';
      const isFinal = event.results?.[0]?.isFinal ?? false;
      if (isFinal) {
        this.emit({ type: 'result', transcript, command: parseVoiceCommand(transcript) });
      } else {
        this.emit({ type: 'partial', transcript });
      }
    };
    this.recognition.onerror = (event) => {
      this.emit({ type: 'error', message: event.error || 'Fehler bei der lokalen Spracherkennung.' });
    };
    this.recognition.onend = () => {
      this.emit({ type: 'end' });
    };
    this.recognition.start();
    this.emit({ type: 'start', mode: 'local' });
  }

  stop() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  abort() {
    this.stop();
  }
}

export class VoiceService {
  constructor() {
    this.listeners = new Set();
    this.session = null;
    this.mode = 'auto';
  }

  onResult(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async start() {
    if (this.session) {
      return;
    }
    // Versuche Realtime zuerst
    try {
      const realtime = new RealtimeVoiceSession((payload) => this.emit(payload));
      await realtime.start();
      this.session = realtime;
      this.mode = 'realtime';
      this.emit({ type: 'start', mode: 'realtime' });
      return;
    } catch (error) {
      this.emit({ type: 'error', message: error.message || 'Realtime Spracherkennung nicht verfuegbar.' });
    }

    // Fallback auf lokale Web Speech API
    try {
      const local = new LocalSpeechSession((payload) => this.emit(payload));
      local.start();
      this.session = local;
      this.mode = 'local';
    } catch (error) {
      this.emit({ type: 'error', message: error.message || 'Keine Spracherkennung verfuegbar.' });
    }
  }

  stop() {
    if (!this.session) return;
    this.session.stop();
    this.session = null;
    this.emit({ type: 'end' });
  }

  abort() {
    if (!this.session) return;
    this.session.abort();
    this.session = null;
    this.emit({ type: 'end' });
  }

  emit(payload) {
    if (payload?.type === 'result' || payload?.type === 'end' || payload?.type === 'error') {
      this.session = null;
    }
    this.listeners.forEach((listener) => listener(payload));
  }
}

export const voiceService = new VoiceService();
