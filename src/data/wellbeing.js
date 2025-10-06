export const affirmations = [
  'Du bist in deiner Wohnung sicher und darfst dir Zeit lassen.',
  'Jeder kleine Schritt in deinem Tempo ist wertvoll.',
  'Du kannst Hilfe einfordern, ohne dich schlecht zu fuehlen.',
  'Dein Zuhause gehoert dir, du darfst es nach deinen Regeln gestalten.',
  'Du hast schon viele Herausforderungen gemeistert.'
];

export const reassuranceLibrary = [
  {
    keywords: ['insektenstich', 'stich', 'muecke'],
    message: 'Mueckenstiche sind meistens harmlos. Kuehle die Stelle, nutze eine beruhigende Salbe und beobachte sie. Wenn sie sehr anschwillt oder du Atemnot bekommst, bitte sofort eine Betreuungsperson um Hilfe.'
  },
  {
    keywords: ['bettwanze', 'wanze'],
    message: 'Bettwanzen kommen selten vor. Schau zuerst, ob kleine schwarze Punkte oder Hautreste im Bett zu sehen sind. Wenn du dir unsicher bist, mache ein Foto und kontaktiere Vermietung oder Fachfirma. WohnAs kann dich daran erinnern.'
  },
  {
    keywords: ['schimmel', 'fleck', 'wand'],
    message: 'Dunkle Flecken koennen Schimmel sein. Luefte die Wohnung, vermeide das Einatmen. Mache ein Foto und melde es dem Hausservice. Nutze keine starken Reiniger ohne Ruecksprache.'
  },
  {
    keywords: ['angst', 'panik'],
    message: 'Atme langsam ein und aus. Setze oder lege dich bequem hin, die Fuesse fest auf dem Boden. WohnAs startet gerne eine Atemuebung und lenkt dich mit Fragen zu etwas Schoenem ab.'
  }
];

export const groundingScript = {
  title: 'Sicherer Ort',
  steps: [
    'Setze oder lege dich bequem hin. Lege eine Hand auf den Bauch, eine auf das Herz.',
    'Stelle dir einen Ort vor, an dem du dich wohl und geborgen fuehlst. Vielleicht dein Lieblingsplatz oder eine warme Decke.',
    'Sage dir: Hier bin ich sicher. Ich bin versorgt. Alles Dringende ist erledigt oder darf warten.',
    'Beschreibe laut oder innerlich drei Dinge, die du siehst, zwei Dinge, die du fuehlst, und eine Sache, fuer die du dankbar bist.',
    'Atme noch dreimal tief ein und aus. Wenn du moechtest, starten wir danach eine sanfte Playlist.'
  ]
};

export const worryPrompts = [
  'Was genau macht dir gerade Sorgen? Beschreibe die Situation in einem Satz.',
  'Wie realistisch ist das schlimmste Szenario? Was koennte stattdessen passieren?',
  'Wer koennte dich unterstuetzen, wenn du Hilfe brauchst?',
  'Welche kleinen Schritte helfen dir heute, dich sicher zu fuehlen?'
];
