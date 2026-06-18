# Power BI Schulung – Vom Rohdatensatz zum fertigen Datenmodell

Schulungsunterlagen für **Controlling-Mitarbeiter** (Einsteiger & Fortgeschrittene,
mit Profi-Ausblicken). Themen: **Daten einlesen → transformieren → Datenmodell**.
Die Schulung endet beim fertigen Datenmodell; die Dashboard-Erstellung ist **nicht**
enthalten.

## Inhalt

| Datei | Thema |
|---|---|
| [`inhaltsangabe.md`](inhaltsangabe.md) | Gliederung/Stichpunkte (Grundgerüst) |
| [`skript/00-einfuehrung-und-datensaetze.md`](skript/00-einfuehrung-und-datensaetze.md) | Grundlagen, Aufbau, die zwei Datensätze |
| [`skript/01-daten-einlesen.md`](skript/01-daten-einlesen.md) | Quellen, „Aus Ordner", Gebietsschema |
| [`skript/02-daten-transformieren.md`](skript/02-daten-transformieren.md) | Power Query, Unpivot, Merge, Folding |
| [`skript/03-datenmodell.md`](skript/03-datenmodell.md) | Sternschema, Beziehungen, Kalender, kurzer DAX-Teil |
| [`skript/04-abschluss.md`](skript/04-abschluss.md) | Abnahme-Checkliste & Ausblick |
| [`skript/99-loesungen-buerotech.md`](skript/99-loesungen-buerotech.md) | Lösungen der Übungen (für Trainer) |

## Datensätze

Zwei parallel aufgebaute Beispiele im Ordner [`daten/`](daten/):

- **`daten/velora/`** – Demo „Velora GmbH" (Fahrrad-Großhandel), wird in den
  🛠️-Abschnitten **gemeinsam** nachgebaut.
- **`daten/buerotech/`** – Übung „Bürotech GmbH" (Büromaterial), für die ✏️-Aufgaben
  der **Teilnehmer**.

Beide enthalten bewusst „typische Probleme" (deutsches Zahlen-/Datumsformat,
gemischte Schreibweisen, fehlende Schlüssel, Dublette, Pivot-Plan). Die Rohdaten
werden deterministisch von [`daten/_generator.py`](daten/_generator.py) erzeugt –
zum Neu-/Nachgenerieren: `python3 daten/_generator.py`.

## Didaktik

Jedes Kapitel nutzt: 🛠️ Demo zum Mitmachen · ✏️ Übungsaufgaben · 💡 Merksätze ·
🔁 Wiederholungen · ❓ Verständnisfragen (mit Lösungen) · 🚀 Profi-Ausblicke auf
reale Probleme.
