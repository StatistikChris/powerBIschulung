# Kapitel 0 – Einführung, Grundlagen & die zwei Datensätze

> **Zielgruppe:** Mitarbeiter aus dem Controlling. Einsteiger und Fortgeschrittene.
> An passenden Stellen gibt es **🚀 Profi-Ausblicke** auf reale Probleme.
> **DAX** wird in dieser Schulung nur kurz angerissen – der Fokus liegt auf
> *Daten einlesen → transformieren → modellieren*.

---

## 0.1 So ist dieses Skript aufgebaut

Wir arbeiten durchgängig mit **zwei Datensätzen**:

| Rolle | Firma | Wir nutzen ihn für … |
|---|---|---|
| **Demo** (gemeinsam am Beamer nachbauen) | **Velora GmbH** – Fahrrad-Großhandel | Jede Technik wird zuerst hier vorgeführt |
| **Übung** (Teilnehmer selbst) | **Bürotech GmbH** – Büromaterial-Händler | Gleiche Technik selbständig anwenden |

Beide Datensätze sind **bewusst parallel aufgebaut**: Was Sie an Velora lernen,
übertragen Sie 1:1 auf Bürotech. Die Daten liegen im Ordner `daten/`.

Wiederkehrende Symbole im Skript:

- 🛠️ **Gemeinsam am Rechner (Velora)** – Schritt-für-Schritt zum Mitmachen
- ✏️ **Übung (Bürotech)** – Aufgabe für die Teilnehmer
- 💡 **Merksatz** – ein Satz, den man sich einprägt
- 🔁 **Wiederholung** – kurze Auffrischung
- ❓ **Verständnisfragen** – Selbstkontrolle (Lösungen am Kapitelende)
- 🚀 **Profi-Ausblick** – wie das Problem in echten Unternehmensdaten aussieht

---

## 0.2 Was ist Power BI? (in Controlling-Sprache)

Power BI ist ein Werkzeug, um **aus Rohdaten belastbare Auswertungen** zu machen –
ohne dass man jeden Monat von Hand Excel-Tabellen zusammenkopiert.

Drei Bausteine, die wir brauchen:

1. **Power Query** – das „ETL"-Modul: **E**xtrahieren (einlesen), **T**ransformieren
   (bereinigen), **L**aden. Hier passiert die ganze Datenaufbereitung.
2. **Datenmodell** – der „Maschinenraum": Tabellen, Beziehungen, Kennzahlen.
   Hier wird gespeichert und gerechnet.
3. **Berichtsansicht** – die Visualisierung (Diagramme, Dashboards). **Das ist Thema
   eines späteren Teils der Schulung** – dieser Teil führt bis zum fertigen Modell.

> 💡 **Merksatz:** *Power Query putzt die Daten, das Datenmodell ordnet sie,
> der Bericht zeigt sie. Wir kümmern uns um Putzen und Ordnen.*

### Die drei Ansichten in Power BI Desktop

Links am Rand sehen Sie drei Symbole:

- **Berichtsansicht** (Diagramm-Symbol) – Visuals bauen.
- **Datenansicht** (Tabellen-Symbol) – die geladenen Tabellen Zeile für Zeile ansehen.
- **Modellansicht** (Schema-Symbol) – Tabellen und ihre **Beziehungen** als Diagramm.

Der **Power Query Editor** ist ein *eigenes Fenster*; man öffnet es über
**Start → Daten transformieren**.

> 💡 **Merksatz:** *Power Query ist ein eigenes Fenster. „Daten transformieren"
> öffnet es, „Schließen & übernehmen" bringt die Daten ins Modell.*

### M und DAX – zwei Sprachen, zwei Welten

| | **M** (Power Query) | **DAX** (Datenmodell) |
|---|---|---|
| Wofür? | Daten **aufbereiten** (vor dem Laden) | Daten **auswerten** (nach dem Laden) |
| Wann läuft es? | Beim **Aktualisieren** | Beim **Anzeigen** eines Visuals |
| Beispiel | „Spalte aufteilen, Datum bereinigen" | „Umsatz, Deckungsbeitrag, Vorjahr" |

In dieser Schulung verbringen wir ~80 % der Zeit in **M / Power Query** und im
**Modell**. DAX kommt nur kurz in Kapitel 3.

---

## 0.3 Der durchgängige Workflow

```
   Quelle(n)      Power Query        Datenmodell        Bericht
   ─────────  →   ───────────   →    ───────────   →    ───────
   Excel/CSV      einlesen           Tabellen           Visuals
   Datenbank      bereinigen         Beziehungen        Dashboards
   Ordner         zusammenführen     Kennzahlen (DAX)   (späterer Teil
                                     Kalendertabelle     der Schulung)
```

> 💡 **Merksatz:** *Erst sauber einlesen, dann transformieren, dann modellieren –
> nie in der Reihenfolge schludern. Fehler, die früh entstehen, wachsen mit.*

---

## 0.4 Der Demo-Datensatz: **Velora GmbH**

**Geschichte:** Die Velora GmbH ist ein Fahrrad-Großhändler und beliefert Fach-
und Filialhändler in Deutschland, Österreich und der Schweiz. Das Controlling soll
**Umsatz, Deckungsbeitrag und Plan-Ist-Abweichung** auswerten. Die Daten kommen –
wie so oft – als **wild gewachsene Dateisammlung**:

```
daten/velora/
├── Bestellungen_Nord.csv      ┐
├── Bestellungen_Sued.csv      │  Verkäufe je Vertriebsregion,
├── Bestellungen_Ost.csv       │  gleiche Struktur (→ "Aus Ordner")
├── Bestellungen_West.csv      ┘
├── Produkte.csv               – Stammdaten Produkte (Dimension)
├── Kunden.csv                 – Stammdaten Kunden  (Dimension)
└── Umsatzplan_2023.csv        – Budget im "breiten" Pivot-Layout
```

**Bestellungen** (eine Faktentabelle, verteilt auf 4 Dateien). Spalten:
`BestellNr; Datum; KundenNr; ProduktNr; Menge; Einzelpreis; Rabatt`

Echtbeispiel aus `Bestellungen_Nord.csv`:

```
BestellNr;Datum;KundenNr;ProduktNr;Menge;Einzelpreis;Rabatt
B-50001;28.06.2023;K-008;P-1009;4;252,80;
B-50002;2023-05-17;K-008;P-1008;5;2.296,72;0,10   ← Datum im ISO-Format!
B-50004;03.12.2023;K-002;P-1005;16;31,19;0,05
```

**Eingebaute „typische Probleme"** (genau das üben wir später):

- Trennzeichen **Semikolon**, Dezimal-**Komma**, Tausender-**Punkt** (`2.296,72`)
- Datum meist `TT.MM.JJJJ`, aber **einzelne Zeilen im ISO-Format** `JJJJ-MM-TT`
- **Rabatt** teils leer, teils `0,05` (= 5 %)
- In `Produkte.csv` ist die **Kategorie uneinheitlich** geschrieben:
  `Zubehör`, `zubehör ` (mit Leerzeichen), `ZUBEHÖR`, `fahrrad`
- Eine **exakte Dublette** in `Bestellungen_Nord.csv`
- Eine Bestellzeile mit **fehlender ProduktNr**
- Der **Umsatzplan** ist ein Pivot (Monate als Spalten) mit Titel- und Summenzeile

> 💡 **Merksatz:** *Echte Controlling-Daten sind nie sauber. „Schmutz" ist kein
> Unfall, sondern der Normalfall – Power Query ist genau dafür gebaut.*

---

## 0.5 Der Übungs-Datensatz: **Bürotech GmbH**

**Geschichte:** Die Bürotech GmbH verkauft Büromaterial und -technik an Kanzleien,
Behörden und Firmen. Aufgabenstellung des Controllings: identisch zu Velora –
**Umsatz, Deckungsbeitrag, Plan-Ist**. Struktur **bewusst analog**:

```
daten/buerotech/
├── Auftraege_Q1.csv   ┐
├── Auftraege_Q2.csv   │  Verkäufe je Quartal, gleiche Struktur
├── Auftraege_Q3.csv   │  (→ "Aus Ordner")
├── Auftraege_Q4.csv   ┘
├── Artikel.csv        – Stammdaten Artikel (Dimension)
├── Kunden.csv         – Stammdaten Kunden  (Dimension)
└── Umsatzplan_2023.csv – Budget im Pivot-Layout
```

**Aufträge.** Spalten:
`AuftragNr; Datum; KundenNr; ArtikelNr; Menge; Listenpreis; Rabatt`

Die gleichen Stolperfallen sind eingebaut (deutsches Zahlenformat, ein abweichendes
Datumsformat `15/03/2023`, gemischte Schreibweise der **Warengruppe**, fehlende
ArtikelNr, Pivot-Plan). **Unterschiede zu Velora**, auf die Teilnehmer achten sollen:

- Verkäufe sind nach **Quartal** statt nach Region aufgeteilt
- Die Stammdaten heißen **Artikel** statt Produkte, **Warengruppe** statt Kategorie
- Der Kunde hat eine **Branche** statt eines **Segments**

> 💡 **Merksatz:** *Andere Spaltennamen, gleiches Prinzip. Wer das Muster erkennt,
> braucht keine Klick-Anleitung mehr.*

---

## 0.6 Lernziele der Schulung

Am Ende können die Teilnehmer …

1. verstreute Dateien **robust einlesen** und zu einer Tabelle zusammenführen,
2. typische **Datenfehler in Power Query elegant bereinigen**,
3. ein **Pivot-Layout entpivotieren**,
4. ein **Sternschema** (Fakten + Dimensionen) aufbauen,
5. **Beziehungen** und eine **Kalendertabelle** korrekt anlegen,
6. erste **Kennzahlen (Measures)** definieren,
7. ein **übergabefertiges Datenmodell** abliefern – die Basis für jedes Dashboard.

---

## ❓ Verständnisfragen zu Kapitel 0

1. In welchem der drei Bausteine bereinigen Sie Daten – Power Query, Datenmodell
   oder Bericht?
2. Was ist der Unterschied zwischen **M** und **DAX**?
3. Sie öffnen das Aufbereitungs-Fenster über welchen Menüpunkt?
4. Nennen Sie drei „typische Probleme", die im Velora-Datensatz stecken.

<details>
<summary>Lösungen</summary>

1. In **Power Query** (ETL). Das Modell ordnet/rechnet, der Bericht zeigt nur.
2. **M** bereitet Daten *vor dem Laden* auf; **DAX** wertet sie *nach dem Laden* zur
   Anzeigezeit aus.
3. **Start → Daten transformieren**.
4. z. B. Semikolon/Komma-Format, ISO-Datumszeilen, leere Rabatte, uneinheitliche
   Kategorie-Schreibweise, Dublette, fehlende ProduktNr, Pivot-Plan (drei genügen).

</details>
