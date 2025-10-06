import { quizSets } from '../data/quiz-questions.js';
import { deepClone } from '../utils/clone.js';

export function createQuizSession(category) {
  const questions = quizSets[category] ? deepClone(quizSets[category]) : [];
  return {
    id: `quiz-${category}-${Date.now()}`,
    category,
    questions,
    currentIndex: 0,
    score: 0,
    answers: []
  };
}

export function answerQuestion(session, selectedOption) {
  const draft = deepClone(session);
  const question = draft.questions[draft.currentIndex];
  if (!question) {
    return { session: draft, correct: false };
  }
  const correct = question.answer === selectedOption;
  draft.answers.push({
    questionId: question.id,
    selected: selectedOption,
    correct,
    explanation: question.explanation
  });
  if (correct) {
    draft.score += 1;
  }
  draft.currentIndex += 1;
  return { session: draft, correct };
}

export function hasMoreQuestions(session) {
  return session.currentIndex < session.questions.length;
}

export function getCurrentQuestion(session) {
  return session.questions[session.currentIndex] ?? null;
}
