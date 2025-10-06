# WohnAs Web App

WohnAs ist ein modular aufgebauter Assistent fuer Menschen mit Unterstuetzungsbedarf im eigenen Zuhause. Der aktuelle Prototyp fokussiert auf Wochenplanung, Einkauf, Haushaltsanleitung, Freizeitgestaltung, Wohlbefinden, Lernquiz und eine einfache Sprachsteuerung.

## Inhalte

- **Planung**: Veganer Wochenplan mit Rezeptbibliothek, dynamischer Einkaufsliste und Anpassung pro Mahlzeit.
- **Haushalt & Sicherheit**: Schritt-fuer-Schritt Hilfen fuer Geraete sowie Produktempfehlungen mit Sicherheitshinweisen.
- **Freizeit & Bewegung**: Wochenkalender mit Vorschlaegen, Atemuebungen und Ereignissen rund um Braunschweig.
- **Wohlbefinden**: Affirmationen, Atemtimer mit Sprachausgabe, Grounding-Guide und Sorgenjournal.
- **Lernen**: Kategorien-basierte Quizmodule (Mathe, Englisch, Geografie, Politik, Nachrichten) mit Verlauf.
- **Sprachkonsole**: Grundlegende Sprachbefehle wie Einkaufslisten-Ergaenzungen oder Planabfragen (Fallback ueber Texteingabe).

## Projektstruktur

```
.
|-- index.html           # Einstieg, laedt die Web Components
|-- src
|   |-- components       # Web Components fuer die UI-Module
|   |-- data             # Statische Inhalte (Rezepte, Aktivitaeten, Fragen ...)
|   |-- services         # Fachlogik fuer Planung, Shopping, Quiz, Wellbeing
|   |-- state            # Zentraler Zustand und Aktionen
|   |-- styles           # Basis-Stylesheet
|   `-- utils            # Hilfsfunktionen
`-- tests
    `-- run-tests.js     # Leichte Smoke-Tests fuer Kerndienste
```

## Entwicklung starten

1. Einmalig Tests laufen lassen:

   ```bash
   npm test
   ```

2. Umgebung fuer Realtime Sprachfunktion vorbereiten:

   ```bash
   export OPENAI_API_KEY="sk-..."   # Dein OpenAI Key (gpt-4o realtime wird genutzt)
   npm install                      # Installiert Express + ws fuer den Backend-Server
   ```

3. Lokalen Server starten:

   ```bash
   npm start
   ```

   Der Server liefert statische Dateien und stellt unter `/ws/speech` einen WebSocket bereit, der Audio an die OpenAI Realtime API weiterreicht. Standard-Port: `http://localhost:3000`.

4. Browser oeffnen: `http://localhost:3000/index.html`

> Hinweis: Die Realtime-Spracherkennung benoetigt einen modernen Chromium-Browser (Chrome, Edge) und einen sicheren Ursprung (localhost gilt als sicher). Ohne API-Key oder falls das Backend nicht erreichbar ist, faellt das System automatisch auf die lokale Web Speech API bzw. Texteingabe zurueck.

## Tests

`npm test` fuehrt einen kleinen Satz Smoke-Tests aus, die Plan- und Quizlogik, Atem-Timeline sowie Sprachparser pruefen. Die Tests benutzen Node ohne weitere Abhaengigkeiten.

## Weiterentwicklung

- Anbindung an ein echtes Backend fuer Benutzerkonten, Erinnerungen und Echtzeitkommunikation.
- Austauschbares LLM-Gateway (z. B. Google Gemini) ueber einen dedizierten Service-Layer.
- Erweiterte Sicherheits-Workflows: Notfallkontakte, Sensor-Integrationen.
- Native App-Wrapper fuer iOS (React Native, SwiftUI oder Ionic) basierend auf den vorhandenen Services.
- Tiefergehende Barrierefreiheit (Screenreader-Flows, Tastatur-Shortcuts, hohe Kontrastmodi).
