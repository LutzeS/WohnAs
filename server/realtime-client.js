import WebSocket from 'ws';

const REALTIME_MODEL = process.env.OPENAI_REALTIME_MODEL || 'gpt-4o-realtime-preview-2024-12-17';

export function createRealtimeBridge(clientSocket) {
  if (!process.env.OPENAI_API_KEY) {
    clientSocket.send(JSON.stringify({
      type: 'error',
      message: 'Server konfigurieren: OPENAI_API_KEY fehlt.'
    }));
    clientSocket.close();
    return;
  }

  const openaiSocket = new WebSocket(
    `wss://api.openai.com/v1/realtime?model=${encodeURIComponent(REALTIME_MODEL)}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'OpenAI-Beta': 'realtime=v1'
      }
    }
  );

  let transcriptBuffer = '';
  const pendingMessages = [];

  function safeSend(target, payload) {
    if (target.readyState === WebSocket.OPEN) {
      target.send(JSON.stringify(payload));
    }
  }

  function forwardToOpenAI(payload) {
    const message = JSON.stringify(payload);
    if (openaiSocket.readyState === WebSocket.OPEN) {
      openaiSocket.send(message);
    } else {
      pendingMessages.push(message);
    }
  }

  openaiSocket.on('open', () => {
    while (pendingMessages.length) {
      const next = pendingMessages.shift();
      try {
        openaiSocket.send(next);
      } catch (error) {
        // if we fail to flush buffered data we notify the client and stop draining
        safeSend(clientSocket, { type: 'error', message: `Puffer konnte nicht gesendet werden: ${error.message}` });
        break;
      }
    }
    safeSend(clientSocket, { type: 'ready', model: REALTIME_MODEL });
  });

  openaiSocket.on('message', (raw) => {
    try {
      const data = JSON.parse(raw.toString());
      switch (data.type) {
        case 'response.output_text.delta': {
          transcriptBuffer += data.delta;
          safeSend(clientSocket, { type: 'partial', text: transcriptBuffer });
          break;
        }
        case 'response.completed': {
          safeSend(clientSocket, { type: 'transcript', text: transcriptBuffer });
          transcriptBuffer = '';
          break;
        }
        case 'error': {
          safeSend(clientSocket, { type: 'error', message: data.error?.message || 'Unbekannter Fehler vom Realtime API' });
          break;
        }
        default: {
          // Ignoriere andere Events oder gebe sie fuer Debugging weiter
          if (process.env.VERBOSE_REALTIME === '1') {
            safeSend(clientSocket, { type: 'event', payload: data });
          }
        }
      }
    } catch (error) {
      safeSend(clientSocket, { type: 'error', message: `Parsing-Fehler bei OpenAI: ${error.message}` });
    }
  });

  openaiSocket.on('close', (code, reason) => {
    safeSend(clientSocket, {
      type: 'session-closed',
      code,
      reason: reason?.toString() || null
    });
    clientSocket.close();
  });

  openaiSocket.on('error', (error) => {
    safeSend(clientSocket, { type: 'error', message: `Realtime Verbindung fehlgeschlagen: ${error.message}` });
  });

  clientSocket.on('message', (raw) => {
    let command;
    try {
      command = JSON.parse(raw.toString());
    } catch (error) {
      safeSend(clientSocket, { type: 'error', message: 'Ungueltiges JSON vom Client.' });
      return;
    }

    switch (command.type) {
      case 'audio': {
        if (!command.audio) return;
        forwardToOpenAI({
          type: 'input_audio_buffer.append',
          audio: command.audio
        });
        break;
      }
      case 'commit': {
        transcriptBuffer = '';
        forwardToOpenAI({ type: 'input_audio_buffer.commit' });
        forwardToOpenAI({
          type: 'response.create',
          response: {
            modalities: ['text'],
            instructions: 'Transkribiere das Audio wortgetreu ins Deutsche. Gib nur den erkannten Inhalt zurueck.'
          }
        });
        break;
      }
      case 'reset': {
        transcriptBuffer = '';
        forwardToOpenAI({ type: 'input_audio_buffer.clear' });
        break;
      }
      default: {
        safeSend(clientSocket, { type: 'error', message: `Unbekannter Befehl: ${command.type}` });
      }
    }
  });

  clientSocket.on('close', () => {
    if (openaiSocket.readyState === WebSocket.OPEN) {
      openaiSocket.close();
    }
  });

  clientSocket.on('error', () => {
    if (openaiSocket.readyState === WebSocket.OPEN) {
      openaiSocket.close();
    }
  });
}
