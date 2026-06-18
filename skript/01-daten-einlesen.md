# Kapitel 1 – Daten einlesen

> Ziel: Die Velora-Dateien sauber nach Power BI holen – und verstehen, **welche
> Weichen** man dabei stellt (Verbindungsmodus, Trennzeichen, Gebietsschema).

---

## 1.1 Datenquellen im Überblick

Über **Start → Daten abrufen** öffnet sich der Quellenkatalog. Für das Controlling
relevant:

- **Datei:** Excel-Arbeitsmappe, **Text/CSV**, JSON, XML, PDF, **Ordner**
- **Datenbank:** SQL Server, PostgreSQL, MySQL, Oracle, Access …
- **Online/Cloud:** SharePoint-Ordner, OneDrive, **Web/REST-API**, Dataverse
- **Power Platform:** Power BI-Datasets, **Dataflows**

> 💡 **Merksatz:** *Für eine einzelne Datei „Datei", für viele gleichartige Dateien
> immer „Ordner". Wer 12 Monatsdateien einzeln einliest, hat schon verloren.*

---

## 1.2 Die wichtigste Weiche: der Verbindungsmodus

| Modus | Was passiert | Wann nutzen |
|---|---|---|
| **Import** | Daten werden **ins Modell kopiert** (komprimiert, schnell) | **Standard** – fast immer im Controlling |
| **DirectQuery** | Jede Abfrage geht **live an die Quelle** | Riesige/aktuelle Datenbanken, Daten dürfen das Haus nicht verlassen |
| **Live Connection** | Verbindung zu fertigem Analysis-Services-/Power-BI-Modell | Zentrale Unternehmensmodelle |
| **Composite** | Mischung aus Import + DirectQuery | Fortgeschritten |

Für **beide Schulungs-Datensätze** nutzen wir **Import** – das ist im Controlling
der Normalfall und bietet den vollen Funktionsumfang (alle Transformationen, alle
DAX-Funktionen, Time Intelligence).

> 💡 **Merksatz:** *Im Zweifel „Import". DirectQuery löst ein Problem, das die
> meisten gar nicht haben – und handelt sich dafür viele neue ein.*

> 🚀 **Profi-Ausblick:** In echten Häusern liegt der Umsatz oft in einem **Data
> Warehouse** (SQL Server, Snowflake). Dann lohnt **DirectQuery** oder ein
> **Composite Model** (große Faktentabelle live, kleine Dimensionen importiert).
> Stichwort für später: **Incremental Refresh** – nur neue Monate nachladen statt
> jedes Mal alles. Für unsere CSV-Welt brauchen wir das nicht.

---

## 1.3 🛠️ Gemeinsam am Rechner (Velora): Die Bestellungen aus dem Ordner einlesen

Wir lesen die vier `Bestellungen_*.csv` **in einem Rutsch** ein.

1. **Start → Daten abrufen → Mehr… → Ordner** (engl. *Folder*).
2. Pfad zu `daten/velora/` wählen. Power BI zeigt **alle** Dateien des Ordners.
   *Problem:* hier liegen auch `Produkte.csv`, `Kunden.csv`, `Umsatzplan_2023.csv` –
   die wollen wir **nicht** mit anhängen.
3. Auf **Daten transformieren** klicken (nicht „Kombinieren"!), um erst zu filtern.
4. Im Power Query Editor die Spalte **`Name`** filtern:
   **Textfilter → beginnt mit → `Bestellungen`**. Jetzt bleiben nur die 4 Regiondateien.
5. **Vertrauen aufbauen, bevor man kombiniert:** Mit der Spalte `Name` haben wir
   gleich auch die **Region** griffbereit (z. B. `Bestellungen_Nord.csv`).
6. Auf das **Doppelpfeil-Symbol** der Spalte `Content` klicken → Power BI erzeugt
   automatisch eine **Beispieldatei** + eine **Transformationsfunktion** und hängt
   alle Dateien aneinander (*Append*).

> 💡 **Merksatz:** *Erst filtern, dann kombinieren. „Aus Ordner" nimmt sonst jede
> Datei mit – auch die, die nicht dazugehört.*

### Region aus dem Dateinamen gewinnen

Nach dem Kombinieren bringt Power BI eine Spalte `Source.Name` mit (z. B.
`Bestellungen_Nord.csv`). Daraus machen wir später (Kapitel 2) eine saubere Spalte
**Region** (`Nord`, `Süd`, `Ost`, `West`). **Merken:** Der Dateiname ist oft selbst
eine wertvolle Information!

> 🚀 **Profi-Ausblick:** Genau so liest man **Monatsexporte** ein: `Umsatz_2023-01.csv`,
> `…-02.csv` … Aus dem Dateinamen zieht man **Jahr und Monat**. Voraussetzung: die
> Quelle benennt konsistent. Ein häufiger realer Fehler ist genau das – jemand nennt
> eine Datei `Umsatz_Jan(final)(2).csv`, und der Import bricht.

---

## 1.4 Stolperfalle Gebietsschema (Locale) und Trennzeichen

Beim CSV-Import zeigt Power BI oben drei Felder: **Dateiursprung (Codierung)**,
**Trennzeichen**, **Datentyperkennung**.

- **Trennzeichen:** Unsere Dateien nutzen **Semikolon**. Erkennt Power BI das nicht,
  steht alles in *einer* Spalte → manuell „Semikolon" wählen.
- **Codierung:** Deutsche Umlaute (`München`, `Zürich`). Stimmt die Codierung nicht
  (z. B. `1252: Westeuropäisch` statt **`65001: UTF-8`**), wird aus `München` ein
  `MÃ¼nchen`. → richtige Codierung wählen.
- **Zahlen-/Datumsformat:** `2.296,72` ist bei *deutschem* Gebietsschema eine Zahl,
  bei *englischem* Unsinn. Das stellen wir gleich richtig:

> 💡 **Merksatz:** *Punkt oder Komma? Das entscheidet das **Gebietsschema**, nicht
> die Zahl. „2.296,72" ist deutsch zweitausend…, englisch zwei-Komma-drei.*

### Datentyp „mit Gebietsschema" setzen

Statt blind „Dezimalzahl" zu wählen, nutzt man bei kritischen Spalten:
**Rechtsklick auf Spalte → Typ ändern → Mit Gebietsschema… → „Deutsch (Deutschland)"**.
So werden `2.296,72` und das Datum `28.06.2023` korrekt interpretiert – auch wenn
die Power-BI-Oberfläche auf Englisch läuft. (Details und das ISO-Datums-Problem
lösen wir in Kapitel 2.)

> 🚀 **Profi-Ausblick:** In internationalen Konzernen kommt eine Datei aus den USA
> (`1,299.00`), die nächste aus DE (`1.299,00`). **Verlassen Sie sich nie auf die
> Automatik.** Setzen Sie Datentypen *explizit mit Gebietsschema* – sonst rechnet
> das Modell mit falschen Größenordnungen, und niemand merkt es, bis der Vorstand
> fragt, warum der Umsatz plötzlich das 1000-fache ist.

---

## 1.5 Datenschutzebenen & Zugangsdaten (kurz)

Beim ersten Zugriff fragt Power BI nach **Zugangsdaten** (bei Dateien: meist nichts,
bei Datenbanken: Login) und nach **Datenschutzebenen** (Privacy Levels: *Öffentlich
/ Organisation / Privat*). Letztere steuern, ob Daten aus verschiedenen Quellen
miteinander kombiniert werden dürfen.

> 💡 **Merksatz:** *Wenn eine Abfrage „aus Datenschutzgründen" nicht zusammenführt
> oder quälend langsam wird, sind oft die Privacy Levels schuld.*

---

## ✏️ Übung (Bürotech): Aufträge einlesen

Wenden Sie 1.3 + 1.4 selbständig auf Bürotech an:

1. Lesen Sie die vier `Auftraege_Q*.csv` über **„Aus Ordner"** ein.
2. **Filtern Sie zuerst** die Spalte `Name` auf `beginnt mit „Auftraege"`, damit
   `Artikel.csv`, `Kunden.csv` und `Umsatzplan_2023.csv` **nicht** mitkommen.
3. Kombinieren Sie die Dateien.
4. Stellen Sie Trennzeichen (**Semikolon**) und Codierung (**UTF-8**) sicher.
5. **Denksport:** Bei Velora steckte im Dateinamen die *Region*. Was steckt bei
   Bürotech im Dateinamen – und ist diese Info **redundant** zum Datum?

<details>
<summary>Hinweis zur letzten Frage</summary>

Im Dateinamen steckt das **Quartal** (`Q1`…`Q4`). Das ist **redundant**, weil sich
das Quartal jederzeit aus dem **Datum** ableiten lässt. Bei Bürotech brauchen wir
die Datei-Info also *nicht* zu behalten – anders als bei Velora, wo die Region
**nicht** im Datum steckt und daher unverzichtbar ist.

> 💡 **Merksatz:** *Behalte aus dem Dateinamen nur, was nicht ohnehin in den Daten
> steht. Region: behalten. Quartal: kann das Datum liefern.*

</details>

---

## 🔁 Wiederholung Kapitel 1

- **„Aus Ordner"** statt Einzeldateien; **erst filtern, dann kombinieren**.
- **Import** ist der Standard-Verbindungsmodus im Controlling.
- **Trennzeichen, Codierung, Gebietsschema** sind drei getrennte Stellschrauben –
  alle drei prüfen.
- Der **Dateiname** kann selbst Information tragen (Region, Monat).

## ❓ Verständnisfragen zu Kapitel 1

1. Warum klicken wir bei „Aus Ordner" zuerst auf **Daten transformieren** statt auf
   **Kombinieren**?
2. `1.299,00` – welcher Wert ist das bei deutschem, welcher bei englischem
   Gebietsschema?
3. Aus `München` wird beim Import `MÃ¼nchen`. Woran liegt's?
4. Nennen Sie einen Fall, in dem **DirectQuery** sinnvoller ist als **Import**.

<details>
<summary>Lösungen</summary>

1. Um **erst zu filtern** (nur `Bestellungen_*`) und Fremddateien auszuschließen,
   bevor automatisch alles aneinandergehängt wird.
2. Deutsch: **eintausendzweihundertneunundneunzig**. Englisch: **1,299** = ebenfalls
   tausend… *(Achtung Trick: `1.299,00` ist als englische Zahl ungültig – der Punkt
   wäre Dezimaltrenner, das Komma passt nicht. Genau deshalb braucht man das
   richtige Gebietsschema.)*
3. Falsche **Codierung** beim Import (z. B. Westeuropäisch statt **UTF-8**).
4. Sehr große oder hochaktuelle Datenbanken, oder wenn Daten aus Compliance-Gründen
   nicht ins Modell kopiert werden dürfen.

</details>
