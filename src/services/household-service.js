import { appliances } from '../data/appliances.js';

export function listAppliances() {
  return appliances;
}

export function searchAppliances(term) {
  if (!term) return appliances;
  const needle = term.toLowerCase();
  return appliances.filter((appliance) => {
    const text = `${appliance.name} ${appliance.steps.join(' ')} ${appliance.safety.join(' ')}`.toLowerCase();
    return text.includes(needle);
  });
}

export function getAppliance(id) {
  return appliances.find((appliance) => appliance.id === id) ?? appliances[0];
}
