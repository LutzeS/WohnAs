import { subscribe } from '../state/app-state.js';
import { addActivityEntry, removeActivityEntry } from '../state/actions.js';
import { DAYS } from '../services/planner-service.js';
import { listMovementPrograms, listEvents, listLeisureIdeas } from '../services/activity-service.js';

function formatDay(day) {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

const movementOptions = listMovementPrograms().map((program) => ({
  id: program.id,
  label: `${program.title} (${program.duration} Min)`
}));

const eventOptions = listEvents().map((event) => ({
  id: event.id,
  label: `${event.title} (${event.weekday} ${event.time})`
}));

const leisureOptions = listLeisureIdeas().map((idea) => ({
  id: idea.id,
  label: `${idea.title} (${idea.category})`
}));

export class ActivityPlanner extends HTMLElement {
  connectedCallback() {
    this.handleAdd = this.handleAdd.bind(this);
    this.handleRemove = this.handleRemove.bind(this);
    this.unsubscribe = subscribe((state) => {
      this.schedule = state.activities.schedule;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
    this.removeEventListener('submit', this.handleAdd);
    this.removeEventListener('click', this.handleRemove);
  }

  handleAdd(event) {
    if (!event.target.matches('#activity-form')) return;
    event.preventDefault();
    const form = event.target;
    const day = form.day.value;
    const type = form.type.value;
    const ref = form.reference.value;
    if (!day || !type || !ref) return;
    const activity = this.buildActivity(type, ref);
    addActivityEntry(day, activity);
    form.reset();
  }

  handleRemove(event) {
    const button = event.target.closest('[data-remove-activity]');
    if (!button) return;
    const { day, id } = button.dataset;
    removeActivityEntry(day, id);
  }

  buildActivity(type, referenceId) {
    if (type === 'bewegung') {
      const program = listMovementPrograms().find((item) => item.id === referenceId);
      return {
        id: `${program.id}-${Date.now()}`,
        type,
        title: program.title,
        time: '09:00',
        duration: program.duration,
        notes: program.focus
      };
    }
    if (type === 'veranstaltung') {
      const event = listEvents().find((item) => item.id === referenceId);
      return {
        id: `${event.id}-${Date.now()}`,
        type,
        title: event.title,
        time: event.time,
        duration: 90,
        notes: event.location
      };
    }
    const idea = listLeisureIdeas().find((item) => item.id === referenceId);
    return {
      id: `${idea.id}-${Date.now()}`,
      type,
      title: idea.title,
      time: '18:00',
      duration: idea.duration,
      notes: idea.description
    };
  }

  render() {
    if (!this.schedule) {
      this.innerHTML = '<p>Freizeitplanung wird geladen...</p>';
      return;
    }
    this.innerHTML = `
      <div class="activities">
        <div class="activities__columns">
          ${DAYS.map((day) => this.renderDay(day, this.schedule[day] || [])).join('')}
        </div>
        <form id="activity-form" class="activities__form card">
          <h3>Neue Aktivitaet einplanen</h3>
          <label for="activity-day">Wochentag</label>
          <select id="activity-day" name="day" required>
            <option value="">Bitte waehlen</option>
            ${DAYS.map((day) => `<option value="${day}">${formatDay(day)}</option>`).join('')}
          </select>
          <label for="activity-type">Kategorie</label>
          <select id="activity-type" name="type" required>
            <option value="">Bitte waehlen</option>
            <option value="bewegung">Bewegung</option>
            <option value="veranstaltung">Veranstaltung</option>
            <option value="freizeit">Freizeitidee</option>
          </select>
          <label for="activity-reference">Vorschlag</label>
          <select id="activity-reference" name="reference" required>
            <option value="">Bitte zuerst Kategorie auswaehlen</option>
          </select>
          <button type="submit">Zur Woche hinzufuegen</button>
        </form>
      </div>
    `;
    this.addEventListener('submit', this.handleAdd);
    this.addEventListener('click', this.handleRemove);
    this.setupReferenceSelect();
  }

  setupReferenceSelect() {
    const typeSelect = this.querySelector('#activity-type');
    const referenceSelect = this.querySelector('#activity-reference');
    if (!typeSelect || !referenceSelect) return;
    const refreshOptions = () => {
      const type = typeSelect.value;
      let options = [];
      if (type === 'bewegung') options = movementOptions;
      else if (type === 'veranstaltung') options = eventOptions;
      else if (type === 'freizeit') options = leisureOptions;
      referenceSelect.innerHTML = '<option value="">Bitte Vorschlag waehlen</option>' + options.map((option) => `<option value="${option.id}">${option.label}</option>`).join('');
    };
    typeSelect.onchange = refreshOptions;
    refreshOptions();
  }

  renderDay(day, entries) {
    return `
      <section class="card activities__day">
        <h4>${formatDay(day)}</h4>
        ${entries.length ? `
          <ul>
            ${entries.map((entry) => `
              <li>
                <strong>${entry.title}</strong><br />
                <span class="muted">${entry.time} Uhr - ${entry.duration} Min</span><br />
                <span class="muted">${entry.notes}</span>
                <div><button type="button" class="ghost small" data-remove-activity data-day="${day}" data-id="${entry.id}">Entfernen</button></div>
              </li>
            `).join('')}
          </ul>
        ` : '<p class="muted">Noch nichts geplant.</p>'}
      </section>
    `;
  }
}

customElements.define('wohna-activity-planner', ActivityPlanner);
