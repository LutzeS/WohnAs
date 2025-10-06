import { cleaningGuides, scenarioAdvice } from '../data/cleaning-products.js';

function normalize(text) {
  return text.toLowerCase();
}

export function listCleaningGuides() {
  return cleaningGuides;
}

export function getCleaningGuide(id) {
  return cleaningGuides.find((guide) => guide.id === id) ?? cleaningGuides[0];
}

export function searchGuideByTerm(term) {
  if (!term) return cleaningGuides;
  const needle = normalize(term);
  return cleaningGuides.filter((guide) => {
    const text = `${guide.title} ${guide.useCases.join(' ')} ${guide.instructions.join(' ')}`.toLowerCase();
    return text.includes(needle);
  });
}

export function answerScenarioQuestion(question) {
  if (!question) return null;
  const normalized = normalize(question);
  const entry = scenarioAdvice.find((item) => normalized.includes(normalize(item.question.split(' ')[0])));
  if (entry) {
    return entry.answer;
  }
  if (normalized.includes('reiniger')) {
    return 'Nutze ein mildes Reinigungsmittel. Wenn du unsicher bist, waehle Allzweckreiniger mit Umweltzeichen. Handschuhe helfen bei empfindlicher Haut.';
  }
  if (normalized.includes('haut')) {
    return 'Spuele die Haut mit Wasser ab. Bei starkem Brennen bitte Betreuung oder Arzt informieren. WohnAs kann eine Erinnerung senden, nach 30 Minuten erneut zu schauen.';
  }
  return 'Ich habe keinen direkten Vorschlag gefunden. Bitte beschreibe das Problem genauer oder frage eine Betreuungsperson.';
}
