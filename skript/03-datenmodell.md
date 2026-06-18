# Kapitel 3 – Das Datenmodell erstellen

> Aus sauberen Tabellen wird jetzt ein **belastbares Modell**: Sternschema,
> Beziehungen, Kalendertabelle und erste Kennzahlen. DAX kommt – wie versprochen –
> **nur kurz**, gerade so viel, dass Plan-Ist rechenbar wird.

---

## 3.1 Warum überhaupt modellieren?

Verlockung: alles per Merge in **eine große Tabelle** stopfen. Drei Gründe dagegen:

1. **Größe/Tempo:** Stammdaten würden millionenfach wiederholt – das Modell bläht auf.
2. **Pflege:** Ändert sich eine Kundenadresse, müsste man sie in jeder Faktzeile ändern.
3. **Auswertung:** Filtert man auf „Kunde", sollen *alle* Fakten reagieren – das
   leistet eine **Beziehung**, nicht eine Wiederholung.

> 💡 **Merksatz:** *Eine flache Riesentabelle ist wie ein Schrank ohne Fächer:
> reinwerfen geht schnell, wiederfinden nie. Das Modell sind die Fächer.*

---

## 3.2 Das Sternschema (Star Schema) – das Zielbild

```
                ┌──────────────┐
                │  Dim Produkt │
                └──────┬───────┘
                       │
   ┌────────────┐  ┌───┴────────────┐  ┌────────────┐
   │ Dim Kunde  │──┤  Fakt Bestellung├──│ Dim Datum  │
   └────────────┘  └───┬─────────────┘  └────────────┘
                       │
                ┌──────┴───────┐
                │  (Dim Region)│
                └──────────────┘
```

- **Faktentabelle** (Mitte): die **Ereignisse/Messwerte** – viele Zeilen, schmal.
  Bei Velora: `Bestellungen` (Menge, Preis, Umsatz). Enthält v. a. **Schlüssel +
  Zahlen**.
- **Dimensionstabellen** (außen): die **beschreibenden Attribute** zum Filtern und
  Gruppieren – wenige Zeilen, breit. Bei Velora: `Produkte`, `Kunden`, `Datum`.

**Abgrenzung Snowflake:** Würde man z. B. die Kategorie in eine *eigene* Tabelle
auslagern (Produkt → Kategorie → Kategoriegruppe), entsteht ein **Schneeflocken**-
Schema. Im Controlling fast immer **unnötig**: lieber die Kategorie als Spalte in
`Produkte` lassen.

> 💡 **Merksatz:** *Fakten sind Zahlen, Dimensionen sind Worte. Wonach Sie filtern
> wollen (Kunde, Produkt, Monat), gehört in eine Dimension.*

> 💡 **Merksatz:** *Im Zweifel **Stern statt Schneeflocke**. Jede zusätzliche Tabelle
> in der Kette ist ein Pflegeaufwand, der sich selten lohnt.*

### Granularität

Auf welcher **Ebene** liegt eine Faktzeile? Bei Velora: **eine Zeile = eine
Bestellposition** (ein Produkt in einer Bestellung). Das ist die feinste sinnvolle
Ebene – gröber (z. B. „Umsatz pro Monat") könnte man immer noch aggregieren, feiner
nicht.

> 💡 **Merksatz:** *Lieber zu fein als zu grob speichern. Verdichten kann man immer,
> Details zurückholen nie.*

---

## 3.3 🛠️ Gemeinsam (Velora): Beziehungen anlegen

In **Power Query → Schließen & übernehmen** laden wir die Tabellen `Bestellungen`,
`Produkte`, `Kunden` ins Modell. Wechsel in die **Modellansicht**.

1. Power BI erkennt oft Beziehungen automatisch – **prüfen, nicht vertrauen**.
2. Beziehung **Bestellungen[ProduktNr] → Produkte[ProduktNr]** per Drag&Drop ziehen.
3. Beziehung **Bestellungen[KundenNr] → Kunden[KundenNr]** anlegen.

Für jede Beziehung gilt es zwei Dinge zu verstehen:

### Kardinalität
- **1:n (Viele-zu-Eins)** – der **Normalfall**: *ein* Produkt steht in *vielen*
  Bestellungen. Die „1"-Seite ist die **Dimension**, die „n"-Seite die **Faktentabelle**.
- **1:1** – selten (z. B. zwei Stammdatentabellen zum selben Objekt).
- **n:m** – Sonderfall mit Tücken (s. 3.7).

### Filterrichtung
- **Einfach (1-Richtung)** – der **Standard und das Ziel**: die Dimension filtert die
  Fakten, nicht umgekehrt. Filter auf `Kunden[Land]=AT` → nur österreichische
  Bestellungen.
- **Beidseitig (bidirektional)** – nur wenn nötig; erzeugt sonst **mehrdeutige Pfade**
  und schwer auffindbare Fehler.

> 💡 **Merksatz:** *Der Filter fließt vom **Einen** zu den **Vielen** – von der
> Dimension in die Fakten. Pfeil zeigt von der Dimension weg.*

> 💡 **Merksatz:** *Bidirektional ist kein Komfort-Schalter, sondern ein Risiko.
> Einschalten nur mit konkretem Grund – nie „vorsichtshalber".*

---

## 3.4 Die Kalender-/Datumstabelle – Pflicht, nicht Kür

**Warum nicht einfach das Bestelldatum nehmen?** Weil dann Monate ohne Bestellung
fehlen, „Vorjahr" nicht funktioniert und jede Faktentabelle ihren eigenen Datums-
bezug hätte. Die Lösung ist **eine zentrale Datumstabelle**, an die *alle* Fakten
andocken.

### 🛠️ Gemeinsam (Velora): Datumstabelle bauen

**Variante A – in Power Query (M):** Neue leere Abfilage:

```m
let
    Start = #date(2023,1,1),
    Ende  = #date(2023,12,31),
    Tage  = Duration.Days(Ende - Start) + 1,
    Liste = List.Dates(Start, Tage, #duration(1,0,0,0)),
    Tab   = Table.FromList(Liste, Splitter.SplitByNothing(), {"Datum"})
in
    Tab
```

Dann Spalten ergänzen (über **Spalte hinzufügen → Datum**): `Jahr`, `Quartal`,
`Monatsnummer`, `Monatsname`, `KW`, `Wochentag`.

**Variante B – in DAX:** Neue Tabelle:
```dax
Datum = CALENDARAUTO()
```
(legt automatisch den passenden Datumsbereich an).

### Zwei Dinge, die man dabei **nie** vergisst

1. **Als Datumstabelle markieren:** Tabelle auswählen →
   **Tabellentools → Als Datumstabelle markieren** → Spalte `Datum` wählen. Erst
   dann funktioniert **Time Intelligence** verlässlich.
2. **Monatsnamen richtig sortieren:** „Jan, Feb, …" wird sonst **alphabetisch**
   sortiert (Apr, Aug, Dez …). Lösung: Spalte `Monatsname` markieren →
   **Spaltentools → Nach Spalte sortieren → Monatsnummer**.

> 💡 **Merksatz:** *Ohne markierte Datumstabelle keine saubere Zeitrechnung. Und
> ohne „Nach Spalte sortieren" steht der April vor dem Januar.*

3. Beziehung **Bestellungen[Datum] → Datum[Datum]** anlegen (1:n, einfach gerichtet).

> 🚀 **Profi-Ausblick:** Echte Controlling-Kalender brauchen mehr: **Geschäftsjahr**
> (z. B. Start Juli), **Perioden**, **Feiertage/Arbeitstage**, **Vorjahres-Mapping**.
> Man pflegt die Datumstabelle dann oft zentral (eigener Dataflow oder eine
> gepflegte Excel-Datei), damit *alle* Berichte denselben Kalender nutzen. Und: Hat
> die Faktentabelle **zwei** Datumsspalten (Bestell- und Lieferdatum), braucht man
> **zwei Beziehungen** zur selben Datumstabelle – eine davon ist **inaktiv** (s. 3.7).

### Den Plan an den Kalender anbinden

Erinnerung: Der entpivotierte Plan hat `Monat` als **Text** („Jan"). Für die
Verknüpfung brauchen wir eine **Monatsnummer**. In Power Query eine bedingte/Mapping-
Spalte ergänzen (`Jan→1 … Dez→12`), dann steht einer Auswertung „Plan vs. Ist je
Monat" nichts im Weg. *(Der Plan liegt auf Monats-, die Bestellungen auf Tagesebene –
unterschiedliche Granularität, die im Bericht über den gemeinsamen Monat zusammenkommt.)*

> 💡 **Merksatz:** *Plan und Ist treffen sich auf der **gröbsten gemeinsamen Ebene** –
> hier dem Monat. Man rechnet Ist auf Monat hoch, nicht Plan auf Tage herunter.*

---

## 3.5 Modell aufräumen & benutzerfreundlich machen

Ein Modell wird *für Menschen* gebaut, die später Berichte ziehen:

- **Technische Spalten ausblenden:** Schlüssel wie `KundenNr`, `ProduktNr` braucht
  der Berichtsbauer nicht zu sehen → Rechtsklick → **Im Berichtsansicht ausblenden**.
- **Sprechende Namen:** `Source.Name` → `Region`, `Bestellungen` ggf. → `Verkäufe`.
- **Formatierung & Standardaggregation** pro Spalte (z. B. `Umsatz` als Währung €,
  `Rabatt` als Prozent).
- **Datenkategorien** setzen (`Ort`/`PLZ`/`Land` als **Geo**), damit Karten später
  funktionieren.
- **Hierarchien** anlegen: in `Datum` → `Jahr ▸ Quartal ▸ Monat`; in Geo →
  `Land ▸ Ort`.
- **Anzeigeordner** (Display Folders) zum Gruppieren vieler Kennzahlen.

> 💡 **Merksatz:** *Modellieren heißt auch aufräumen. Was der Berichtsbauer nicht
> sehen muss, blendet man aus – ein leerer Schreibtisch arbeitet schneller.*

---

## 3.6 Kennzahlen: berechnete Spalte vs. **Measure** (kurzer DAX-Teil)

> Hier nur das **Minimum**, das für ein Plan-Ist-Modell nötig ist. DAX in der Tiefe
> ist Stoff einer eigenen Schulung.

Zwei Arten, in DAX zu rechnen:

| | **Berechnete Spalte** | **Measure** |
|---|---|---|
| Wann berechnet | beim **Aktualisieren**, je Zeile | beim **Anzeigen**, je Filterkontext |
| Gespeichert? | ja (kostet Speicher) | nein (rechnet on the fly) |
| Gut für | zeilenfeste Eigenschaften (z. B. „Preisklasse") | **Aggregationen** (Umsatz, DB, Anzahl) |

> 💡 **Merksatz:** *Aggregierst du (Summe, Schnitt, Anzahl) → **Measure**. Beschreibst
> du eine einzelne Zeile → berechnete Spalte. Im Zweifel Measure.*

### Die zwei Auswertungskontexte (ganz kurz)
- **Zeilenkontext:** „aktuelle Zeile" – das, womit eine berechnete Spalte arbeitet.
- **Filterkontext:** die Filter aus Visual, Slicer, Zeilen-/Spaltenüberschrift – das,
  worauf ein Measure reagiert. Klickt man im Bericht auf „Österreich", rechnet das
  Measure automatisch nur mit AT-Zeilen.

> 💡 **Merksatz:** *Ein Measure rechnet immer „im aktuellen Filter". Dieselbe Formel
> liefert je Klick eine andere Zahl – das ist das Schöne daran, nicht das Verwirrende.*

### 🛠️ Gemeinsam (Velora): die Kern-Measures

Lege eine leere Tabelle `_Kennzahlen` an (Measures dort sammeln). Dann:

```dax
Umsatz = SUMX ( Bestellungen, Bestellungen[Menge] * Bestellungen[Einzelpreis] * (1 - Bestellungen[Rabatt]) )

Einkaufswert = SUMX ( Bestellungen, Bestellungen[Menge] * RELATED ( Produkte[Einkaufspreis] ) )

Deckungsbeitrag = [Umsatz] - [Einkaufswert]

DB-Marge % = DIVIDE ( [Deckungsbeitrag], [Umsatz] )
```

- `SUMX` läuft **zeilenweise** über die Bestellungen und summiert das Produkt – ein
  **Iterator**.
- `RELATED` holt den Einkaufspreis über die **Beziehung** aus `Produkte` – das ist
  der Lohn fürs Sternschema.
- `DIVIDE` teilt **gefahrlos** (kein Fehler bei Division durch 0).

**Plan-Ist:**
```dax
Planumsatz = SUM ( Umsatzplan[Planumsatz] )
Abweichung = [Umsatz] - [Planumsatz]
Zielerreichung % = DIVIDE ( [Umsatz], [Planumsatz] )
```

> 💡 **Merksatz:** *Schreibe **explizite** Measures (`Umsatz = …`) statt einfach eine
> Zahlenspalte ins Visual zu ziehen. Explizite Measures sind benannt, wiederverwendbar
> und an einer Stelle pflegbar.*

> 💡 **Merksatz:** *`DIVIDE` statt „/". Ein Schrägstrich knallt bei Null, `DIVIDE`
> liefert sauber leer.*

### Time Intelligence – ein Blick, mehr nicht
Mit markierter Datumstabelle wird Vorjahresvergleich zum Einzeiler:
```dax
Umsatz VJ = CALCULATE ( [Umsatz], SAMEPERIODLASTYEAR ( Datum[Datum] ) )
```
*(In unserem Ein-Jahres-Datensatz liefert das nichts – es zeigt nur das Prinzip.
Sobald 2024er Daten dazukommen, rechnet es von allein.)*

> 🚀 **Profi-Ausblick:** Reale DAX-Themen, die hier bewusst offen bleiben:
> `CALCULATE` mit mehreren Filtern, `USERELATIONSHIP` für inaktive Beziehungen,
> Measures, die sich gegenseitig aufrufen, und das Tücken-Thema **Filterkontext vs.
> Kontextübergang**. Das ist eine eigene Aufbau-Schulung wert.

---

## 3.7 Häufige Modellierungsprobleme & elegante Lösungen

| Problem | Symptom | Elegante Lösung |
|---|---|---|
| **Mehrere Faktentabellen** (Ist + Plan) | „Wie verbinde ich Plan und Ist?" | **Konforme Dimensionen**: beide an *dieselbe* `Datum`-/`Produkt`-Dimension hängen, nicht aneinander |
| **n:m-Beziehung** | Beziehung lässt sich nicht als 1:n anlegen | Eine **Brückentabelle** mit eindeutigen Schlüsseln dazwischen |
| **Rollenspielende Dimension** (Bestell- + Lieferdatum) | nur ein Datum filtert | zweite Beziehung **inaktiv** anlegen, im Measure `USERELATIONSHIP` nutzen |
| **Mehrdeutige Pfade** | „ambiguous"-Warnung, falsche Zahlen | bidirektionale Filter vermeiden, Modell als sauberen Stern halten |
| **Fehlende Schlüssel** (null ProduktNr) | Umsatz „ohne Produkt" verschwindet | in der Dimension eine **„Unbekannt"-Zeile** ergänzen, Fakt-`null` darauf mappen |
| **Modell zu groß/langsam** | Datei riesig, Aktualisierung träge | unnötige Spalten raus, **Kardinalität senken** (z. B. Zeitstempel auf Datum kürzen) |

> 💡 **Merksatz:** *Plan und Ist redet man nicht direkt miteinander – sie reden über
> **gemeinsame Dimensionen** (Datum, Produkt). Das ist die „konforme Dimension".*

> 🚀 **Profi-Ausblick (Performance):** Power BI komprimiert spaltenweise (VertiPaq).
> Die **Anzahl unterschiedlicher Werte** einer Spalte (Kardinalität) ist der größte
> Hebel: Eine `Zeitstempel`-Spalte mit Millisekunden ist ein Speicherfresser; auf
> reines Datum gekürzt schrumpft das Modell drastisch. **Schmal schlägt breit, wenige
> verschiedene Werte schlagen viele.**

---

## 3.8 Qualitätssicherung & Dokumentation

Bevor das Modell „fertig" heißt:

- **Plausibilität:** Stimmt die Umsatzsumme grob mit einer Excel-Gegenrechnung?
- **Datenqualität in Power Query nutzen:** Ansicht → **Spaltenqualität**,
  **Spaltenverteilung**, **Spaltenprofil** zeigen leere/fehlerhafte/eindeutige Werte
  auf einen Blick.
- **Beziehungen visuell prüfen** (Modellansicht): Geht von **jeder** Dimension *ein*
  Pfeil in die Fakten? Gibt es Inseln (unverbundene Tabellen)?
- **Namen & Formate** einheitlich; technische Spalten ausgeblendet.
- **Kurz dokumentieren** (z. B. Textfeld/README): Datenquellen, Annahmen
  („leerer Rabatt = 0 %", „fehlende ProduktNr = Unbekannt"), Stand.

> 💡 **Merksatz:** *Ein Modell ist erst fertig, wenn ein Kollege es ohne Sie versteht.
> Annahmen, die nur im Kopf stehen, sind nicht dokumentiert.*

---

## ✏️ Übungen (Bürotech) zu Kapitel 3

1. **Sternschema bauen:** Beziehungen `Auftraege[ArtikelNr]→Artikel[ArtikelNr]` und
   `Auftraege[KundenNr]→Kunden[KundenNr]` (1:n, einfach gerichtet) anlegen.
2. **Datumstabelle** (2023) erzeugen, **als Datumstabelle markieren**, `Monatsname`
   **nach Monatsnummer sortieren**, mit `Auftraege[Datum]` verbinden.
3. **Measures** anlegen: `Umsatz`, `Einkaufswert` (über `RELATED` aus `Artikel`),
   `Deckungsbeitrag`, `DB-Marge %`.
4. **Plan anbinden:** entpivotierten Plan über **Warengruppe + Monat** auswertbar
   machen; `Planumsatz`, `Abweichung`, `Zielerreichung %` ergänzen.
5. **Aufräumen:** Schlüsselspalten ausblenden, `Umsatz`/`DB` als Währung formatieren,
   Geo-Kategorien für `Ort`/`Land` setzen.
6. **Profi-Aufgabe:** Ergänzen Sie in `Artikel` eine **„Unbekannt"-Zeile** und mappen
   Sie die Auftragszeile mit fehlender ArtikelNr darauf – sodass deren Umsatz in der
   Auswertung **nicht verloren** geht.

---

## 🔁 Wiederholung Kapitel 3

- **Sternschema:** Fakten (Zahlen) in der Mitte, Dimensionen (Worte) außen.
- Beziehungen **1:n, einfach gerichtet**; bidirektional nur mit Grund.
- **Datumstabelle** ist Pflicht: erzeugen → **markieren** → Monat **nach Nummer
  sortieren** → mit Fakt verbinden.
- **Measures** für Aggregationen; `SUMX`, `RELATED`, `DIVIDE`, `CALCULATE` als
  Grundvokabular.
- Plan + Ist über **konforme Dimensionen** verbinden, nie direkt.
- **Aufräumen, prüfen, dokumentieren** gehört zum Modell dazu.

## ❓ Verständnisfragen zu Kapitel 3

1. In einer 1:n-Beziehung – welche Tabelle ist die „1", welche die „n"?
2. Sie haben „Vorjahr" gerechnet, es kommt aber nichts/Quatsch heraus. Welche **zwei**
   Modellvoraussetzungen prüfen Sie zuerst?
3. Warum sortieren Monatsnamen ohne Zutun falsch – und wie behebt man es?
4. Wann **Measure**, wann **berechnete Spalte**?
5. Wie verbindet man eine **Plan-** und eine **Ist-Tabelle** sauber?
6. Eine Faktzeile hat eine ungültige ProduktNr. Wie behält man ihren Umsatz in der
   Auswertung?

<details>
<summary>Lösungen</summary>

1. Die **Dimension** ist die „1" (jeder Schlüssel einmalig), die **Faktentabelle**
   die „n".
2. (a) Ist die **Datumstabelle als Datumstabelle markiert**? (b) Besteht eine
   **aktive Beziehung** zwischen Faktdatum und Datumstabelle?
3. Sie werden als **Text alphabetisch** sortiert (Apr < Dez < Jan …). Lösung:
   **„Nach Spalte sortieren" → Monatsnummer**.
4. Measure für **Aggregationen** (rechnet im Filterkontext, kein Speicher);
   berechnete Spalte für **zeilenfeste** Eigenschaften.
5. Über **konforme Dimensionen** (beide an dieselbe `Datum`-/`Produkt`-Dimension),
   nicht direkt miteinander.
6. In der Dimension eine **„Unbekannt"-Zeile** anlegen und die `null`-Schlüssel im
   Fakt darauf mappen – so bleibt der Umsatz vollständig.

</details>
