export const recipes = [
  {
    id: 'oat-berry-bowl',
    title: 'Hafer-Berry-Bowl',
    type: 'breakfast',
    duration: 10,
    difficulty: 'leicht',
    description: 'Samtiger Start in den Tag mit Ballaststoffen und Beerenpower.',
    ingredients: [
      { item: 'Feine Haferflocken', amount: '60 g' },
      { item: 'Haferdrink', amount: '200 ml' },
      { item: 'Gefrorene Beerenmischung', amount: '80 g' },
      { item: 'Banane', amount: '1 kleine' },
      { item: 'Geschrotete Leinsamen', amount: '1 EL' },
      { item: 'Erdnussmus', amount: '1 TL' }
    ],
    instructions: [
      'Haferflocken mit Haferdrink in einer Schale verruehren.',
      'Beeren 30 Sekunden in der Mikrowelle antauen und mit der Gabel leicht andruecken.',
      'Banane in Scheiben schneiden und zusammen mit den Beeren auf die Haferflocken geben.',
      'Mit Leinsamen und einem Klecks Erdnussmus toppen.'
    ],
    nutrition: { calories: 380, protein: 12, carbs: 52, fat: 11 },
    equipment: ['Schale', 'Mikrowelle oder Topf', 'Gabel'],
    tags: ['schnell', 'ballaststoffreich', 'vegan']
  },
  {
    id: 'tofu-scramble-wrap',
    title: 'Tofu-Scramble-Wrap',
    type: 'breakfast',
    duration: 15,
    difficulty: 'leicht',
    description: 'Herzhafter Wrap mit proteinreichem Ruehrei aus Tofu.',
    ingredients: [
      { item: 'Weizentortilla', amount: '1 Stueck' },
      { item: 'Naturtofu', amount: '100 g' },
      { item: 'Kurkuma', amount: '1 TL' },
      { item: 'Kala Namak Salz', amount: '1 Prise' },
      { item: 'Cherry-Tomaten', amount: '4 Stueck' },
      { item: 'Spinat', amount: '1 Handvoll' },
      { item: 'Hefeflocken', amount: '1 EL' }
    ],
    instructions: [
      'Tofu mit der Gabel zerbroeseln, mit Kurkuma und Kala Namak wuerzen.',
      'In einer Pfanne 2 Minuten mit wenig Oel anbraten.',
      'Tomaten vierteln, Spinat waschen und kurz mit dem Tofu erwaermen.',
      'Wrap kurz in der Pfanne antoesten, dann mit der Tofu-Mischung und Hefeflocken fuellen und einrollen.'
    ],
    nutrition: { calories: 420, protein: 24, carbs: 38, fat: 16 },
    equipment: ['Pfanne', 'Gabel'],
    tags: ['proteinreich', 'herzhaft', 'vegan']
  },
  {
    id: 'overnight-chia',
    title: 'Chia-Pudding im Glas',
    type: 'breakfast',
    duration: 5,
    difficulty: 'leicht',
    description: 'Vorabend vorbereiten, Morgens geniessen.',
    ingredients: [
      { item: 'Chiasamen', amount: '3 EL' },
      { item: 'Haferdrink', amount: '200 ml' },
      { item: 'Ahornsirup', amount: '1 TL' },
      { item: 'Vanilleextrakt', amount: 'ein Spritzer' },
      { item: 'Mango', amount: '1/2 Frucht' },
      { item: 'Kokoschips', amount: '1 EL' }
    ],
    instructions: [
      'Chiasamen, Haferdrink, Ahornsirup und Vanille in einem Glas verruehren.',
      'Glas uebernacht in den Kuehlschrank stellen.',
      'Am Morgen Mango wuerfeln, auf den Pudding geben und mit Kokoschips toppen.'
    ],
    nutrition: { calories: 300, protein: 9, carbs: 40, fat: 12 },
    equipment: ['Schneebesen', 'Glas mit Deckel'],
    tags: ['meal-prep', 'faserreich', 'vegan']
  },
  {
    id: 'berry-smoothie',
    title: 'Griechischer Joghurt-Smoothie ohne Joghurt',
    type: 'breakfast',
    duration: 7,
    difficulty: 'leicht',
    description: 'Cremiger Smoothie auf Basis von Seidentofu.',
    ingredients: [
      { item: 'Seidentofu', amount: '150 g' },
      { item: 'Gefrorene Heidelbeeren', amount: '100 g' },
      { item: 'Banane', amount: '1 Stueck' },
      { item: 'Haferdrink', amount: '150 ml' },
      { item: 'Zitronensaft', amount: '1 TL' },
      { item: 'Agavendicksaft', amount: '1 TL' }
    ],
    instructions: [
      'Alle Zutaten in den Mixer geben.',
      '45 Sekunden fein mixen, bis der Smoothie cremig ist.',
      'In ein Glas fuellen und sofort geniessen.'
    ],
    nutrition: { calories: 280, protein: 14, carbs: 42, fat: 6 },
    equipment: ['Standmixer'],
    tags: ['proteinreich', 'unterwegs', 'vegan']
  },
  {
    id: 'lentil-bolognese',
    title: 'Linsen-Bolognese mit Vollkornnudeln',
    type: 'lunch',
    duration: 30,
    difficulty: 'mittel',
    description: 'Herzhaftes Mittagessen mit viel Protein und Eisen.',
    ingredients: [
      { item: 'Vollkornspaghetti', amount: '80 g' },
      { item: 'Rote Linsen (gekocht)', amount: '120 g' },
      { item: 'Passierte Tomaten', amount: '200 ml' },
      { item: 'Karotte', amount: '1 Stueck' },
      { item: 'Zwiebel', amount: '1/2 Stueck' },
      { item: 'Knoblauchzehe', amount: '1 Stueck' },
      { item: 'Italienische Kraeuter', amount: '1 TL' }
    ],
    instructions: [
      'Nudeln nach Packungsanweisung kochen.',
      'Zwiebel, Knoblauch und Karotte fein hacken und in einem Topf anduensten.',
      'Linsen und passierte Tomaten dazugeben, mit Kraeutern abschmecken.',
      '10 Minuten kochen lassen, dann ueber die Nudeln geben.'
    ],
    nutrition: { calories: 520, protein: 26, carbs: 82, fat: 8 },
    equipment: ['Topf', 'Pfanne', 'Schneidebrett'],
    tags: ['familienfreundlich', 'eisenreich', 'meal-prep']
  },
  {
    id: 'quinoa-salad',
    title: 'Quinoa-Gemuese-Bowl mit Tahini-Dressing',
    type: 'lunch',
    duration: 25,
    difficulty: 'leicht',
    description: 'Frische Bowl mit buntem Gemuese, perfekt fuer zwei Portionen.',
    ingredients: [
      { item: 'Quinoa', amount: '80 g' },
      { item: 'Kichererbsen (gekocht)', amount: '120 g' },
      { item: 'Brokkoli', amount: '120 g' },
      { item: 'Paprika', amount: '1/2 Stueck' },
      { item: 'Kirschtomaten', amount: '6 Stueck' },
      { item: 'Tahini', amount: '1 EL' },
      { item: 'Zitronensaft', amount: '1 EL' },
      { item: 'Ahornsirup', amount: '1 TL' }
    ],
    instructions: [
      'Quinoa abspuelen und mit der doppelten Menge Wasser 15 Minuten kochen.',
      'Brokkoli kurz daempfen, Paprika und Tomaten klein schneiden.',
      'Tahini mit Zitronensaft, Ahornsirup und etwas Wasser zu einem Dressing verruehren.',
      'Alles in einer Schuessel anrichten, Dressing darueber geben.'
    ],
    nutrition: { calories: 480, protein: 20, carbs: 58, fat: 16 },
    equipment: ['Topf', 'Daempfeinsatz', 'Schuessel'],
    tags: ['meal-prep', 'extraportion-gemuese', 'satt']
  },
  {
    id: 'sweet-potato-pan',
    title: 'Sueskartoffel-Gemuese-Pfanne',
    type: 'lunch',
    duration: 25,
    difficulty: 'leicht',
    description: 'Warme Pfanne mit knackigen Bohnen und Vitaminpower.',
    ingredients: [
      { item: 'Sueskartoffel', amount: '1 kleine' },
      { item: 'Grune Bohnen', amount: '100 g' },
      { item: 'Paprika', amount: '1/2 Stueck' },
      { item: 'Mais aus der Dose', amount: '50 g' },
      { item: 'Raeuchertofu', amount: '80 g' },
      { item: 'Paprikapulver', amount: '1 TL' },
      { item: 'Sojasauce', amount: '1 EL' }
    ],
    instructions: [
      'Sueskartoffel wuerfeln und 15 Minuten vorkochen.',
      'Bohnen putzen und 5 Minuten daempfen.',
      'Alles in einer Pfanne mit Paprika, Mais und Raeuchertofu anbraten.',
      'Mit Paprikapulver und Sojasauce abschmecken.'
    ],
    nutrition: { calories: 460, protein: 22, carbs: 62, fat: 12 },
    equipment: ['Topf', 'Pfanne'],
    tags: ['farbenfroh', 'vitaminreich']
  },
  {
    id: 'wrap-braunschweig',
    title: 'Braunschweig Lieblings-Wrap',
    type: 'lunch',
    duration: 15,
    difficulty: 'leicht',
    description: 'Schneller Wrap mit Kraut, Hummus und Crunch.',
    ingredients: [
      { item: 'Weizentortilla', amount: '1 Stueck' },
      { item: 'Rotkohl', amount: '1 Handvoll, fein geschnitten' },
      { item: 'Karotte', amount: '1 geraspelte' },
      { item: 'Hummus', amount: '2 EL' },
      { item: 'Gerostete Kichererbsen', amount: '2 EL' },
      { item: 'Apfel', amount: '1/2, in Scheiben' }
    ],
    instructions: [
      'Wrap in der Pfanne erwaermen.',
      'Hummus verstreichen und mit Rotkohl, Karotte, Apfel und Kichererbsen belegen.',
      'Fest einrollen und diagonal halbieren.'
    ],
    nutrition: { calories: 410, protein: 15, carbs: 60, fat: 10 },
    equipment: ['Pfanne'],
    tags: ['schnell', 'unterwegs']
  },
  {
    id: 'curry-coco',
    title: 'Kichererbsen-Kokos-Curry',
    type: 'dinner',
    duration: 25,
    difficulty: 'leicht',
    description: 'Warmes Feierabendgericht mit milden Gewuerzen.',
    ingredients: [
      { item: 'Basmatireis', amount: '70 g' },
      { item: 'Kichererbsen (gekocht)', amount: '150 g' },
      { item: 'Kokosmilch light', amount: '200 ml' },
      { item: 'TK-Erbsen', amount: '80 g' },
      { item: 'Spinat', amount: '1 Handvoll' },
      { item: 'Currypaste gelb', amount: '1 EL' },
      { item: 'Limettensaft', amount: '1 TL' }
    ],
    instructions: [
      'Reis nach Packungsanweisung kochen.',
      'Currypaste in einem Topf mit wenig Oel anroesten.',
      'Kichererbsen, Kokosmilch und Erbsen dazugeben und 10 Minuten koecheln lassen.',
      'Spinat unterheben, mit Limettensaft abschmecken und mit Reis servieren.'
    ],
    nutrition: { calories: 540, protein: 20, carbs: 78, fat: 16 },
    equipment: ['Topf', 'Kochloeffel'],
    tags: ['wohlfuehlgericht', 'mild', 'vegan']
  },
  {
    id: 'sheet-pan-veggies',
    title: 'Ofengemuese mit Tempeh und Tahini-Joghurt',
    type: 'dinner',
    duration: 35,
    difficulty: 'leicht',
    description: 'Ein Blech voller unterschiedlicher Texturen und Proteine.',
    ingredients: [
      { item: 'Tempeh', amount: '120 g' },
      { item: 'Kartoffeln', amount: '200 g' },
      { item: 'Rote Beete', amount: '1 kleine' },
      { item: 'Zucchini', amount: '1/2 Stueck' },
      { item: 'Olivenoel', amount: '1 EL' },
      { item: 'Tahini', amount: '1 EL' },
      { item: 'Sojajoghurt', amount: '2 EL' },
      { item: 'Zitronensaft', amount: '1 TL' }
    ],
    instructions: [
      'Ofen auf 200 Grad Umluft vorheizen.',
      'Gemuese und Tempeh in Wuerfel schneiden, mit Oel und Salz vermengen und auf ein Blech geben.',
      '25 Minuten roesten, nach der Haelfte einmal wenden.',
      'Tahini mit Sojajoghurt und Zitronensaft cremig ruehren und zum Servieren darueber geben.'
    ],
    nutrition: { calories: 520, protein: 24, carbs: 58, fat: 20 },
    equipment: ['Backblech', 'Schuessel'],
    tags: ['ofen', 'proteinreich', 'vegan']
  },
  {
    id: 'pea-risotto',
    title: 'Erbsen-Zitronen-Risotto',
    type: 'dinner',
    duration: 30,
    difficulty: 'mittel',
    description: 'Cremiges Risotto mit leichter Zitrusnote.',
    ingredients: [
      { item: 'Risottoreis', amount: '80 g' },
      { item: 'Gemuesegruetze oder Fond', amount: '500 ml' },
      { item: 'Zwiebel', amount: '1/2 Stueck' },
      { item: 'TK-Erbsen', amount: '100 g' },
      { item: 'Zitrone', amount: '1/2, Abrieb und Saft' },
      { item: 'Hefeflocken', amount: '1 EL' },
      { item: 'Petersilie', amount: '2 EL, gehackt' }
    ],
    instructions: [
      'Zwiebel fein hacken und in einem Topf glasig duensten.',
      'Reis zugeben, kurz anschwitzen und schluckweise mit heisser Bruehe aufgiessen.',
      'Staendig ruehren, bis der Reis cremig ist (ca. 18 Minuten).',
      'Erbsen, Zitronenabrieb und Hefeflocken unterheben, mit Saft und Petersilie abschmecken.'
    ],
    nutrition: { calories: 500, protein: 16, carbs: 86, fat: 10 },
    equipment: ['Topf', 'Kochloeffel'],
    tags: ['komfort', 'frisch']
  },
  {
    id: 'ramen-speedy',
    title: 'Schnelle Miso-Ramen',
    type: 'dinner',
    duration: 20,
    difficulty: 'leicht',
    description: 'Wuerzige Suppe mit Nudeln, Pilzen und Pak Choi.',
    ingredients: [
      { item: 'Ramennudeln', amount: '1 Nest' },
      { item: 'Miso-Paste hell', amount: '1 EL' },
      { item: 'Sojasauce', amount: '1 EL' },
      { item: 'Champignons', amount: '4 Stueck, in Scheiben' },
      { item: 'Pak Choi', amount: '1 kleiner' },
      { item: 'Ingwer', amount: '1 TL, gerieben' },
      { item: 'Sesam', amount: '1 TL' }
    ],
    instructions: [
      '600 ml Wasser aufkochen, Miso und Sojasauce einruehren.',
      'Nudeln nach Packung in der Bruehe garen.',
      'Pilze, Pak Choi und Ingwer zugeben und 3 Minuten koecheln.',
      'Mit Sesam bestreuen.'
    ],
    nutrition: { calories: 430, protein: 18, carbs: 60, fat: 12 },
    equipment: ['Topf'],
    tags: ['schnell', 'suppe']
  },
  {
    id: 'energy-balls',
    title: 'Energy-Balls Kakao',
    type: 'snack',
    duration: 15,
    difficulty: 'leicht',
    description: 'Suesser Snack mit Datteln, Kakao und Hafer.',
    ingredients: [
      { item: 'Medjoul-Datteln', amount: '6 Stueck' },
      { item: 'Haferflocken', amount: '40 g' },
      { item: 'Kakaopulver', amount: '1 EL' },
      { item: 'Mandeln', amount: '30 g' },
      { item: 'Meersalz', amount: '1 Prise' }
    ],
    instructions: [
      'Datteln entkernen und mit den anderen Zutaten in den Mixer geben.',
      'Zu einer klebrigen Masse mixen und zu Baellchen rollen.',
      'Im Kuehlschrank 20 Minuten fest werden lassen.'
    ],
    nutrition: { calories: 90, protein: 3, carbs: 13, fat: 3 },
    equipment: ['Kuechenmaschine'],
    tags: ['snack', 'sattmacher']
  },
  {
    id: 'veggie-sandwich',
    title: 'Gemuesiges Abendbrot-Sandwich',
    type: 'snack',
    duration: 10,
    difficulty: 'leicht',
    description: 'Belegtes Sandwich fuer unterwegs oder als schnelles Abendbrot.',
    ingredients: [
      { item: 'Vollkorntoast', amount: '2 Scheiben' },
      { item: 'Hummus', amount: '2 EL' },
      { item: 'Gurke', amount: '4 Scheiben' },
      { item: 'Tomate', amount: '2 Scheiben' },
      { item: 'Kresse', amount: 'etwas' }
    ],
    instructions: [
      'Toast toasten und mit Hummus bestreichen.',
      'Gurke, Tomate und Kresse darauf verteilen.',
      'Zweite Scheibe auflegen, halbieren und geniessen.'
    ],
    nutrition: { calories: 260, protein: 9, carbs: 38, fat: 8 },
    equipment: ['Toaster', 'Messer'],
    tags: ['unterwegs', 'schnell']
  }
];

export function getRecipesByType(type) {
  return recipes.filter((recipe) => recipe.type === type);
}

export function getRecipeById(id) {
  return recipes.find((recipe) => recipe.id === id);
}
