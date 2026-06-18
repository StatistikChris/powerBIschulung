# Datensätze

Zwei parallel aufgebaute Beispieldatensätze für die Schulung. Alle Dateien sind
**Semikolon-getrennt**, **UTF-8**, mit **deutschem Zahlenformat** (`1.299,00`) –
bewusst so, damit die Bereinigung geübt werden kann.

## `velora/` – Demo „Velora GmbH" (Fahrrad-Großhandel)

| Datei(en) | Rolle | Besonderheit / eingebautes Problem |
|---|---|---|
| `Bestellungen_{Nord,Sued,Ost,West}.csv` | Fakten (je Region) | „Aus Ordner"; ISO-Datumszeilen; eine Dublette (Nord); eine fehlende ProduktNr |
| `Produkte.csv` | Dimension | Kategorie uneinheitlich (`zubehör `, `ZUBEHÖR`, `fahrrad`) |
| `Kunden.csv` | Dimension | Umlaute (Codierung), Segment |
| `Umsatzplan_2023.csv` | Plan | Pivot-Layout (Monate als Spalten) + Titel-/Summenzeile → Unpivot |

## `buerotech/` – Übung „Bürotech GmbH" (Büromaterial)

| Datei(en) | Rolle | Besonderheit / eingebautes Problem |
|---|---|---|
| `Auftraege_{Q1..Q4}.csv` | Fakten (je Quartal) | „Aus Ordner"; eine Zeile `dd/MM/yyyy`; eine fehlende ArtikelNr |
| `Artikel.csv` | Dimension | Warengruppe uneinheitlich (`papier `, `SCHREIBGERÄTE`, `technik`) |
| `Kunden.csv` | Dimension | Branche |
| `Umsatzplan_2023.csv` | Plan | Pivot-Layout → Unpivot |

## Neu erzeugen

```bash
python3 daten/_generator.py
```

Deterministisch (fester Seed) – das Ergebnis ist reproduzierbar.
