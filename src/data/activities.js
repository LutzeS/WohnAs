export const movementPrograms = [
  {
    id: 'matte-20',
    title: '20-Minuten Matte-Flow',
    focus: 'Ganzkoerper, sanft',
    duration: 20,
    equipment: ['Yogamatte', 'kleines Handtuch'],
    steps: [
      { minutes: 3, description: 'Weiche Mobilisation: Schulterkreisen, Katzenbuckel, Kobra in ruhigem Tempo.' },
      { minutes: 5, description: 'Standuungen: Kniebeugen ohne Gewicht, Arme mitschwingen, 12 Wiederholungen.' },
      { minutes: 5, description: 'Balance und Rumpf: Rechte und linke Seite im Vierfuessler, Arm/Bein ausstrecken, je 10 Wiederholungen.' },
      { minutes: 4, description: 'Matten-Cardio: Sanfte Kniehebelaufbewegung auf der Stelle, 3 x 45 Sekunden mit Pause.' },
      { minutes: 3, description: 'Cool-down: Vorbeuge im Sitz, tiefe Atmung in den Bauch.' }
    ],
    tags: ['matte', 'sanft', 'fokus-balance']
  },
  {
    id: 'resistance-band',
    title: 'Mini-Band Routine',
    focus: 'Aktivierung Beine und Gesaess',
    duration: 18,
    equipment: ['Miniband'],
    steps: [
      { minutes: 2, description: 'Aufwaermen: lockeres Gehen auf der Stelle, Schulterkreisen.' },
      { minutes: 4, description: 'Seitliche Monster-Walks mit Band, je 12 Schritte pro Seite.' },
      { minutes: 4, description: 'Glute Bridges auf dem Ruecken mit Band uebers Knie.' },
      { minutes: 4, description: 'Mini-Kniebeugen mit Haltungsfokus, Band ueber den Knien.' },
      { minutes: 4, description: 'Cooldown: Sanfte Dehnung Beinrueckseite und Po.' }
    ],
    tags: ['kriaft', 'band', 'balance']
  },
  {
    id: 'chair-yoga',
    title: 'Stuhl-Yoga Entspannung',
    focus: 'Mobilisation Schultern und Ruecken',
    duration: 12,
    equipment: ['Stuhl'],
    steps: [
      { minutes: 3, description: 'Aufrechter Sitz, tiefe Ein- und Ausatmungen, Arme ueber Kopf.' },
      { minutes: 4, description: 'Seitbeugen am Stuhl, jede Seite 2x halten.' },
      { minutes: 3, description: 'Sitzende Twist-Bewegung, linke und rechte Seite im Wechsel.' },
      { minutes: 2, description: 'Nacken sanft dehnen, Kopf seitlich kippen und haengen lassen.' }
    ],
    tags: ['barrierearm', 'entspannung']
  }
];

export const breathingScripts = [
  {
    id: 'square-breath',
    title: '4x4 Quadratatmung',
    description: 'Gleichmaessige Atemphasen, um Nervositaet zu reduzieren.',
    pattern: { inhale: 4, hold: 4, exhale: 4, rest: 4 },
    affirmations: [
      'Du fuehlst jeden Atemzug und wirst ruhiger.',
      'Mit jeder Ausatmung laesst du Anspannung los.'
    ]
  },
  {
    id: '478-breath',
    title: '4-7-8 Abendroutine',
    description: 'Beruhigende Atemuebung zum Einschlafen.',
    pattern: { inhale: 4, hold: 7, exhale: 8, rest: 0 },
    affirmations: [
      'Dein Koerper schaltet sanft in den Ruhemodus.',
      'Du bist sicher und darfst loslassen.'
    ]
  },
  {
    id: 'balance-breath',
    title: 'Rhythmische Balance',
    description: 'Gleichmaessige Atmung mit Visualisierung eines Wellenritms.',
    pattern: { inhale: 5, hold: 0, exhale: 5, rest: 0 },
    affirmations: [
      'Jede Welle bringt Ruhe in deinen Tag.',
      'Du bist im Gleichgewicht.'
    ]
  }
];

export const braunschweigEvents = [
  {
    id: 'stadtgarten-yoga',
    title: 'Yoga im Stadtgarten',
    location: 'Buergerpark Braunschweig',
    weekday: 'dienstag',
    time: '18:00',
    description: 'Sanfte Session fuer Einsteiger:innen, Matte kann geliehen werden.',
    accessibility: 'Barrierefrei erreichbar, ruhige Gruppe.'
  },
  {
    id: 'kunstverein',
    title: 'Kunstverein: Kreativwerkstatt',
    location: 'Kunstverein Braunschweig',
    weekday: 'mittwoch',
    time: '16:00',
    description: 'Gefuehrte Collage-Session, inklusive Materialien und Pausen.',
    accessibility: 'Aufzug vorhanden, Assistenz willkommen.'
  },
  {
    id: 'kino-nachmittag',
    title: 'Kino-Nachmittag mit Begleitung',
    location: 'Astor Filmtheater',
    weekday: 'freitag',
    time: '15:30',
    description: 'Woechentlicher Lieblingsfilm mit anschliessendem Austausch.',
    accessibility: 'Induktionsschleife und Rollstuhlplaetze vorhanden.'
  },
  {
    id: 'wochenendmarkt',
    title: 'Samstags-Wochenmarkt',
    location: 'Altstadtmarkt',
    weekday: 'samstag',
    time: '10:00',
    description: 'Regional einkaufen, es gibt einen ruhigen Bereich fuer Pausen.',
    accessibility: 'Gute Busverbindungen, Begleitservice moeglich.'
  }
];

export const leisureIdeas = [
  {
    id: 'puzzle-abend',
    title: 'Puzzle-Abend',
    description: 'Ein grosses Puzzle mit Musik und Tee legt den Fokus auf Ruhe und Struktur.',
    duration: 60,
    category: 'ruhig'
  },
  {
    id: 'freunde-cafe',
    title: 'Cafe-Treff mit Freundin',
    description: 'Kurzer Ausflug in das Lieblingscafe, Plaene und Ideen teilen.',
    duration: 90,
    category: 'sozial'
  },
  {
    id: 'musik-playlist',
    title: 'Eigene Playlist zusammenstellen',
    description: 'Neue Songs entdecken, die Mut machen und beruhigen.',
    duration: 30,
    category: 'kreativ'
  },
  {
    id: 'natur-spaziergang',
    title: 'Natur-Spaziergang Riddagshausen',
    description: 'Langsamer Spaziergang am Teich, Fotoaufgaben fuer Entdeckung.',
    duration: 50,
    category: 'aktiv'
  },
  {
    id: 'diy-projekt',
    title: 'DIY Duftglas',
    description: 'Glas mit getrockneten Blueten, Aetheroel und LED-Licht fuellen.',
    duration: 25,
    category: 'kreativ'
  }
];
