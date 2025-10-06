export const cleaningGuides = [
  {
    id: 'allzweck',
    title: 'Allzweckreiniger',
    useCases: ['Kuechenflaechen', 'Boeden ohne Holz', 'Tische'],
    instructions: [
      '1 bis 2 Spritzer in einen Eimer mit warmem Wasser geben.',
      'Mit einem Mikrofasertuch wischen, danach trocken nachwischen.'
    ],
    safety: 'Bei Hautkontakt einfach mit Wasser abspuelen. Nicht mit Chlorreiniger mischen.',
    costTip: 'Drogeriemarke Eigenlabel ist genauso gut wie Markenprodukt. Auf Umweltzeichen achten.'
  },
  {
    id: 'badreiniger',
    title: 'Badreiniger (ohne Chlor)',
    useCases: ['Waschbecken', 'Dusche', 'Armaturen'],
    instructions: [
      'Aufspritzen, 2 Minuten einwirken lassen.',
      'Mit Schwamm oder Tuch verteilen und mit klarem Wasser abspuelen.'
    ],
    safety: 'Bei empfindlicher Haut Handschuhe tragen, ansonsten reicht anschliessendes Haendewaschen.',
    costTip: 'Mittelpreisige Produkte mit Zitrussaeuren loesen Kalk gut. Teure Premiumprodukte sind hier nicht noetig.'
  },
  {
    id: 'glasreiniger',
    title: 'Glasreiniger',
    useCases: ['Spiegel', 'Fenster', 'Glastisch'],
    instructions: [
      'Sparsam aufspritzen, nicht zu nass.',
      'Mit fusselfreiem Tuch (z. B. Mikrofasertuch) kreisend trocknen.'
    ],
    safety: 'Bei Hautkontakt mit Wasser abwaschen. Inhalation vermeiden.',
    costTip: 'Eigenmarken mit Alkohol reinigen gut. Wiederbefuellbare Flaschen sind guenstiger.'
  },
  {
    id: 'geschirrspueler-tabs',
    title: 'Geschirrspueler Tabs',
    useCases: ['Geschirrspuelmaschine'],
    instructions: [
      'Ein Tab in die vorgesehene Kammer legen.',
      'Programm "Eco" oder "Auto" waehlen, Maschine nicht ueberfuellen.'
    ],
    safety: 'Tabs nicht mit nassen Haenden anfassen. Bei Hautkontakt abspuelen.',
    costTip: 'Eigenmarke reicht. Pulver ist oft guenstiger und erlaubt angepasste Dosierung.'
  }
];

export const scenarioAdvice = [
  {
    id: 'stain-red-wine',
    question: 'Roter Fleck auf dem Teppich',
    answer: 'Sofort mit Kuechenpapier tupfen, dann Mineralwasser oder Sodawasser darueber geben und erneut tupfen. Noch feucht mit mildem Teppichreiniger nachbehandeln.'
  },
  {
    id: 'skin-irritation',
    question: 'Haut reagiert auf Reiniger',
    answer: 'Haut unter fliessendem Wasser 5 Minuten abwaschen. Wenn es brennt, Aloe-Vera-Gel auftragen. Bei starker Roetung Betreuung oder Arzt kontaktieren.'
  },
  {
    id: 'where-buy',
    question: 'Wo bekomme ich was guenstig?',
    answer: 'Drogerien wie DM oder Rossmann haben Eigenmarken (z. B. Denkmit) mit guten Testergebnissen. Fuer groessere Mengen kann ein Wochenangebot vom Supermarkt genutzt werden.'
  }
];
