# Lernzielkontrolle – Power BI Schulung (Lösungsschlüssel)

Trainer-Fassung: **✅ = richtige Antwort.** 30 Fragen, 1 Punkt je Frage.
Im Google-Forms-Quiz wird die Antwortreihenfolge zufällig gemischt.

---

## Kapitel 0 · Grundlagen

**1. In welchem der drei Bausteine von Power BI werden die Daten bereinigt?**
- ✅ Power Query
- Datenmodell
- Berichtsansicht
- Im DAX-Editor

**2. Was beschreibt den Unterschied zwischen M und DAX korrekt?**
- ✅ M bereitet Daten vor dem Laden auf, DAX wertet sie nach dem Laden zur Anzeigezeit aus
- DAX bereitet Daten vor dem Laden auf, M wertet sie danach aus
- Beide laufen ausschließlich beim Aktualisieren
- M ist für Diagramme, DAX für den Import zuständig

**3. Wie lautet der typische Power-BI-Workflow in der richtigen Reihenfolge?**
- ✅ Einlesen → Transformieren → Modellieren → Visualisieren
- Modellieren → Einlesen → Visualisieren → Transformieren
- Transformieren → Visualisieren → Einlesen → Modellieren
- Visualisieren → Modellieren → Transformieren → Einlesen

---

## Kapitel 1 · Daten einlesen

**4. Warum klickt man bei „Aus Ordner“ zuerst auf „Daten transformieren“ statt auf „Kombinieren“?**
- ✅ Um zuerst zu filtern und Fremddateien auszuschließen
- Weil „Kombinieren“ die Daten unwiderruflich löscht
- Um die Codierung auf ANSI umzustellen
- Weil „Kombinieren“ nur mit Excel-Dateien funktioniert

**5. Welcher Verbindungsmodus ist im Controlling der Standard?**
- ✅ Import
- DirectQuery
- Live Connection
- Composite Model

**6. Der Wert „2.296,72“ wird nur dann korrekt als Zahl erkannt, wenn …**
- ✅ … das richtige Gebietsschema (Deutsch) gesetzt ist
- … die Datei als XML vorliegt
- … DirectQuery verwendet wird
- … die Spalte als Text typisiert bleibt

---

## Kapitel 2 · Daten transformieren

**7. Welcher eine Befehl macht eine breite Plantabelle (Spalten Jan … Dez) modellfähig?**
- ✅ Andere Spalten entpivotieren (Unpivot)
- Spalten zusammenführen (Merge Columns)
- Erste Zeile als Überschrift verwenden
- Duplikate entfernen

**8. Warum sollte man Textspalten erst bereinigen und dann den Datentyp setzen?**
- ✅ Weil ein Leerzeichen oder falsches Format die Typumwandlung sonst zum Fehler kippt
- Weil sich Datentypen später nicht mehr ändern lassen
- Weil Trim nur auf Zahlenspalten wirkt
- Weil sonst das Query Folding startet

**9. Wozu dient „try … otherwise“ in Power Query?**
- ✅ Als Sicherheitsnetz, um z. B. gemischte Datumsformate abzufangen
- Um Spalten zu duplizieren
- Um Beziehungen im Modell anzulegen
- Um Measures zu formatieren

**10. Was ist der Unterschied zwischen Anfügen (Append) und Zusammenführen (Merge)?**
- ✅ Anfügen stapelt Tabellen untereinander (gleiche Struktur), Zusammenführen dockt über einen Schlüssel nebeneinander an
- Anfügen braucht einen Schlüssel, Zusammenführen nicht
- Beide erzeugen immer eine flache Riesentabelle
- Anfügen ist nur bei Datenbanken möglich

**11. Mit welchem Join findet man gezielt Bestellungen, deren Schlüssel in den Stammdaten fehlt?**
- ✅ Linker Anti-Join
- Innerer Join
- Voller äußerer Join
- Rechter äußerer Join

---

## Kapitel 3 · Datenmodell

**12. In einer 1:n-Beziehung – welche Tabelle ist die „1“-Seite?**
- ✅ Die Dimensionstabelle
- Die Faktentabelle
- Immer die Kalendertabelle
- Die Measure-Tabelle

**13. Warum muss man eine Datumstabelle „als Datumstabelle markieren“?**
- ✅ Damit Time Intelligence (z. B. Vorjahresvergleich) verlässlich funktioniert
- Damit sie im Bericht automatisch ausgeblendet wird
- Damit das Query Folding aktiv bleibt
- Damit Measures von selbst entstehen

**14. Monatsnamen werden falsch sortiert (April vor Januar). Wie behebt man das?**
- ✅ Spalte „Nach Spalte sortieren“ auf die Monatsnummer setzen
- Die Spalte in den Typ Text umwandeln
- Eine bidirektionale Beziehung anlegen
- Die Datumstabelle löschen und neu importieren

**15. Wann verwendet man ein Measure statt einer berechneten Spalte?**
- ✅ Für Aggregationen – es rechnet im Filterkontext und kostet keinen Speicher
- Für zeilenfeste Eigenschaften einer einzelnen Zeile
- Immer, wenn Text verarbeitet wird
- Nur direkt beim Import

**16. Warum nutzt man DIVIDE statt des Schrägstrichs „/“?**
- ✅ DIVIDE liefert bei Division durch 0 sauber leer statt eines Fehlers
- DIVIDE rechnet auch mit Textwerten
- „/“ funktioniert in DAX gar nicht
- DIVIDE erzeugt automatisch eine Beziehung

**17. Wie verbindet man eine Plan- und eine Ist-Tabelle sauber?**
- ✅ Über konforme Dimensionen (beide an dieselbe Datum-/Produkt-Dimension)
- Direkt per Beziehung zwischen Plan- und Ist-Tabelle
- Per Merge zu einer einzigen flachen Tabelle
- Gar nicht – Plan und Ist lassen sich nicht verbinden

---

## Kapitel 4 · Abschluss

**18. Wann gilt ein Datenmodell als „fertig“?**
- ✅ Wenn die Zahlen stimmen, nachvollziehbar und morgen automatisch aktualisierbar sind
- Sobald die ersten Zahlen im Visual erscheinen
- Wenn alle Rohspalten importiert wurden
- Wenn mindestens eine bidirektionale Beziehung besteht

---

## Kapitel 5 · Visualisierung

**19. Welches Skalenniveau hat die Variable „Region“?**
- ✅ Nominal
- Ordinal
- Metrisch
- Verhältnisskaliert

**20. Warum darf man den Monatsnamen nicht wie eine nominale Variable behandeln?**
- ✅ Weil er eine Reihenfolge hat (ordinal) und sonst alphabetisch sortiert wird
- Weil er metrisch ist und summiert werden muss
- Weil er gar keine Bedeutung trägt
- Weil er immer als Zahl gespeichert wird

**21. Welcher Diagrammtyp eignet sich am besten für den Umsatzverlauf über das Jahr?**
- ✅ Liniendiagramm
- Tortendiagramm
- 3D-Säulendiagramm
- Einzelne KPI-Karte

**22. Wie lautet das Grundrezept für den Aufbau eines Visuals?**
- ✅ Dimension auf die Achse/Legende, Measure in die Werte
- Measure auf die Achse, Dimension in die Werte
- Ausschließlich Measures verwenden
- Ausschließlich Dimensionen verwenden

---

## Kapitel 6 · Machine Learning & KI

**23. Was unterscheidet supervised von unsupervised Learning?**
- ✅ Supervised lernt aus Daten mit bekannter Antwort (Label), unsupervised sucht selbst Muster
- Unsupervised braucht immer ein Label, supervised nicht
- Supervised erzeugt ausschließlich Bilder
- Es gibt keinen inhaltlichen Unterschied

**24. Eine Umsatzprognose ist ein Beispiel für …**
- ✅ Regression (die Zielgröße ist eine Zahl)
- Klassifikation (die Zielgröße ist eine Kategorie)
- Clustering
- Generative KI

**25. Welche KI-Funktion ist in Power BI ohne Code nutzbar?**
- ✅ Schlüsseleinflussfaktoren, Prognose oder Q&A
- Nur über eigene Python-Skripte
- Nur im Datenmodell per DAX
- Gar keine – KI erfordert immer Code

**26. Was besagt „Korrelation ist keine Kausalität“?**
- ✅ Zwei Größen können gemeinsam steigen, ohne dass eine die andere verursacht
- Zwei Größen hängen niemals zusammen
- Kausalität lässt sich immer eindeutig beweisen
- Korrelation ist grundsätzlich ein Rechenfehler

---

## Kapitel 7 · Copilot & Datenanalyse

**27. Was macht aus einem reinen LLM einen Agenten?**
- ✅ Werkzeuge, ein Ziel und eine Schleife – er kann handeln
- Ein größerer Bildschirm
- Mehr Trainingsdaten allein
- Eine Beziehung im Datenmodell

**28. Wozu dient RAG (Retrieval Augmented Generation)?**
- ✅ Relevante Daten/Feldnamen aktiv in den Kontext laden, damit das Modell auf Fakten antwortet
- Das Modell schneller zu trainieren
- Diagramme zu formatieren
- Beziehungen automatisch anzulegen

**29. Was beschreibt „Function Calling“?**
- ✅ Das Modell nutzt Werkzeuge – es schlägt einen Aufruf vor, die App führt ihn aus
- Das Modell ruft den Nutzer telefonisch an
- Eine spezielle DAX-Funktion
- Das Löschen von Spalten in Power Query

**30. Warum profitiert Copilot in Power BI von einem sauber benannten Modell?**
- ✅ Copilot liest Feld-/Tabellennamen als Kontext; sprechende Namen versteht es direkt
- Weil Copilot nur mit englischen Namen arbeitet
- Weil kurze Namen die Dateigröße verkleinern
- Namen spielen für Copilot keine Rolle

---

### Lösungsübersicht (alle: erste Option ✅)

| # | Kap | Thema | # | Kap | Thema |
|---|---|---|---|---|---|
| 1 | 0 | Power Query bereinigt | 16 | 3 | DIVIDE vs „/“ |
| 2 | 0 | M vs DAX | 17 | 3 | konforme Dimensionen |
| 3 | 0 | Workflow-Reihenfolge | 18 | 4 | „fertiges“ Modell |
| 4 | 1 | erst filtern, dann kombinieren | 19 | 5 | Skalenniveau nominal |
| 5 | 1 | Import-Modus | 20 | 5 | Monatsname ordinal |
| 6 | 1 | Gebietsschema | 21 | 5 | Liniendiagramm |
| 7 | 2 | Unpivot | 22 | 5 | Visual-Grundrezept |
| 8 | 2 | erst putzen, dann typisieren | 23 | 6 | supervised/unsupervised |
| 9 | 2 | try … otherwise | 24 | 6 | Regression |
| 10 | 2 | Append vs Merge | 25 | 6 | KI ohne Code |
| 11 | 2 | Anti-Join | 26 | 6 | Korrelation ≠ Kausalität |
| 12 | 3 | 1:n „1“ = Dimension | 27 | 7 | LLM → Agent |
| 13 | 3 | Datumstabelle markieren | 28 | 7 | RAG |
| 14 | 3 | Nach Spalte sortieren | 29 | 7 | Function Calling |
| 15 | 3 | Measure vs Spalte | 30 | 7 | Copilot & Namen |
