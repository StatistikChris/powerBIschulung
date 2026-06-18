# Kapitel 2 – Daten transformieren (Power Query)

> Das Herzstück der Schulung. Hier verwandeln wir die rohen Velora-Dateien in
> saubere, modellierfertige Tabellen – und lernen für jedes typische Problem die
> **elegante** Lösung statt der mühsamen.

---

## 2.1 Der Power Query Editor – Orientierung

Das Editor-Fenster hat vier Bereiche:

1. **Abfragen** (links) – jede eingelesene/abgeleitete Tabelle ist eine Abfrage.
2. **Datenvorschau** (Mitte) – die ersten ~1000 Zeilen.
3. **Abfrageeinstellungen → Angewendete Schritte** (rechts) – **die Schrittliste**.
4. **Bearbeitungsleiste** – zeigt den M-Code des markierten Schritts.

### Das Prinzip „Angewendete Schritte"

Jeder Klick erzeugt einen **Schritt**. Power Query **zeichnet auf** wie ein Makro,
das man jederzeit lesen, umbenennen, einfügen und löschen kann. Beim Aktualisieren
laufen alle Schritte **in Reihenfolge** erneut – auf den *neuen* Daten.

> 💡 **Merksatz:** *Power Query ist ein Rezept, kein einmaliger Eingriff. Sie
> bereinigen die Daten **einmal** – und nächsten Monat läuft dasselbe Rezept von
> allein über die neuen Zahlen.*

> 💡 **Merksatz:** *Benennen Sie wichtige Schritte um (Rechtsklick → Umbenennen).
> „Geänderter Typ" dreimal sagt nichts; „Datum als Datum gesetzt" schon.*

---

## 2.2 Datentypen – früh und bewusst setzen

Power BI rät beim Import den Datentyp (das `ABC123`-Symbol im Spaltenkopf). Diese
Automatik ist **gut genug für sauberes, gefährlich für schmutziges**.

**Reihenfolge-Regel:** Datentyp setzen, **nachdem** der Text bereinigt ist, nicht
davor. Sonst scheitert die Typumwandlung an einem Leerzeichen oder am falschen
Format und erzeugt `Error`.

> 💡 **Merksatz:** *Erst putzen, dann typisieren. Ein Datentyp ist ein Versprechen –
> brechen Sie es nicht, indem Sie es zu früh geben.*

---

## 2.3 🛠️ Gemeinsam am Rechner (Velora): Bestellungen bereinigen

Wir arbeiten an der kombinierten Bestellungen-Abfrage aus Kapitel 1.

### Schritt 1 – Aufräumen
- Überflüssige Spalten aus dem Ordner-Import entfernen (`Content`, `Extension`,
  `Date accessed`, …). **Spalten auswählen → Andere Spalten entfernen**, damit nur
  Nutzdaten + `Source.Name` bleiben.

> 💡 **Merksatz:** *„Andere Spalten entfernen" ist robuster als „Spalten entfernen":
> kommt morgen eine neue Müllspalte dazu, fliegt sie automatisch mit raus.*

### Schritt 2 – Region aus dem Dateinamen
- Spalte `Source.Name` enthält `Bestellungen_Nord.csv`.
- **Spalte teilen → Nach Trennzeichen → Unterstrich**, dann den `.csv`-Teil per
  **Spalte teilen → Nach Trennzeichen → Punkt** entfernen. Ergebnis: Spalte mit
  `Nord/Sued/Ost/West`.
- Per **Werte ersetzen** `Sued → Süd` schön machen, Spalte in **`Region`** umbenennen.

### Schritt 3 – Das Datums-Problem (gemischte Formate!)
Erinnerung: Die meisten Zeilen sind `28.06.2023`, einige aber `2023-05-17` (ISO).
Ein simples „Typ = Datum mit Gebietsschema Deutsch" macht die ISO-Zeilen zu
**Fehlern** – und umgekehrt.

**Elegante Lösung – robustes Parsen mit Fallback (M):**
Neue **benutzerdefinierte Spalte** `Datum_rein`:

```m
try Date.FromText([Datum], [Format="dd.MM.yyyy", Culture="de-DE"])
otherwise Date.FromText([Datum])
```

- Erst wird das deutsche Format versucht; klappt das nicht (ISO-Zeile), greift
  `otherwise` und lässt Power Query das Standardformat erkennen.
- Alte Textspalte `Datum` entfernen, `Datum_rein` → `Datum`, Typ **Datum**.

> 💡 **Merksatz:** *`try … otherwise` ist Ihr Sicherheitsnetz: „Versuch's so – und
> wenn das schiefgeht, mach's anders" – statt dass eine einzige krumme Zeile die
> ganze Spalte rot färbt.*

### Schritt 4 – Zahlen mit Gebietsschema
- `Einzelpreis` (`2.296,72`): **Typ ändern → Mit Gebietsschema → Dezimalzahl,
  Deutsch (Deutschland)**.
- `Menge`: **Ganze Zahl**.

### Schritt 5 – Rabatt: leere Werte behandeln
`Rabatt` ist teils leer (`null`), teils `0,05`. Ein leerer Rabatt heißt fachlich
**0 %**.
- **Werte ersetzen:** leer → `0` **oder** sauberer: Spalte markieren →
  **Transformieren → Ersetzen → Null durch 0**. Dann Typ **Dezimalzahl (de-DE)**.

> 💡 **Merksatz:** *`null` ist nicht 0! Erst wenn Sie fachlich entscheiden „leerer
> Rabatt = 0 %", dürfen Sie ersetzen. Sonst rechnen Sie Lücken schön.*

### Schritt 6 – Die Dublette
`Bestellungen_Nord.csv` enthält `B-50001` zweimal.
- Spalte `BestellNr` markieren → **Start → Zeilen entfernen → Duplikate entfernen**.
- **Vorsicht:** „Duplikate entfernen" arbeitet auf den *markierten* Spalten. Auf
  `BestellNr` ist die Bestellnummer der eindeutige Schlüssel – richtig. Auf *allen*
  Spalten würde man auch fachlich legitime Wiederholungen treffen.

> 💡 **Merksatz:** *Duplikate immer über den **Schlüssel** entfernen, nie „über
> alle Spalten" aus Bequemlichkeit.*

### Schritt 7 – Fehlende ProduktNr
Eine Zeile hat keine `ProduktNr`. Das ist eine **fachliche Entscheidung**, kein
Klickreflex:
- **Behalten** (mit `null`, fällt im Bericht als „unbekannt" auf) – meist besser,
  weil der *Umsatz* trotzdem zählt, oder
- **entfernen** (Filter → leere entfernen), wenn die Zeile ohne Produkt wertlos ist.
- Für die Schulung: wir **behalten** und ersetzen `null` später im Modell durch
  „Unbekannt", damit der Umsatz vollständig bleibt.

> 💡 **Merksatz:** *Eine fehlende Verknüpfung löscht man nicht reflexhaft – sonst
> verschwindet echter Umsatz aus der Auswertung. Sichtbar machen schlägt wegwerfen.*

### Schritt 8 – Kennzahlen vorbereiten (Brutto-Umsatz)
Neue **benutzerdefinierte Spalte** `Umsatz`:

```m
[Menge] * [Einzelpreis] * (1 - [Rabatt])
```

Typ **Dezimalzahl**. *(Ob man so etwas in Power Query oder besser als DAX-Measure
macht, klären wir in Kapitel 3 – hier dient es dem Verständnis.)*

---

## 2.4 Stammdaten putzen: das Kategorie-Chaos

Öffnen Sie die Abfrage **Produkte**. Die Spalte `Kategorie` enthält
`Zubehör`, `zubehör ` (mit Leerzeichen), `ZUBEHÖR`, `fahrrad`. Im Bericht ergäbe
das **vier verschiedene „Kategorien"** statt zwei – ein Klassiker.

**Elegante Lösung in zwei Schritten:**
1. **Transformieren → Format → Kürzen** (Trim, entfernt Leerzeichen) **und →
   Bereinigen** (Clean, entfernt unsichtbare Steuerzeichen).
2. **Transformieren → Format → Großschreibung in jedem Wort** (Text.Proper) →
   macht `ZUBEHÖR`, `zubehör` alle zu `Zubehör`.

> 💡 **Merksatz:** *Trim + Clean + einheitliche Schreibweise – das „Dreifach-Bad"
> für jede Textspalte, nach der gruppiert oder verknüpft wird.*

> 🚀 **Profi-Ausblick:** Im echten Leben ist es schlimmer: `Zubehoer`, `Zub.`,
> `Accessories`. Da hilft kein Trim mehr, sondern eine **Mapping-Tabelle**
> (eine kleine Excel-Liste „Rohwert → Standardwert"), die man per **Merge**
> anjoint. So bleibt die Übersetzung *gepflegt und nachvollziehbar* statt in
> 20 verschachtelten „Werte ersetzen"-Schritten zu versauern.

Auch die **Bürotech-Warengruppe** hat dasselbe Problem (`technik`, `SCHREIBGERÄTE`,
`papier `) – gleiche Lösung.

---

## 2.5 Spalten umformen – das Werkzeug-Sortiment

Kurzüberblick, was Sie immer wieder brauchen:

| Aufgabe | Werkzeug |
|---|---|
| Eine Spalte in mehrere | **Spalte teilen** (Trennzeichen / Position / Groß-Klein) |
| Mehrere in eine | **Spalten zusammenführen** (Merge Columns) |
| Wenn-Dann ohne Code | **Bedingte Spalte** |
| Rechnen / M-Logik | **Benutzerdefinierte Spalte** |
| „Mach es wie hier" | **Spalte aus Beispielen** |
| Text säubern | Format → **Kürzen, Bereinigen, Groß/Klein** |
| Teile extrahieren | **Extrahieren** (Länge, Zeichen vor/nach Trennzeichen) |

> 💡 **Merksatz:** *„Spalte aus Beispielen" ist das unterschätzteste Werkzeug:
> Sie tippen 2–3 Wunschergebnisse, Power Query errät die Regel und schreibt das M
> für Sie.*

---

## 2.6 Tabellen umstrukturieren: Pivot & **Unpivot**

Jetzt der wichtigste Strukturtrick. Öffnen Sie die Abfrage **Umsatzplan_2023**.

Sie sieht so aus (Auszug, *breites* Pivot-Layout):

```
Kategorie ; Jan    ; Feb    ; Mrz    ; … ; Dez
Fahrrad   ; 100.000; 91.700 ; 83.800 ; … ; 87.600
E-Bike    ; 140.000; 144.100; 122.400; … ; 126.000
Zubehör   ; 20.700 ; 21.000 ; 19.500 ; … ; 19.200
```

Für Menschen lesbar – für ein Datenmodell **unbrauchbar**: 12 Monatsspalten kann
man nicht filtern, summieren oder mit dem Datum verknüpfen.

### 🛠️ Gemeinsam (Velora): den Plan entpivotieren

1. **Kopfzeilen wegräumen:** Die Datei hat oben eine Titelzeile und eine Leerzeile.
   **Start → Zeilen entfernen → Obere Zeilen entfernen → 2**. Dann
   **Erste Zeile als Überschrift verwenden**.
2. **Summenzeile weg:** Spalte `Kategorie` → Filter → Haken bei `Summe` entfernen.
3. **Entpivotieren:** Spalte `Kategorie` markieren → Rechtsklick →
   **Andere Spalten entpivotieren** (*Unpivot Other Columns*). Aus 12 Monatsspalten
   werden zwei: **Attribut** (Monatsname) und **Wert** (Planumsatz).
4. Umbenennen: `Attribut → Monat`, `Wert → Planumsatz`.
5. `Planumsatz` als **Ganze Zahl/Dezimal (de-DE)** typisieren.

Ergebnis (*langes*, modellfreundliches Format):

```
Kategorie ; Monat ; Planumsatz
Fahrrad   ; Jan   ; 100000
Fahrrad   ; Feb   ; 91700
…
Zubehör   ; Dez   ; 19200
```

> 💡 **Merksatz:** *„Andere Spalten entpivotieren" ist der wichtigste Klick der
> ganzen Schulung. Breit ist für Augen, lang ist für Maschinen.*

> 💡 **Merksatz:** *Wählen Sie **„Andere** Spalten entpivotieren" (nicht die Monate
> direkt). Kommt nächstes Jahr eine Spalte dazu, wird sie automatisch mitentpivotiert.*

> 🚀 **Profi-Ausblick:** Das Gegenstück **Pivotieren** braucht man seltener, aber
> z. B. um aus einer Status-Historie eine Übersicht zu bauen. Und: Manche
> Excel-Berichte sind *doppelt* verschachtelt (Monate **und** Szenarien als
> Spalten). Dann entpivotiert man, **teilt** die Attributspalte und pivotiert eine
> Ebene wieder zurück. Klingt wild – ist nach dieser Schulung Routine.

> ⚠️ **Hinweis zum Monat:** Nach dem Unpivot ist `Monat` ein **Text** („Jan"). Für
> die Verknüpfung mit der Kalendertabelle brauchen wir später eine **Monatszahl**.
> Lösung: bedingte Spalte oder kleine Mapping-Logik `Jan→1, Feb→2 …` (Kapitel 3).

---

## 2.7 Abfragen kombinieren: Anfügen vs. Zusammenführen

Zwei grundverschiedene Operationen, die oft verwechselt werden:

| | **Anfügen** (Append) | **Zusammenführen** (Merge) |
|---|---|---|
| Richtung | Tabellen **untereinander** | Tabellen **nebeneinander** |
| Voraussetzung | **gleiche Spalten** | **gemeinsamer Schlüssel** |
| Bild | „Stapeln" | „Andocken / Join" |
| Velora-Beispiel | die 4 Region-Dateien | Bestellungen + Produkte |

Das **Anfügen** haben wir in Kapitel 1 schon erledigt (Ordnerimport stapelt
automatisch). Jetzt das **Zusammenführen**.

### 🛠️ Gemeinsam (Velora): Brauchen wir Merge in Power Query?

**Wichtige Designentscheidung:** Wir könnten jetzt `Produkte` und `Kunden` per Merge
in die Bestellungen hineinziehen (eine große flache Tabelle). **Das tun wir bewusst
NICHT.** Stattdessen lassen wir Bestellungen, Produkte und Kunden als **getrennte
Tabellen** und verbinden sie im **Datenmodell** über Beziehungen (Kapitel 3) – das
ist das Sternschema.

> 💡 **Merksatz:** *Im Controlling-Standard gilt: **Merge nur, wenn nötig** – sonst
> Beziehung im Modell. Eine riesige flache Tabelle ist bequem, aber langsam und
> schwer zu pflegen.*

**Wann Merge in Power Query trotzdem richtig ist:**
- Sie wollen **ein einzelnes Attribut** anreichern (z. B. den `Einkaufspreis` aus
  Produkte in die Bestellungen holen, um den Deckungsbeitrag schon hier zu rechnen).
- Eine **Mapping-/Übersetzungstabelle** anjoinen (siehe 2.4 Profi-Ausblick).

### 🛠️ Mini-Demo Merge: Einkaufspreis anreichern
1. Bestellungen-Abfrage → **Start → Abfragen zusammenführen**.
2. Zweite Tabelle **Produkte**, Schlüsselspalte in beiden: **ProduktNr**.
3. **Join-Art:** *Linker äußerer Join* (alle Bestellungen behalten, auch die mit
   fehlender ProduktNr).
4. Die neue Tabellen-Spalte **erweitern** (Doppelpfeil) → nur `Einkaufspreis` wählen.

**Join-Arten, die man kennen muss:**

| Join | Behält | Typischer Einsatz |
|---|---|---|
| **Linker äußerer** | alle links + Treffer rechts | Standard-Anreicherung |
| **Innerer** | nur Zeilen mit Treffer in beiden | bewusst nur Übereinstimmungen |
| **Linker Anti** | nur links **ohne** Treffer | **Fehlersuche!** (s. u.) |

> 💡 **Merksatz:** *Der **Linke Anti-Join** ist das Detektiv-Werkzeug: „Zeig mir alle
> Bestellungen, deren ProduktNr in den Stammdaten **fehlt**." So findet man genau
> die kaputten Schlüssel.*

> 🚀 **Profi-Ausblick:** Häufigste reale Merge-Falle: **Schlüssel passen scheinbar,
> aber nicht wirklich** – führende Nullen (`00123` vs `123`), Leerzeichen, oder ein
> Schlüssel ist Text, der andere Zahl. Ergebnis: der Join findet **nichts** oder
> dupliziert Zeilen. **Vor jedem Merge:** beide Schlüssel **trimmen** und auf
> **gleichen Datentyp** bringen. Und: Ist der Schlüssel rechts wirklich **eindeutig**?
> Ist er es nicht, **vervielfacht** der Join Ihre Faktenzeilen – und der Umsatz
> explodiert.

---

## 2.8 Abfragen organisieren & wartbar halten

Bei drei Dateien egal, bei 30 überlebenswichtig:

- **Gruppen anlegen** (Rechtsklick im Abfragenbereich → Gruppe): z. B. `01 Quellen`,
  `02 Aufbereitet`, `03 Hilfstabellen`.
- **Referenzieren statt duplizieren:** Eine Roh-Abfrage einmal einlesen, dann per
  **Verweis** mehrere aufbereitete Varianten ableiten. *Duplizieren* kopiert dagegen
  alle Schritte – Änderungen muss man dann doppelt pflegen.
- **Laden deaktivieren:** Hilfs-/Staging-Abfragen, die nicht ins Modell sollen:
  Rechtsklick → **Laden aktivieren** abwählen. Sie bleiben als Zwischenstufe nutzbar,
  ohne das Modell aufzublähen.
- **Parameter** statt fest verdrahteter Pfade: einen Parameter `Datenpfad` anlegen
  und in der Quelle verwenden – dann läuft dieselbe Datei beim Kollegen ohne
  Editieren.

> 💡 **Merksatz:** *Verweis = ein Original, viele Sichten. Duplikat = viele Originale,
> viel Pflege. Im Zweifel verweisen.*

> 🚀 **Profi-Ausblick:** In Teams wandert solche Aufbereitung in **Power BI
> Dataflows** (Power Query in der Cloud): einmal zentral bereinigt, von vielen
> Berichten genutzt. Der Denkstoff bleibt identisch zu dem, was wir hier lokal tun.

---

## 2.9 Performance: **Query Folding** verstehen

**Query Folding** = Power Query gibt Ihre Schritte (Filter, Spaltenwahl, Gruppierung)
an die **Quelle** zurück, sodass z. B. die *Datenbank* die Arbeit macht und nur das
Ergebnis schickt. Das ist um Größenordnungen schneller.

- Erkennbar per **Rechtsklick auf einen Schritt → „Native Query anzeigen"**: ist es
  klickbar, *foldet* der Schritt.
- **Folding bricht ab**, sobald ein Schritt kommt, den die Quelle nicht kann (viele
  benutzerdefinierte M-Funktionen, manche Index-/Spezialschritte). Ab da läuft alles
  lokal.

**Praxisregel:** **Faltbare Schritte (Filtern, Spalten entfernen, Typänderung) nach
vorne, „faltbrechende" Schritte nach hinten.**

> 💡 **Merksatz:** *Erst wegwerfen, was Sie nicht brauchen – früh filtern und
> Spalten löschen. Jede Zeile/Spalte, die gar nicht erst geladen wird, kostet auch
> nichts.*

> 🚀 **Profi-Ausblick:** Bei **CSV/Excel gibt es kein Folding** (eine Datei kann nicht
> „rechnen"). Relevant wird es bei **SQL/DWH-Quellen** – und dort entscheidet es über
> Sekunden vs. Minuten. Ein häufiger realer Fehler: gleich als erster Schritt eine
> dicke benutzerdefinierte Spalte – damit ist das Folding *sofort* tot und die
> Datenbank schickt **alle** Rohzeilen.

---

## 2.10 Fehlerbehandlung & Robustheit

- **Fehler sichtbar machen:** Spalte → **Fehler beibehalten** zeigt nur die kaputten
  Zeilen (zum Untersuchen). **Fehler entfernen** wirft sie weg – erst *nachdem* man
  verstanden hat, warum sie auftraten.
- **`try … otherwise`** (s. 2.3) fängt erwartbare Fehler kontrolliert ab.
- **Spaltennamen nicht hart codieren, wo es geht:** „Andere Spalten entfernen/
  entpivotieren" überleben einen umbenannten Spaltennachbarn besser als das
  namentliche Ansprechen jeder einzelnen.

> 💡 **Merksatz:** *Ein Fehler ist eine Information, kein Ärgernis. Erst verstehen,
> warum die Zeile bricht – dann entscheiden: reparieren, abfangen oder verwerfen.*

---

## ✏️ Übungen (Bürotech) zu Kapitel 2

Wenden Sie alles auf Bürotech an. **Konkrete Aufgaben:**

1. **Aufträge bereinigen:** überflüssige Ordnerspalten entfernen; das **Datum**
   robust parsen (Achtung: hier gibt es eine Zeile im Format `15/03/2023`!); `Menge`,
   `Listenpreis` (de-DE) und `Rabatt` (leer → 0) typisieren.
2. **Warengruppe vereinheitlichen** (`technik`, `SCHREIBGERÄTE`, `papier ` → sauber).
3. **Fehlende ArtikelNr:** Finden Sie die betroffene Zeile mit einem **Linken
   Anti-Join** gegen `Artikel`. Entscheiden Sie begründet: behalten oder entfernen?
4. **Plan entpivotieren:** Machen Sie aus `Umsatzplan_2023` (Warengruppe × Monate)
   eine lange Tabelle `Warengruppe ; Monat ; Planumsatz`. Denken Sie an die Titel-
   und Summenzeile.
5. **Umsatz-Spalte** `Menge * Listenpreis * (1 - Rabatt)` ergänzen.
6. **Denksport:** Bürotechs Datum hatte das Format `dd/MM/yyyy` in einer Zeile.
   Passen Sie Ihr `try … otherwise` so an, dass **alle drei** Formate (`dd.MM.yyyy`,
   `yyyy-MM-dd`, `dd/MM/yyyy`) durchkommen.

<details>
<summary>Lösungsskizze Aufgabe 6 (verschachteltes try/otherwise)</summary>

```m
try Date.FromText([Datum], [Format="dd.MM.yyyy", Culture="de-DE"])
otherwise try Date.FromText([Datum], [Format="dd/MM/yyyy", Culture="de-DE"])
otherwise Date.FromText([Datum])   // fängt das ISO-Format yyyy-MM-dd
```

> 💡 **Merksatz:** *Man kann `try … otherwise` schachteln wie eine Treppe: „so – sonst
> so – sonst notfalls so". Jede Stufe fängt ein weiteres krummes Format.*

</details>

---

## 🔁 Wiederholung Kapitel 2

- **Angewendete Schritte = wiederholbares Rezept.** Schritte sinnvoll benennen.
- **Erst putzen, dann typisieren**, Datentyp **mit Gebietsschema** setzen.
- **`try … otherwise`** rettet gemischte Formate.
- **Trim + Clean + Schreibweise** vereinheitlicht Textspalten vor dem Gruppieren.
- **Unpivot** („Andere Spalten entpivotieren") macht breite Pivots modellfähig.
- **Anfügen = untereinander, Zusammenführen = nebeneinander.** Merge nur, wenn nötig.
- **Anti-Join** findet kaputte Schlüssel; vor jedem Merge Schlüssel trimmen & Typ angleichen.
- **Früh filtern/Spalten löschen** und **Folding** schonen die Performance.

## ❓ Verständnisfragen zu Kapitel 2

1. Warum sollte man Textspalten **vor** dem Setzen des Datentyps bereinigen?
2. Sie haben eine Plantabelle mit den Spalten `Jan … Dez`. Welcher **eine** Befehl
   macht sie modellfähig?
3. Wann **Anfügen**, wann **Zusammenführen**?
4. Eine Bestellung hat eine ProduktNr, die es in den Stammdaten nicht gibt. Mit
   welchem Join finden Sie sie gezielt?
5. Was bedeutet es, wenn „Native Query anzeigen" *nicht* anklickbar ist?
6. Warum ist `null` im Rabatt **nicht** dasselbe wie `0`?

<details>
<summary>Lösungen</summary>

1. Weil ein Leerzeichen oder falsches Format die Typumwandlung in einen **Error**
   kippt; bereinigter Text lässt sich verlässlich typisieren.
2. **Andere Spalten entpivotieren** (Unpivot) – `Kategorie` markiert lassen.
3. Anfügen = gleiche Struktur **untereinander** stapeln (die Region-/Quartalsdateien);
   Zusammenführen = über einen **Schlüssel** Spalten **andocken** (Produkte anreichern).
4. **Linker Anti-Join** (Bestellungen links, Produkte rechts).
5. Ab diesem Schritt **foldet** Power Query nicht mehr – die Arbeit läuft lokal statt
   in der Quelle.
6. `null` heißt „unbekannt/leer"; `0` ist ein konkreter Wert (0 % Rabatt). Erst die
   **fachliche** Entscheidung „leer = 0 %" rechtfertigt das Ersetzen.

</details>
