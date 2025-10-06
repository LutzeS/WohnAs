import { subscribe } from '../state/app-state.js';
import { createQuizSession, getCurrentQuestion, answerQuestion, hasMoreQuestions } from '../services/quiz-service.js';
import { recordQuizHistory } from '../state/actions.js';
import { quizSets } from '../data/quiz-questions.js';

const categories = [
  { id: 'math', label: 'Mathe 1x1' },
  { id: 'english', label: 'Englisch Grundwortschatz' },
  { id: 'geography', label: 'Geografie' },
  { id: 'politics', label: 'Politik aktuell' },
  { id: 'news', label: 'Wochennachrichten' }
];

export class KnowledgeCenter extends HTMLElement {
  constructor() {
    super();
    this.session = null;
    this.feedback = null;
  }

  connectedCallback() {
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleAnswer = this.handleAnswer.bind(this);
    this.unsubscribe = subscribe((state) => {
      this.history = state.knowledge.history;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
    this.removeEventListener('submit', this.handleSubmit);
    this.removeEventListener('click', this.handleAnswer);
  }

  handleSubmit(event) {
    if (event.target.matches('#quiz-form')) {
      event.preventDefault();
      const category = event.target.category.value;
      if (!category) return;
      this.session = createQuizSession(category);
      this.feedback = null;
      this.render();
    }
  }

  handleAnswer(event) {
    const button = event.target.closest('[data-answer]');
    if (!button || !this.session) return;
    const answer = button.dataset.answer;
    const { session, correct } = answerQuestion(this.session, answer);
    const question = this.session.questions[this.session.currentIndex];
    const explanation = question?.explanation ?? '';
    this.session = session;
    this.feedback = {
      correct,
      explanation: this.session.answers[this.session.answers.length - 1]?.explanation || explanation
    };
    if (!hasMoreQuestions(this.session)) {
      recordQuizHistory({
        category: this.session.category,
        score: this.session.score,
        total: this.session.questions.length,
        finishedAt: new Date().toISOString()
      });
    }
    this.render();
  }

  render() {
    const currentQuestion = this.session ? getCurrentQuestion(this.session) : null;
    this.innerHTML = `
      <div class="knowledge">
        <section class="card knowledge__start">
          <h3>Quiz starten</h3>
          <form id="quiz-form">
            <label for="quiz-category">Thema</label>
            <select id="quiz-category" name="category" required>
              <option value="">Bitte waehlen</option>
              ${categories.map((category) => `<option value="${category.id}" ${this.session?.category === category.id ? 'selected' : ''}>${category.label}</option>`).join('')}
            </select>
            <p class="muted">${this.session ? `Aktuelles Ergebnis: ${this.session.score} von ${this.session.questions.length}` : 'Je Runde 5 Fragen.'}</p>
            <button type="submit">Quiz starten</button>
          </form>
        </section>
        <section class="card knowledge__question">
          <h3>Frage</h3>
          ${currentQuestion ? this.renderQuestion(currentQuestion) : '<p>Bitte Kategorie auswaehlen und starten.</p>'}
          ${this.feedback ? `<p class="${this.feedback.correct ? 'success' : 'warning'}">${this.feedback.correct ? 'Richtig!' : 'Fast. Hier die Loesung:'} ${this.feedback.explanation}</p>` : ''}
          ${this.session && !hasMoreQuestions(this.session) ? `<p>Geschafft! Ergebnis: ${this.session.score} von ${this.session.questions.length}</p>` : ''}
        </section>
        <section class="card knowledge__history">
          <h3>Letzte Durchlaeufe</h3>
          ${this.renderHistory()}
        </section>
      </div>
    `;
    this.addEventListener('submit', this.handleSubmit);
    this.addEventListener('click', this.handleAnswer);
  }

  renderQuestion(question) {
    return `
      <div>
        <p>${question.question}</p>
        <div class="knowledge__options">
          ${question.options.map((option) => `<button type="button" data-answer="${option}">${option}</button>`).join('')}
        </div>
      </div>
    `;
  }

  renderHistory() {
    if (!this.history || !this.history.length) {
      return '<p class="muted">Noch keine Quizdurchlaeufe gespeichert.</p>';
    }
    return `
      <ul>
        ${this.history.map((entry) => `
          <li>
            <strong>${entry.category}</strong>: ${entry.score}/${entry.total} Punkte - ${new Date(entry.finishedAt).toLocaleDateString('de-DE')} ${new Date(entry.finishedAt).toLocaleTimeString('de-DE')}
          </li>
        `).join('')}
      </ul>
    `;
  }
}

customElements.define('wohna-knowledge-center', KnowledgeCenter);
