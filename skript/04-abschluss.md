# Kapitel 4 – Abschluss: Das fertige Datenmodell

> Wir sind am Ziel von Teil 1: Ein sauberes, dokumentiertes Datenmodell steht.
> Ab hier geht es in **Teil 2 (ab Kapitel 5)** mit **Visualisierung, Machine Learning &
> KI und Copilot** weiter – alles baut auf genau diesem Modell auf.

---

## 4.1 Abnahme-Checkliste „Modell ist bereit"

Gehen Sie diese Liste für **Velora** (und in der Übung für **Bürotech**) durch.
Erst wenn alles ✅ ist, ist das Modell übergabereif:

**Einlesen**
- [ ] Alle Quelldateien per **„Aus Ordner"** eingelesen, Fremddateien herausgefiltert
- [ ] Trennzeichen, Codierung (UTF-8) und **Gebietsschema** korrekt

**Transformieren**
- [ ] Datentypen explizit gesetzt (Zahlen/Datum **mit Gebietsschema**)
- [ ] Datum **robust geparst** (gemischte Formate abgefangen)
- [ ] Textspalten **getrimmt/vereinheitlicht** (Kategorie/Warengruppe sauber)
- [ ] **Dubletten** entfernt, **fehlende Schlüssel** bewusst behandelt
- [ ] Plan **entpivotiert** (lange Tabelle statt Monatsspalten)
- [ ] Schritte sinnvoll **benannt**, Abfragen gruppiert, Hilfsabfragen **nicht geladen**

**Modellieren**
- [ ] **Sternschema**: Fakten zentral, Dimensionen außen
- [ ] Beziehungen **1:n, einfach gerichtet**, keine mehrdeutigen Pfade
- [ ] **Datumstabelle** erzeugt, **markiert**, Monat **nach Nummer sortiert**, verbunden
- [ ] **Kern-Measures** definiert und gegen eine Handrechnung geprüft
- [ ] **Plan-Ist** über konforme Dimensionen rechenbar
- [ ] Technische Spalten **ausgeblendet**, Namen/Formate sauber, Geo-Kategorien gesetzt
- [ ] **Annahmen dokumentiert** (leerer Rabatt = 0 %, fehlender Schlüssel = Unbekannt)

> 💡 **Merksatz:** *Fertig heißt nicht „die Zahlen erscheinen", sondern „die Zahlen
> stimmen, sind nachvollziehbar und morgen automatisch aktualisierbar".*

---

## 4.2 Die roten Fäden der Schulung (Gesamt-Wiederholung)

1. **Reihenfolge ist alles:** Einlesen → Transformieren → Modellieren. Früh
   gemachte Fehler wachsen mit.
2. **Erst putzen, dann typisieren, dann modellieren.**
3. **Robust statt fragil:** `try … otherwise`, „Andere Spalten …", Trim/Clean –
   damit das Rezept auch die Daten von nächstem Monat überlebt.
4. **Breit ist für Menschen, lang ist für Maschinen** → Unpivot.
5. **Beziehung statt Merge, Stern statt Schneeflocke.**
6. **Datumstabelle ist Pflicht** – markieren und Monat nach Nummer sortieren.
7. **Measures für Aggregationen**, `DIVIDE` statt „/".
8. **Aufräumen und Dokumentieren** ist Teil der Arbeit, nicht Kür.

---

## 4.3 Ausblick: Was als Nächstes kommt

*(Themen der nächsten Teile der Schulung.)*

- **Visuals & Berichte:** Diagramme, Matrizen, KPI-Karten auf Basis der Measures.
- **Interaktivität:** Slicer, Drillthrough, Tooltips, Lesezeichen.
- **Dashboards & Verteilung:** Veröffentlichen im Power BI Service, Aktualisierungs-
  zeitpläne, Berechtigungen, Apps.
- **Aufbau-DAX:** `CALCULATE` in der Tiefe, Time Intelligence, komplexe Kennzahlen.

> 💡 **Merksatz:** *Ein gutes Dashboard ist nur so gut wie das Modell darunter. Wer
> diese Schulung beherrscht, hat den schwierigen 80-%-Teil schon erledigt.*

---

## 4.4 Wo finde ich was? (Skript-Navigation)

**Teil 1 – Vom Rohdatensatz zum Modell**
- `skript/00-einfuehrung-und-datensaetze.md` – Grundlagen, beide Datensätze
- `skript/01-daten-einlesen.md` – Quellen, „Aus Ordner", Gebietsschema
- `skript/02-daten-transformieren.md` – Power Query, Unpivot, Merge, Folding
- `skript/03-datenmodell.md` – Sternschema, Beziehungen, Kalender, kurzer DAX-Teil
- `skript/04-abschluss.md` – dieses Kapitel

**Teil 2 – Vom Modell zur Auswertung, Vorhersage und KI**
- `skript/05-visualisierung.md` – Skalenniveaus, uni-/bi-/multivariat, Diagrammwahl, Styleguide
- `skript/06-machine-learning-und-ki.md` – Modelltypen, KI-Funktionen in Power BI
- `skript/07-copilot-und-datenanalyse.md` – LLM/Agent/Workflow, Kontext, Copilot

**Anhang**
- `skript/99-loesungen-buerotech.md` – ausgearbeitete Lösungen der Übungen
- `daten/velora/` – Demo-Daten · `daten/buerotech/` – Übungsdaten
