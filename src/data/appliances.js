export const appliances = [
  {
    id: 'ceran-hob',
    name: 'Ceran-Kochfeld',
    category: 'kueche',
    overview: 'Schritt-fuer-Schritt Anleitung zum sicheren Kochen.',
    steps: [
      'Vor dem Start pruefen, ob alle Kochfelder sauber und trocken sind.',
      'Topf oder Pfanne mittig auf die passende Herdplatte stellen.',
      'Passende Stufe waehlen: 1-3 fuer Warmhalten, 4-6 fuer Kochen, 7-9 fuer Anbraten.',
      'Beim Kochen nie unbeaufsichtigt lassen und die Anzeige nach dem Kochen pruefen.',
      'Nach dem Abschalten Kontrollleuchte abwarten, erst beruehren wenn sie aus ist.'
    ],
    safety: [
      'Keine leeren Toepfe erhitzen.',
      'Griffe seitlich ausrichten, damit nichts dagegen stoesst.',
      'Spritzer sofort mit feuchtem Tuch entfernen (Kochfeld vorher abkuehlen lassen).'
    ],
    troubleshooting: [
      'Wenn das Feld nicht startet, pruefen ob die Kindersicherung aktiviert ist.',
      'Bei Fehlermeldung "E" einmal ausschalten und Steckdose pruefen.'
    ]
  },
  {
    id: 'oven',
    name: 'Backofen',
    category: 'kueche',
    overview: 'Heissluft und Ober-/Unterhitze leicht erklaert.',
    steps: [
      'Backblech mit Backpapier auslegen.',
      'Gewuenschte Funktion und Temperatur waehlen (meist 180 Grad Umluft).',
      'Ofen vorheizen lassen, Signallampe beachten.',
      'Speisen mittig platzieren und Timer setzen.',
      'Nach dem Backen Ofen ausschalten und Tuere spaltweit offen lassen, damit er auskuehlt.'
    ],
    safety: [
      'Topflappen bereitlegen, um Verbruehungen zu vermeiden.',
      'Nicht auf den Ofen lehnen, wenn er laeuft.',
      'Bei starker Rauchentwicklung ausschalten und Fenster oeffnen.'
    ],
    troubleshooting: [
      'Wenn nichts heizt, kontrollieren ob Uhrzeit eingestellt ist (Kindersicherung).',
      'Fehlende Hitze kann an einer defekten Sicherung liegen -> Betreuung informieren.'
    ]
  },
  {
    id: 'washing-machine',
    name: 'Waschmaschine',
    category: 'haushalt',
    overview: 'Einfache Programme fuer kleine Haushalte.',
    steps: [
      'Waesche nach Farben trennen und Trommel maximal zu zwei Dritteln fuellen.',
      '30 Grad Pflegeleicht fuer bunte Waesche auswaehlen.',
      'Waschmittel in Schublade Fach II einfuellen, optional Weichspueler in Fach mit Bluemchen.',
      'Start taste druecken und warten bis Programm fertig ist.',
      'Nach Ende Tuere oeffnen, Waesche entnehmen und Trommel zum Lueften offen lassen.'
    ],
    safety: [
      'Nie nasse Waesche lange in der Maschine lassen (Geruchsbildung).',
      'Vor dem Start pruefen, ob kein Tier oder Gegenstand in der Trommel ist.',
      'Stromstecker nicht mit nassen Haenden beruehren.'
    ],
    troubleshooting: [
      'Wenn die Maschine nicht startet, Tuere fest zudruecken.',
      'Bei Fehlercode E18: Fluessigkeit im Flusensieb pruefen -> Betreuung kontaktieren wenn unklar.'
    ]
  },
  {
    id: 'fridge',
    name: 'Kuehlschrank ohne Gefrierfach',
    category: 'haushalt',
    overview: 'Lebensmittel sicher einraeumen und Temperatur pruefen.',
    steps: [
      'Regelmaessig Temperatur ueber das Thermometer pruefen (4-7 Grad).',
      'Lebensmittel nach Haltbarkeit sortieren: Schnell verbrauchtes ins obere Fach, Gemuese ins untere.',
      'Einmal pro Woche Glasplatten mit feuchtem Tuch abwischen.',
      'Wasserbehaelter der Gemuese-Schublade trocknen, wenn sich Kondenswasser bildet.'
    ],
    safety: [
      'Tuere immer komplett schliessen, damit keine Kaelte verloren geht.',
      'Nichts Heisses hinein stellen, erst abkuehlen lassen.'
    ],
    troubleshooting: [
      'Bei Warmwerden Lautstaerke pruefen, Kompressor hoeren. Wenn nicht -> Fachperson rufen.',
      'Wenn Eis an der Rueckwand, Geraet ausschalten, Tuer offen lassen, Handtuch davor legen.'
    ]
  }
];

export function getApplianceById(id) {
  return appliances.find((appliance) => appliance.id === id);
}
