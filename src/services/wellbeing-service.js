import { affirmations, reassuranceLibrary, groundingScript, worryPrompts } from '../data/wellbeing.js';
import { breathingScripts } from '../data/activities.js';

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

export function pickAffirmation(exclude) {
  if (!affirmations.length) return 'Du bist wichtig und wirst gesehen.';
  const pool = affirmations.filter((item) => item !== exclude);
  return pool.length ? pool[randomIndex(pool.length)] : affirmations[0];
}

export function findReassurance(text) {
  if (!text) return null;
  const normalized = text.toLowerCase();
  const entry = reassuranceLibrary.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword))
  );
  return entry?.message ?? null;
}

export function getBreathingScriptById(id) {
  return breathingScripts.find((script) => script.id === id) ?? breathingScripts[0];
}

export function buildBreathingTimeline(pattern, cycles = 4) {
  const timeline = [];
  for (let cycle = 0; cycle < cycles; cycle += 1) {
    if (pattern.inhale) {
      timeline.push({ phase: 'einatmen', seconds: pattern.inhale });
    }
    if (pattern.hold) {
      timeline.push({ phase: 'halten', seconds: pattern.hold });
    }
    if (pattern.exhale) {
      timeline.push({ phase: 'ausatmen', seconds: pattern.exhale });
    }
    if (pattern.rest) {
      timeline.push({ phase: 'pause', seconds: pattern.rest });
    }
  }
  return timeline;
}

export function getGroundingScript() {
  return groundingScript;
}

export function getWorryPrompts() {
  return worryPrompts;
}
