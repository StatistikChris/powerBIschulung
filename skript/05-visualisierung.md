# Kapitel 5 – Visualisierung

> **Teil 2 beginnt hier.** Das Datenmodell steht (Sternschema, saubere Beziehungen,
> markierte Datumstabelle, Kern-Measures). Jetzt machen wir aus Zahlen **Bilder**,
> die eine Führungskraft in Sekunden versteht. Grundregel dieses Kapitels: **nicht
> „was ist möglich", sondern „was ist verständlich".**

---

## 5.1 Vom Modell zum Bild

In Teil 1 haben wir alles gebaut, was ein Visual braucht: **Dimensionen** (Kunde,
Produkt, Datum – die „Worte", nach denen man filtert) und **Measures** (`Umsatz`,
`Deckungsbeitrag`, `DB-Marge %`, `Abweichung` – die „Zahlen", die gerechnet werden).

Ein Visual ist im Kern immer dasselbe Rezept:

```
   Dimension(en)        +        Measure(s)        =        Visual
   (nominal/ordinal)             (metrisch)
   → Achse, Legende,             → Werte, Höhe,
     Zeilen, Spalten               Länge, Fläche
```

Bevor wir klicken, brauchen wir aber ein Werkzeug, um zu entscheiden, **welches**
Diagramm passt. Dieses Werkzeug ist das **Skalenniveau**.

> 💡 **Merksatz:** *Dimensionen kommen auf die Achse, Measures in die Werte. Wer das
> trennt, hat schon halb das richtige Diagramm.*

---

## 5.2 Skalenniveaus von Variablen

Nicht jede Zahl ist eine „Zahl", und nicht jeder Text ist gleich. Das **Skalenniveau**
sagt, was man mit einer Variablen sinnvoll tun darf – und damit, wie man sie zeigt.

| Skalenniveau | Bedeutung | Erlaubt | Velora-Beispiel |
|---|---|---|---|
| **Nominal** | Kategorien **ohne** Reihenfolge | nur unterscheiden/zählen | `Land`, `Kunde`, `Kategorie`, `Region` |
| **Ordinal** | Kategorien **mit** Reihenfolge, aber ohne festen Abstand | ordnen, Rang bilden | `Preisklasse` (klein < mittel < groß), `Monat` (Jan < Feb …), Zufriedenheit (1–5) |
| **Metrisch** | echte Zahlen mit gleichen Abständen | rechnen (Summe, Mittelwert) | `Menge`, `Einzelpreis`, `Umsatz`, `Rabatt` |

- **Nominal** – *nur Namen.* „Nord" ist nicht mehr oder weniger als „Süd". Man kann
  zählen und gruppieren, aber nicht „mitteln".
- **Ordinal** – *geordnet, aber ohne Maß.* Zwischen „mittel" und „groß" liegt kein
  definierter Abstand. Der `Monatsname` ist das Musterbeispiel: eine **Reihenfolge**
  gibt es (deshalb „Nach Spalte sortieren" aus Kapitel 3!), aber „Februar minus Januar"
  ergibt keinen Sinn.
- **Metrisch** – *echte Messwerte.* Nur hier darf man **summieren und mitteln** – also
  genau das, was ein Measure tut. Deshalb sind fast alle Measures metrisch.

> 🚀 **Profi-Ausblick:** Feinabstufungen gibt es (metrisch teilt sich in
> **Intervall**- und **Verhältnisskala**; Verhältnis hat einen echten Nullpunkt, z. B.
> Umsatz; Intervall nicht, z. B. Temperatur in °C – „doppelt so warm" ist unsinnig).
> Ebenso trennt man **diskret** (zählbar, z. B. Stückzahl) von **stetig** (messbar,
> z. B. Gewicht). Fürs Controlling reicht die Dreiteilung nominal / ordinal / metrisch
> in ~95 % der Fälle – die feineren Stufen werden erst in Statistik-lastigen Analysen
> relevant.

> 💡 **Merksatz:** *Das Skalenniveau bestimmt das Diagramm. Nominal/ordinal geben die
> Achse, metrisch gibt die Höhe. Wer nur nach „sieht schön aus" wählt, wählt falsch.*

---

## 5.3 Tabellen und Diagramme – uni-, bi- und multivariat

Die zweite Entscheidungsachse: **Wie viele Variablen** zeige ich gleichzeitig?

| Art | Variablen | Frage | Typische Visuals |
|---|---|---|---|
| **Univariat** | **eine** | „Wie hoch ist X?" / „Wie verteilt sich X?" | KPI-Karte, einzelner Balken, Histogramm |
| **Bivariat** | **zwei** | „Wie hängt X von Y ab?" | Säulen/Balken (Measure je Kategorie), Linie (Measure über Zeit), Streudiagramm |
| **Multivariat** | **drei und mehr** | „Wie wirken mehrere Einflüsse zusammen?" | gestapelte/gruppierte Säulen, Matrix, Farbe/Größe als Zusatzdimension, kleine Vielfache |

- **Univariat** ist der Einstieg: *ein* Measure ohne Aufteilung. `Umsatz gesamt` als
  große **KPI-Karte** – eine Zahl, sofort erfassbar.
- **Bivariat** ist der Alltag im Controlling: `Umsatz` **je** `Kategorie` (Säulen),
  `Umsatz` **über** `Datum` (Linie), `Umsatz` **gegen** `Deckungsbeitrag` (Streuung).
  Ein Measure (metrisch) trifft auf eine Dimension (nominal/ordinal).
- **Multivariat** verdichtet mehr Information ins selbe Bild: `Umsatz` je `Kategorie`
  **und** `Region` (gruppierte Säulen), oder eine **Matrix** (Kategorie in Zeilen,
  Monat in Spalten, Umsatz in den Zellen). Vorsicht: Jede weitere Variable kostet
  Lesbarkeit.

> 💡 **Merksatz:** *Eine Variable beantwortet „wie viel", zwei beantworten „wovon
> abhängig", drei fangen an zu erklären – und ab vier fängt es an zu verwirren.*

---

## 5.4 🛠️ Gemeinsam (Velora): das erste Dashboard, Schritt für Schritt

Wir bauen bewusst **vom Einfachen zum Reichen** – genau die Reihenfolge, die auch die
Best-Practice (5.5) empfiehlt.

**Schritt 1 – univariat, als Tabelle.** Visual **Tabelle** einfügen, `Kategorie` und
das Measure `[Umsatz]` hineinziehen. Warum zuerst eine Tabelle? Weil man die **Zahlen
lesen** und gegen eine Handrechnung prüfen kann, bevor ein Diagramm sie „schön" macht.

**Schritt 2 – bivariat, als Säulen.** Dieselben Felder in ein **gruppiertes
Säulendiagramm**: `Kategorie` auf die Achse, `[Umsatz]` in die Werte. Jetzt sieht man
auf einen Blick, welche Kategorie führt.

**Schritt 3 – die Zeit dazu.** Ein **Liniendiagramm**: `Datum[Monat]` (dank
Datumstabelle korrekt sortiert!) auf die Achse, `[Umsatz]` in die Werte. Der
Jahresverlauf wird sichtbar.

**Schritt 4 – eine dritte Dimension.** In das Säulendiagramm `Region` als **Legende**
ziehen → **gestapelte oder gruppierte** Säulen. Jetzt ist es multivariat: Kategorie ×
Region × Umsatz.

**Schritt 5 – die Kernaussage als KPI.** Zwei **Karten**: `[Umsatz]` und
`[Zielerreichung %]` (aus dem Plan-Ist von Kapitel 3). Das ist die Zahl, die die
Geschäftsführung zuerst sucht.

**Schritt 6 – interaktiv machen.** Einen **Datenschnitt (Slicer)** auf `Datum[Quartal]`
oder `Kunden[Land]` setzen. Ein Klick filtert **alle** Visuals gleichzeitig – das ist
der Lohn des sauberen Sternschemas: Der Filter fließt von der Dimension in die Fakten,
genau wie in Kapitel 3 gebaut.

> 💡 **Merksatz:** *Erst die Tabelle (zum Prüfen), dann das Diagramm (zum Zeigen).
> Wer mit dem hübschen Bild anfängt, merkt Rechenfehler zuletzt.*

---

## 5.5 Best Practices & Styleguide – „Weniger ist mehr"

Der empfohlene Bauweg für **jedes** Visual und **jede** Seite:

1. **Beginne mit einer Tabelle und einer Metrik.** Eine Dimension, ein Measure.
   Erst wenn die *Zahl stimmt*, geht es weiter.
2. **Füge dann weitere Variablen hinzu** – eine nach der anderen. Nach jedem Schritt
   fragen: „Sagt das Bild jetzt mehr – oder nur mehr durcheinander?"
3. **Denke dann an weitere Dimension Tables.** Fehlt eine Auswertungsachse (z. B. eine
   `Vertriebsmitarbeiter`-Dimension), ergänzt man sie **im Modell** und legt die
   **Beziehung** an – nicht per Krücke im Visual.
4. **Weniger ist mehr.** Ein Dashboard ist kein Cockpit einer Boeing. Lieber **drei
   klare Visuals** als zwölf, die sich gegenseitig übertönen.

**Konkreter Styleguide fürs Controlling:**

- **Diagrammtyp nach Zweck wählen:**
  | Ziel | Nimm | Nicht |
  |---|---|---|
  | Werte **vergleichen** | Balken/Säulen | 3D, Torte mit vielen Segmenten |
  | Verlauf **über Zeit** | Linie | Balken pro Tag |
  | **Anteil** am Ganzen (wenige Teile) | Balken (oder Torte ≤ 3–4 Teile) | Torte mit 10 Segmenten |
  | **Zusammenhang** zweier Zahlen | Streudiagramm | – |
  | **eine** wichtige Zahl | KPI-Karte | ganze Tabelle |
- **Farbe hat eine Bedeutung** oder gar keine. Eine Ampel (rot = unter Plan) ja –
  Regenbogen zur Deko nein.
- **Sprechende Namen** aus dem Modell zahlen sich jetzt aus: Die Achse heißt „Umsatz",
  nicht „Summe von Betrag_2". (Das ist der Lohn des Aufräumens aus Kapitel 3.)
- **Kein 3D, keine Effekte, keine Verläufe.** Sie verzerren das Ablesen.
- **Titel sagt die Aussage,** nicht nur den Inhalt: „Umsatz je Region – Nord führt"
  statt „Umsatz je Region".

> 💡 **Merksatz:** *Ein Dashboard ist gelungen, wenn man **nichts mehr weglassen** kann,
> nicht wenn man nichts mehr hinzufügen kann.*

> 🚀 **Profi-Ausblick:** In echten Berichten kommen dazu: ein **zentrales Farb-/Theme-
> File** (JSON) für einheitliches Corporate Design, **Barrierefreiheit** (Kontraste,
> nicht nur Farbe zur Codierung, Alternativtexte), **bedingte Formatierung** über
> DAX-Measures, **Lesezeichen** und **Drillthrough** für geführte Analysepfade – und
> ein wachsames Auge auf **Performance**: Ein Streudiagramm mit 100 000 Punkten oder
> zu viele Visuals pro Seite bremsen jeden Bericht.

---

## ✏️ Übungen (Bürotech) zu Kapitel 5

1. **Skalenniveau bestimmen:** Ordnen Sie die Bürotech-Spalten zu – `Warengruppe`,
   `Branche`, `Menge`, `Listenpreis`, `Monat`, `Preisklasse` – jeweils nominal,
   ordinal oder metrisch.
2. **Univariat:** KPI-Karte mit `[Umsatz gesamt]` und eine mit `[Zielerreichung %]`.
3. **Bivariat:** Säulendiagramm `Umsatz je Warengruppe` und Liniendiagramm
   `Umsatz je Monat` (auf korrekte Monatssortierung achten!).
4. **Multivariat:** Ergänzen Sie im Säulendiagramm `Branche` als Legende.
5. **Interaktiv:** Datenschnitt auf `Quartal`, prüfen, ob alle Visuals mitfiltern.
6. **Styleguide:** Geben Sie jedem Visual einen **aussagenden Titel** und entfernen Sie
   alles Überflüssige (Gitternetz, Datenbeschriftungen, wo unnötig).

---

## 🔁 Wiederholung Kapitel 5

- **Dimension → Achse, Measure → Werte.** Das ist das Grundrezept jedes Visuals.
- **Skalenniveau** entscheidet den Diagrammtyp: nominal/ordinal ordnet, metrisch wird
  gerechnet und gezeigt.
- **Uni → bi → multivariat:** eine Variable, zwei, dann mehr – Schritt für Schritt.
- **Erst Tabelle (prüfen), dann Diagramm (zeigen).**
- **Weniger ist mehr:** klarer Diagrammtyp, sparsame Farbe, sprechende Namen, aussagende
  Titel.
- Fehlt eine Auswertungsachse → **Dimension im Modell** ergänzen, nicht im Visual tricksen.

## ❓ Verständnisfragen zu Kapitel 5

1. Welches Skalenniveau haben `Region`, `Preisklasse` und `Umsatz`?
2. Warum darf man den `Monatsnamen` nicht wie eine nominale Variable behandeln?
3. Sie wollen den **Umsatzverlauf über das Jahr** zeigen – welcher Diagrammtyp?
4. Was ist der Unterschied zwischen bivariat und multivariat – mit je einem Beispiel?
5. Warum empfiehlt sich, ein Visual **als Tabelle** zu beginnen?

<details>
<summary>Lösungen</summary>

1. `Region` = **nominal** (keine Reihenfolge), `Preisklasse` = **ordinal** (geordnet,
   ohne festen Abstand), `Umsatz` = **metrisch** (echte Zahl, rechenbar).
2. Weil er eine **Reihenfolge** hat (Jan < Feb < …). Behandelt man ihn nominal, wird er
   **alphabetisch** sortiert (Apr vor Jan) – deshalb „Nach Spalte sortieren" auf die
   Monatsnummer.
3. Ein **Liniendiagramm** (Zeitverlauf), `Datum` auf der Achse, `[Umsatz]` in den Werten.
4. **Bivariat** = zwei Variablen (z. B. `Umsatz` je `Kategorie`); **multivariat** = drei
   und mehr (z. B. `Umsatz` je `Kategorie` **und** `Region`).
5. Weil man die **Zahlen lesen und gegen eine Handrechnung prüfen** kann, bevor ein
   Diagramm sie optisch glättet. Erst korrekt, dann hübsch.

</details>
