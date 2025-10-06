export const quizSets = {
  math: [
    {
      id: 'math-1x1-7',
      question: 'Wie viel ist 7 mal 6?',
      options: ['36', '42', '48', '56'],
      answer: '42',
      explanation: '7 * 6 = 42. Tipp: 5*7 + 2*7.'
    },
    {
      id: 'math-division',
      question: '81 geteilt durch 9 ergibt ...?',
      options: ['8', '9', '10', '7'],
      answer: '9',
      explanation: '81 : 9 = 9, da 9 * 9 = 81.'
    },
    {
      id: 'math-frac',
      question: 'Du hast einen Kuchen. Du isst eine Haelfte. Wie viel bleibt uebrig?',
      options: ['Ein Viertel', 'Ein Drittel', 'Eine Haelfte', 'Drei Viertel'],
      answer: 'Eine Haelfte',
      explanation: 'Eine Haelfte gegessen bedeutet eine Haelfte bleibt.'
    },
    {
      id: 'math-time',
      question: 'Es ist 14:30 Uhr. In 45 Minuten ist es ...',
      options: ['15:00 Uhr', '15:15 Uhr', '15:30 Uhr', '15:45 Uhr'],
      answer: '15:15 Uhr',
      explanation: '30 + 45 Minuten = 1 Stunde 15 Minuten.'
    },
    {
      id: 'math-percent',
      question: '20 Prozent von 50 Euro sind ...?',
      options: ['5 Euro', '10 Euro', '15 Euro', '20 Euro'],
      answer: '10 Euro',
      explanation: '50 * 0,2 = 10.'
    }
  ],
  english: [
    {
      id: 'eng-hello',
      question: 'Wie sagt man auf Englisch "Guten Morgen"?',
      options: ['Good night', 'Good morning', 'Hello there', 'Goodbye'],
      answer: 'Good morning',
      explanation: 'Good morning ist die passende Begruessung am Morgen.'
    },
    {
      id: 'eng-thanks',
      question: 'Was bedeutet "Thank you"?',
      options: ['Bitte', 'Danke', 'Entschuldigung', 'Gerne'],
      answer: 'Danke',
      explanation: 'Thank you = Danke.'
    },
    {
      id: 'eng-question',
      question: 'Wie fragst du "Wo ist die Toilette?" auf Englisch?',
      options: ['Where is the toilet?', 'What is the toilet?', 'Where are toilet?', 'Where toilet is?'],
      answer: 'Where is the toilet?',
      explanation: 'Richtige Reihenfolge: Where is the ...'
    },
    {
      id: 'eng-numbers',
      question: 'Was heisst die Zahl 12 auf Englisch?',
      options: ['Twelve', 'Twenty', 'Ten', 'Eleven'],
      answer: 'Twelve',
      explanation: '12 = twelve.'
    },
    {
      id: 'eng-sentence',
      question: 'Vervollstaendige: "I would like a cup of ..."',
      options: ['tee', 'tea', 'coffe', 'water'],
      answer: 'tea',
      explanation: 'Tee auf Englisch wird tea geschrieben.'
    }
  ],
  geography: [
    {
      id: 'geo-continent',
      question: 'Auf welchem Kontinent liegt Deutschland?',
      options: ['Asien', 'Afrika', 'Europa', 'Sueddamerika'],
      answer: 'Europa',
      explanation: 'Deutschland ist ein Land in Europa.'
    },
    {
      id: 'geo-capital-lower-saxony',
      question: 'Wie heisst die Hauptstadt von Niedersachsen?',
      options: ['Braunschweig', 'Hannover', 'Oldenburg', 'Osnabrueck'],
      answer: 'Hannover',
      explanation: 'Braunschweig ist Grossstadt, aber die Landeshauptstadt ist Hannover.'
    },
    {
      id: 'geo-river',
      question: 'Welcher Fluss fliesst durch Braunschweig?',
      options: ['Spree', 'Donau', 'Oker', 'Elbe'],
      answer: 'Oker',
      explanation: 'Die Oker durchquert Braunschweig.'
    },
    {
      id: 'geo-country',
      question: 'Welches Land gehoert NICHT zur EU?',
      options: ['Spanien', 'Schweden', 'Norwegen', 'Portugal'],
      answer: 'Norwegen',
      explanation: 'Norwegen ist in Europa aber nicht in der EU.'
    },
    {
      id: 'geo-mountains',
      question: 'Wie heisst das kleine Gebirge suedlich von Braunschweig?',
      options: ['Harz', 'Alpen', 'Schwaebische Alb', 'Erzgebirge'],
      answer: 'Harz',
      explanation: 'Der Harz ist schnell erreichbar und beliebt fuer Ausfluege.'
    }
  ],
  politics: [
    {
      id: 'pol-chancellor',
      question: 'Wie heisst der aktuelle Bundeskanzler Deutschlands?',
      options: ['Olaf Scholz', 'Angela Merkel', 'Frank-Walter Steinmeier', 'Robert Habeck'],
      answer: 'Olaf Scholz',
      explanation: 'Seit 2021 ist Olaf Scholz Bundeskanzler.'
    },
    {
      id: 'pol-president',
      question: 'Welche Rolle hat der Bundesprasident?',
      options: ['Leitet die Regierung', 'Reprasentiert das Land und unterschreibt Gesetze', 'Fuehrt das Finanzministerium', 'Ist Chef der Polizei'],
      answer: 'Reprasentiert das Land und unterschreibt Gesetze',
      explanation: 'Der Bundesprasident ist vor allem repraesentativ taetig.'
    },
    {
      id: 'pol-parliament',
      question: 'Wie heisst das deutsche Parlament?',
      options: ['Bundestag', 'Bundesrat', 'Reichstag', 'Landtag'],
      answer: 'Bundestag',
      explanation: 'Der Bundestag ist das Parlament des Bundes.'
    },
    {
      id: 'pol-election',
      question: 'Wie oft finden Bundestagswahlen statt?',
      options: ['Alle 2 Jahre', 'Alle 4 Jahre', 'Jedes Jahr', 'Alle 6 Jahre'],
      answer: 'Alle 4 Jahre',
      explanation: 'Regelmaessig alle vier Jahre, Ausnahmen bei Neuwahlen.'
    },
    {
      id: 'pol-minister',
      question: 'Welche Aufgabe hat das Gesundheitsministerium?',
      options: ['Schulen organisieren', 'Gesundheitssystem planen und schuetzen', 'Polizei fuehren', 'Strassen bauen'],
      answer: 'Gesundheitssystem planen und schuetzen',
      explanation: 'Das Ministerium kuemmert sich um Krankenhaeuser, Praevention und Pflege.'
    }
  ],
  news: [
    {
      id: 'news-local-1',
      question: 'Der neue barrierefreie Busbahnhof in Braunschweig wurde eroeffnet. Was bedeutet barrierefrei?',
      options: ['Ohne Farbe gestrichen', 'Fuer Menschen mit Beeintraechtigungen gut nutzbar', 'Nur fuer Busse nutzbar', 'Sehr laut'],
      answer: 'Fuer Menschen mit Beeintraechtigungen gut nutzbar',
      explanation: 'Barrierefrei heisst, dass Rampen, breite Wege und klare Beschilderung vorhanden sind.'
    },
    {
      id: 'news-energy',
      question: 'Warum sollen wir Energie sparen?',
      options: ['Damit es dunkler ist', 'Um Umwelt und Geldbeutel zu schonen', 'Damit Lampen laenger halten', 'Es gibt keinen Grund'],
      answer: 'Um Umwelt und Geldbeutel zu schonen',
      explanation: 'Energie sparen hilft Klima und spart Kosten.'
    },
    {
      id: 'news-weather',
      question: 'Diese Woche wird es sehr warm. Was ist wichtig?',
      options: ['Viel Wasser trinken', 'Fenster immer offen lassen', 'Nur suesse Getraenke trinken', 'Sport in der Mittagshitze'],
      answer: 'Viel Wasser trinken',
      explanation: 'Ausreichend trinken und Mittagshitze vermeiden.'
    },
    {
      id: 'news-health',
      question: 'Eine neue Grippeimpfung wird empfohlen. Wer hilft bei Fragen?',
      options: ['Die Bank', 'Hausarzt oder Aerztin', 'Supermarkt', 'Nachbar'],
      answer: 'Hausarzt oder Aerztin',
      explanation: 'Medizinische Fragen klaert man mit Fachpersonal.'
    },
    {
      id: 'news-digital',
      question: 'Warum ist ein digitales Haushaltsbuch praktisch?',
      options: ['Weil es bunt aussieht', 'Es hilft, Einnahmen und Ausgaben im Blick zu behalten', 'Es ersetzt alle Apps', 'Es kostet Geld'],
      answer: 'Es hilft, Einnahmen und Ausgaben im Blick zu behalten',
      explanation: 'Digitale Haushaltsbuecher zeigen, wohin das Geld fliesst.'
    }
  ]
};

export function getQuestionsForCategory(category) {
  return quizSets[category] ?? [];
}
