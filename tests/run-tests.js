import assert from 'assert/strict';

import { createInitialPlan, DAYS, SLOTS } from '../src/services/planner-service.js';
import { createShoppingListFromPlan } from '../src/services/shopping-service.js';
import { pickAffirmation, findReassurance, buildBreathingTimeline } from '../src/services/wellbeing-service.js';
import { createQuizSession, getCurrentQuestion, answerQuestion, hasMoreQuestions } from '../src/services/quiz-service.js';
import { parseVoiceCommand } from '../src/services/voice-service.js';

const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

test('initial plan includes all meals', () => {
  const plan = createInitialPlan(new Date('2024-09-09'));
  DAYS.forEach((day) => {
    SLOTS.forEach((slot) => {
      assert.ok(plan.meals[day][slot], `Erwartet Rezept fuer ${day} ${slot}`);
    });
  });
});

test('shopping list aggregates plan recipes', () => {
  const plan = createInitialPlan();
  const list = createShoppingListFromPlan(plan);
  assert.ok(list.length > 0, 'Einkaufsliste darf nicht leer sein');
  const oats = list.find((item) => item.label.toLowerCase().includes('haferflocken'));
  assert.ok(oats, 'Haferflocken erwartet');
});

test('affirmation picker returns variety', () => {
  const first = pickAffirmation();
  const second = pickAffirmation(first);
  assert.notStrictEqual(first, second, 'Zwei unterschiedliche Affirmationen erwartet');
});

test('reassurance lookup matches keywords', () => {
  const result = findReassurance('Ich habe Angst vor einem Insektenstich');
  assert.ok(result && result.toLowerCase().includes('muecken'), 'Hinweis auf Muecken erwartet');
});

test('breathing timeline builds correct length', () => {
  const timeline = buildBreathingTimeline({ inhale: 4, hold: 4, exhale: 4, rest: 4 }, 3);
  assert.strictEqual(timeline.length, 12);
});

test('quiz session advances through questions', () => {
  const session = createQuizSession('math');
  assert.ok(session.questions.length > 0, 'Fragen erwartet');
  let current = getCurrentQuestion(session);
  assert.ok(current, 'Aktuelle Frage erwartet');
  const { session: after, correct } = answerQuestion(session, current.answer);
  assert.ok(correct, 'Richtige Antwort sollte erkannt werden');
  assert.ok(hasMoreQuestions(after) || after.currentIndex === after.questions.length, 'Fortschritt erwartet');
});

test('voice command parser recognises shopping intent', () => {
  const command = parseVoiceCommand('Schreib auf meinen Einkaufszettel Haferdrink');
  assert.ok(command && command.type === 'shopping:add', 'Shopping Command erwartet');
  assert.strictEqual(command.payload.label.toLowerCase(), 'haferdrink');
});

(async () => {
  const results = [];
  for (const { name, fn } of tests) {
    try {
      await fn();
      results.push({ name, status: 'ok' });
    } catch (error) {
      results.push({ name, status: 'failed', error });
    }
  }
  const failed = results.filter((result) => result.status === 'failed');
  results.forEach((result) => {
    if (result.status === 'ok') {
      console.log(`[ok] ${result.name}`);
    } else {
      console.error(`[fail] ${result.name}: ${result.error.message}`);
    }
  });
  if (failed.length) {
    process.exitCode = 1;
  } else {
    console.log(`Alle ${results.length} Tests erfolgreich.`);
  }
})();
