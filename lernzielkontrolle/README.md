# Lernzielkontrolle – Power BI Schulung

30 Multiple-Choice-Fragen (eine richtige Antwort je Frage) über alle Kapitel des
Skripts – als **benotetes Google-Forms-Quiz** mit hinterlegten Lösungen und Punkten.

| Datei | Zweck |
|---|---|
| [`google-forms-lernzielkontrolle.gs`](google-forms-lernzielkontrolle.gs) | Generator-Skript – erzeugt das fertige Formular in Ihrem Google-Konto |
| [`fragen-loesungen.md`](fragen-loesungen.md) | Menschlich lesbare Fassung mit **markierten Lösungen** (für Trainer/Druck) |

## Warum ein Skript statt eines Imports?

Google Forms hat **keinen** eingebauten Import aus CSV/Excel/Text. Der einzige Weg,
Fragen ohne manuelles Abtippen „direkt“ in ein Formular zu bekommen, ist ein kleines
**Google Apps Script**. Es baut das Quiz per Knopfdruck komplett auf – inklusive
richtiger Antworten, Punkte und Kapitel-Abschnitte.

## So erzeugen Sie das Formular (ca. 1 Minute)

1. **[script.google.com](https://script.google.com)** öffnen → **Neues Projekt**.
2. Den gesamten Inhalt von `google-forms-lernzielkontrolle.gs` in den Editor kopieren
   (den vorhandenen Beispielcode ersetzen) und speichern.
3. Oben in der Funktionsauswahl **`erzeugeLernzielkontrolle`** wählen → **Ausführen**.
4. Beim **ersten** Lauf einmalig die Berechtigung bestätigen
   (Google → „Erweitert“ → „… zulassen“).
5. Menü **Ausführung → Protokoll** öffnen: Dort steht der **Bearbeitungs-Link** zum
   fertig erstellten Formular. Fertig.

Das Formular liegt danach in Ihrem **Google Drive** und lässt sich dort wie jedes
andere Formular anpassen, teilen und auswerten.

## Eigenschaften des erzeugten Quiz

- **Benotetes Quiz** (`Als Quiz`): richtige Antworten sind hinterlegt → automatische
  Bewertung, 1 Punkt je Frage (30 Punkte gesamt).
- **Antwortreihenfolge** wird pro Frage **zufällig gemischt**.
- **Kapitel-Abschnitte** als Überschriften (Kapitel 0–7).
- Alle Fragen sind **Pflichtfelder**, Fortschrittsbalken aktiv.

## Anpassen

- **Fragen ändern/ergänzen:** im `.gs` das Objekt `QUIZ.sections` bearbeiten
  (`correct` = 0-basierter Index der richtigen Antwort).
- **Punkte pro Frage:** `QUIZ.pointsPerQuestion` global oder `points:` je Frage.
- **Mehrfachauswahl** statt einer Antwort: `addMultipleChoiceItem()` durch
  `addCheckboxItem()` ersetzen (dann mehrere Choices als korrekt markieren).
