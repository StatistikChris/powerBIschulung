# Power BI Schulung – Inhaltsangabe

**Von den Rohdaten zum fertigen Datenmodell**

Themenschwerpunkte: Daten einlesen · Daten transformieren · Datenmodell erstellen
Die Schulung endet dort, wo ein belastbares Datenmodell steht und die Dashboard-Erstellung beginnen würde.

---

## 0. Einführung & Grundlagen

- Was ist Power BI? Abgrenzung der Komponenten
  - Power BI Desktop, Power BI Service, Power BI Mobile
  - Power Query, Datenmodell (Tabular/VertiPaq), Berichtsansicht
- Die drei Ansichten in Power BI Desktop
  - Berichtsansicht, Datenansicht, Modellansicht
- Der typische Workflow: Einlesen → Transformieren → Modellieren → Visualisieren
- Wichtige Grundbegriffe
  - Abfrage (Query), Tabelle, Spalte, Measure, Beziehung
  - M-Sprache (Power Query) vs. DAX (Datenmodell)
- Architekturüberblick: Wo passiert was?
  - Power Query = ETL (Extract, Transform, Load)
  - Datenmodell = Speicherung & Berechnungslogik

---

## 1. Daten einlesen (Datenquellen & Import)

### 1.1 Datenquellen kennenlernen
- Dateibasierte Quellen: Excel, CSV/Text, JSON, XML, PDF
- Ordner als Quelle ("Aus Ordner") – mehrere Dateien automatisch zusammenführen
- Datenbanken: SQL Server, PostgreSQL, MySQL, Oracle, Access
- Online-/Cloud-Quellen: SharePoint, OneDrive, Web/APIs, Dataverse
- Power BI Datasets / Dataflows als Quelle

### 1.2 Verbindungsmodi (entscheidende Weichenstellung)
- **Import** – Daten werden in das Modell geladen (Standard, schnell, voller Funktionsumfang)
- **DirectQuery** – Abfragen werden live an die Quelle gestellt
- **Live Connection** – Verbindung zu bestehendem Tabular-Modell
- **Composite Models** – Mischung mehrerer Modi
- Entscheidungskriterien: Datenmenge, Aktualität, Performance, Funktionsumfang

### 1.3 Typische Probleme beim Einlesen & elegante Lösungen
- Falsche Trennzeichen / Kodierung bei CSV (UTF-8 vs. ANSI, Komma vs. Semikolon)
- Regionale Einstellungen: Dezimal- und Tausendertrennzeichen, Datumsformate
- Header in falscher Zeile / mehrere Kopfzeilen
- Excel-Tücken: verbundene Zellen, Zwischenüberschriften, Pivot-artige Layouts
- Dynamische Dateipfade – Parameter statt fest verdrahteter Pfade
- Mehrere gleich strukturierte Dateien sauber kombinieren (Ordnerimport + Beispieldatei)
- Zugangsdaten & Datenschutzebenen (Privacy Levels)

---

## 2. Daten transformieren (Power Query / M)

### 2.1 Der Power Query Editor
- Aufbau: Abfragenbereich, Datenvorschau, Abfrageeinstellungen, angewendete Schritte
- Das Prinzip der "angewendeten Schritte" (jeder Schritt = eine M-Funktion)
- Bearbeitungsleiste und erweiterter Editor (M-Code direkt sehen/bearbeiten)
- Schrittweise Reproduzierbarkeit & Nachvollziehbarkeit

### 2.2 Grundlegende Transformationen
- Spalten: entfernen, behalten, umbenennen, verschieben, duplizieren
- Zeilen: filtern, entfernen (oben/unten), Duplikate entfernen, Fehlerzeilen entfernen
- Datentypen korrekt setzen (Text, Zahl, Datum, Wahrheitswert) – und warum das früh passieren sollte
- Werte ersetzen, Füllen nach unten/oben (Fill Down/Up)
- Erste Zeile als Überschrift / Überschriften als erste Zeile

### 2.3 Spalten umformen & anreichern
- Spalten teilen (nach Trennzeichen, Position, Groß-/Kleinschreibung)
- Spalten zusammenführen (Merge Columns)
- Bedingte Spalten (if/then/else ohne Code)
- Benutzerdefinierte Spalten (Custom Column mit M)
- Spalte aus Beispielen ("Column from Examples")
- Text-, Zahlen- und Datumsfunktionen (Trimmen, Bereinigen, Extrahieren, Runden, Datumsteile)

### 2.4 Tabellen umstrukturieren
- **Pivotieren** und **Entpivotieren (Unpivot)** – Crosstab ↔ flache Struktur
  - Klassisches Problem: Daten "breit" statt "lang" → Unpivot als elegante Lösung
- Transponieren
- Gruppieren & Aggregieren (Group By)
- Spaltenüberschriften vereinheitlichen

### 2.5 Abfragen kombinieren
- **Anfügen (Append)** – Tabellen untereinander (gleiche Struktur)
- **Zusammenführen (Merge)** – Tabellen nebeneinander über Schlüssel (Join)
  - Join-Arten: Inner, Left/Right Outer, Full Outer, Anti-Joins
  - Typische Stolperfalle: Schlüssel nicht eindeutig / nicht passend (Datentyp, Leerzeichen)
- Abfragen referenzieren vs. duplizieren – Unterschied & sinnvoller Einsatz

### 2.6 Strukturierung & Wartbarkeit der Abfragen
- Abfragen in Gruppen/Ordner organisieren
- Hilfsabfragen, Parameter und Funktionen
- Wiederverwendbare Funktionen erstellen (aus einer Abfrage eine Funktion machen)
- Schritte sinnvoll benennen (Lesbarkeit & Übergabe)
- Staging-Konzept: Roh-Abfragen vs. aufbereitete Abfragen (Laden ja/nein)

### 2.7 Performance & Best Practices in Power Query
- **Query Folding** – was es ist, warum es wichtig ist, wie man es erkennt und nicht zerstört
- Reihenfolge der Schritte (früh filtern, früh Datentypen setzen)
- Unnötige Spalten/Zeilen früh entfernen
- "Laden deaktivieren" für Zwischen-Abfragen
- Fehlerbehandlung: `try ... otherwise`, Fehler isolieren statt verstecken

### 2.8 Typische Transformationsprobleme & elegante Lösungen
- Inkonsistente Schreibweisen (Groß/Klein, Leerzeichen, Schreibvarianten)
- Fehlende Werte (null/leer) – sinnvoll behandeln vs. ignorieren
- Datums- und Zeitzonenchaos
- "Schmutzige" Quelldaten robust statt fragil verarbeiten (Spaltennamen nicht hart codieren)
- Änderungen an der Quelle abfangen (robuste Schrittfolge)

---

## 3. Datenmodell erstellen (Modellierung)

### 3.1 Grundprinzipien der Modellierung
- Warum überhaupt ein Modell? (Eine große flache Tabelle ist selten die Lösung)
- **Sternschema (Star Schema)** als Zielbild
  - **Faktentabellen** (Kennzahlen, Ereignisse, viele Zeilen)
  - **Dimensionstabellen** (beschreibende Attribute, Filter)
- Abgrenzung Snowflake-Schema – und warum Star meist überlegen ist
- Granularität: Auf welcher Ebene liegen die Fakten?

### 3.2 Beziehungen (Relationships)
- Beziehungen erstellen, bearbeiten, löschen (Modellansicht)
- **Kardinalität**: 1:n (Standard), 1:1, n:m
- **Filterrichtung**: Einfach (1-Richtung) vs. Beidseitig (bidirektional)
- Aktive vs. inaktive Beziehungen (und `USERELATIONSHIP`)
- Häufige Probleme & Lösungen
  - Mehrdeutige Beziehungspfade (ambiguity)
  - n:m-Beziehungen und ihre Tücken
  - Inaktive Beziehungen bei mehreren Datumsbezügen (z. B. Bestell- vs. Lieferdatum)

### 3.3 Die Kalender-/Datumstabelle (zentrales Thema)
- Warum eine dedizierte Datumstabelle Pflicht ist (Time Intelligence!)
- Erstellung: in Power Query (M) oder mit DAX (`CALENDAR`, `CALENDARAUTO`)
- Als Datumstabelle markieren ("Mark as Date Table")
- Zusätzliche Spalten: Jahr, Quartal, Monat, KW, Wochentag, Geschäftsjahr
- Sortierung von Textspalten (z. B. Monatsname nach Monatsnummer – "Sort by Column")

### 3.4 Modell aufräumen & benutzerfreundlich machen
- Spalten/Tabellen ausblenden, die der Nutzer nicht braucht
- Sinnvolle, sprechende Namen (für Endanwender, nicht für die Datenbank)
- Datentypen, Formatierung und Standardaggregation pro Spalte
- Datenkategorien setzen (Geo, URL, Bild) für spätere Visuals
- Hierarchien anlegen (z. B. Jahr → Quartal → Monat; Land → Region → Stadt)
- Anzeigeordner (Display Folders) zur Strukturierung

### 3.5 Berechnungen: Berechnete Spalten vs. Measures (DAX-Grundlagen)
- **Berechnete Spalten** – zeilenweise, im Modell gespeichert
- **Measures** – aggregiert, zur Abfragezeit berechnet
- Faustregel: Wann Spalte, wann Measure? (und warum Measures meist bevorzugt)
- Auswertungskontext verstehen
  - **Zeilenkontext (Row Context)**
  - **Filterkontext (Filter Context)**
- Grundlegende Measures
  - Aggregationen: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `DISTINCTCOUNT`
  - `CALCULATE` als zentrale Funktion (Filterkontext ändern)
  - Iteratoren: `SUMX`, `AVERAGEX` (X-Funktionen)
- Explizite vs. implizite Measures (warum explizit bevorzugt wird)
- Measures organisieren (Measure-Tabelle, Anzeigeordner)

### 3.6 Time Intelligence (erste Schritte)
- Voraussetzung: markierte Datumstabelle + saubere Beziehung
- Typische Kennzahlen: Vorjahr (`SAMEPERIODLASTYEAR`), Year-to-Date (`TOTALYTD`), gleitende Werte
- Häufige Fehlerquelle: fehlende/unmarkierte Datumstabelle

### 3.7 Häufige Modellierungsprobleme & elegante Lösungen
- Mehrere Faktentabellen mit gemeinsamen Dimensionen (konforme Dimensionen)
- "Flache" Importtabelle in Fakten + Dimensionen zerlegen
- Doppelte/uneindeutige Schlüssel in Dimensionen bereinigen
- Rollenspielende Dimensionen (Role-Playing Dimensions)
- Zu großes/ineffizientes Modell – Spalten reduzieren, Datentypen optimieren
- Kardinalität von Spalten als Performance-Hebel (VertiPaq-Kompression)

### 3.8 Qualitätssicherung & Dokumentation des Modells
- Modell auf Korrektheit prüfen (Stichproben, Plausibilität von Summen)
- Beziehungen visuell prüfen (Modellansicht)
- Datenqualitäts-Hilfen in Power Query (Spaltenqualität, -verteilung, -profil)
- Naming Conventions & einheitliche Formatierung
- Dokumentation des Modells für Übergabe und Wartung

---

## 4. Abschluss: Das fertige Datenmodell

- Checkliste "Modell ist bereit für die Visualisierung"
  - Saubere Star-Schema-Struktur
  - Korrekte Beziehungen & Filterrichtungen
  - Markierte Datumstabelle vorhanden
  - Kern-Measures definiert und getestet
  - Technische Spalten ausgeblendet, sprechende Namen vergeben
- Ausblick: Was käme als Nächstes? (Berichte, Visuals, Dashboards) – **nicht mehr Teil dieser Schulung**

---

*Ende der Inhaltsangabe – die Erstellung von Dashboards/Berichten ist bewusst nicht enthalten.*
