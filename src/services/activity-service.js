import { DAYS } from './planner-service.js';
import { movementPrograms, braunschweigEvents, leisureIdeas } from '../data/activities.js';
import { deepClone } from '../utils/clone.js';

export function createDefaultActivitySchedule() {
  const schedule = {};
  DAYS.forEach((day) => {
    schedule[day] = [];
  });
  schedule.montag.push({
    id: 'bewegung-start',
    type: 'bewegung',
    title: movementPrograms[0].title,
    time: '09:30',
    duration: movementPrograms[0].duration,
    notes: 'Matte bereitlegen, danach ein Glas Wasser trinken.'
  });
  schedule.dienstag.push({
    id: braunschweigEvents[0].id,
    type: 'veranstaltung',
    title: braunschweigEvents[0].title,
    time: braunschweigEvents[0].time,
    duration: 60,
    notes: braunschweigEvents[0].location
  });
  schedule.mittwoch.push({
    id: 'wissen-quiz',
    type: 'lernen',
    title: 'Wissens-Quiz Sonntag vorbereiten',
    time: '17:00',
    duration: 30,
    notes: 'Karteikarten fuer Englisch-Woerter aktualisieren.'
  });
  schedule.freitag.push({
    id: braunschweigEvents[2].id,
    type: 'veranstaltung',
    title: braunschweigEvents[2].title,
    time: braunschweigEvents[2].time,
    duration: 120,
    notes: braunschweigEvents[2].location
  });
  schedule.samstag.push({
    id: 'einkauf-altstadtmarkt',
    type: 'alltag',
    title: braunschweigEvents[3].title,
    time: '09:30',
    duration: 90,
    notes: 'Lieblingsstand fuer frisches Gemuese besuchen.'
  });
  schedule.sonntag.push({
    id: 'quiz-sonntag',
    type: 'lernen',
    title: 'Sonntags-Quiz (Mathe und Nachrichten)',
    time: '10:30',
    duration: 30,
    notes: 'WohnAs Quiz starten, Tee bereitstellen.'
  });
  return schedule;
}

export function addActivity(schedule, day, activity) {
  const draft = deepClone(schedule);
  draft[day] = draft[day] || [];
  draft[day].push(activity);
  draft[day].sort((a, b) => a.time.localeCompare(b.time));
  return draft;
}

export function removeActivity(schedule, day, id) {
  const draft = deepClone(schedule);
  draft[day] = (draft[day] || []).filter((item) => item.id !== id);
  return draft;
}

export function listMovementPrograms() {
  return movementPrograms;
}

export function listLeisureIdeas() {
  return leisureIdeas;
}

export function listEvents() {
  return braunschweigEvents;
}
