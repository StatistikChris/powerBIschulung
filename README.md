# Power BI Schulung – Vom Rohdatensatz zum fertigen Datenmodell

Schulungsunterlagen für **Controlling-Mitarbeiter** (Einsteiger & Fortgeschrittene,
mit Profi-Ausblicken).
**Teil 1:** Daten einlesen → transformieren → Datenmodell (bis zum fertigen Modell).
**Teil 2:** Visualisierung → Machine Learning & KI → Copilot (vom Modell zur Auswertung,
Vorhersage und KI-gestützten Analyse).

## Inhalt

| Datei | Thema |
|---|---|
| [`inhaltsangabe.md`](inhaltsangabe.md) | Gliederung/Stichpunkte (Grundgerüst) |
| [`skript/00-einfuehrung-und-datensaetze.md`](skript/00-einfuehrung-und-datensaetze.md) | Grundlagen, Aufbau, die zwei Datensätze |
| [`skript/01-daten-einlesen.md`](skript/01-daten-einlesen.md) | Quellen, „Aus Ordner", Gebietsschema |
| [`skript/02-daten-transformieren.md`](skript/02-daten-transformieren.md) | Power Query, Unpivot, Merge, Folding |
| [`skript/03-datenmodell.md`](skript/03-datenmodell.md) | Sternschema, Beziehungen, Kalender, kurzer DAX-Teil |
| [`skript/04-abschluss.md`](skript/04-abschluss.md) | Abnahme-Checkliste & Ausblick (Ende Teil 1) |
| [`skript/05-visualisierung.md`](skript/05-visualisierung.md) | Skalenniveaus, uni-/bi-/multivariat, Diagrammwahl, Styleguide |
| [`skript/06-machine-learning-und-ki.md`](skript/06-machine-learning-und-ki.md) | Modelltypen, supervised/unsupervised/generativ, KI-Funktionen in Power BI |
| [`skript/07-copilot-und-datenanalyse.md`](skript/07-copilot-und-datenanalyse.md) | LLM/Agent/Workflow, Kontext (Prompts, Function Calling, RAG), Copilot in M365/Excel/Power BI |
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
