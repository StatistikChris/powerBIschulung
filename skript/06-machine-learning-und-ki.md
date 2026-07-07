# Kapitel 6 – Machine Learning und Künstliche Intelligenz

> Bis hierhin haben wir beschrieben, **was war** (Umsatz, Deckungsbeitrag, Plan-Ist).
> ML und KI beginnen dort, wo man fragt: **was wird sein?** und **warum ist es so?**
> Wichtig vorab: KI ist **kein Ersatz** für ein sauberes Modell – sie ist eine
> Schicht **obendrauf**. Ohne belastbare Daten liefert auch das beste Modell Unsinn.

---

## 6.1 Einordnung: die vier Reifegrade der Analyse

Bevor wir über Modelle reden, hilft eine Landkarte. Analysen werden mit steigendem
Reifegrad wertvoller – und schwieriger:

| Stufe | Frage | Werkzeug | Beispiel |
|---|---|---|---|
| **Deskriptiv** | Was **ist** passiert? | Bericht, KPI | „Umsatz 2023: 4,2 Mio €" |
| **Diagnostisch** | **Warum** ist es passiert? | Drill-down, Einflussfaktoren | „Nord hat wegen Rabatten weniger DB" |
| **Prädiktiv** | Was **wird** passieren? | Machine Learning | „Q1/2024 ≈ 1,1 Mio € erwartet" |
| **Präskriptiv** | Was **sollen** wir tun? | Optimierung, Simulation | „Rabatt in Nord senken um 2 %-Punkte" |

Die Kapitel 1–5 haben uns über die **deskriptive** (und mit Drill-down/Slicern die
**diagnostische**) Stufe gebracht. ML/KI ist der Sprung zur **prädiktiven** und
**präskriptiven** Ebene.

> 💡 **Merksatz:** *Erst wissen, was war, dann raten, was kommt. Eine Prognose auf
> schmutzigen Daten ist nur ein präzise berechneter Irrtum.*

---

## 6.2 Arten von Modellen

Es gibt viele Modelle – angefangen bei der einfachsten, der **linearen Regression**
(sie legt eine Gerade durch Punkte: „steigt das Werbebudget um X, steigt der Umsatz
im Schnitt um Y"). Von da aus wird es vielfältiger. Die große Einteilung:

| Familie | Hat Zielgröße? | Was passiert? | Controlling-Beispiel |
|---|---|---|---|
| **Supervised Learning** | **ja** (bekanntes „Label") | aus Beispielen lernen, dann vorhersagen | Umsatzprognose, „zahlt der Kunde pünktlich?" |
| **Unsupervised Learning** | **nein** | Struktur/Gruppen selbst finden | Kundensegmente, Ausreißer erkennen |
| **Generative KI** | – | **neue Inhalte** erzeugen | Text-Zusammenfassung, DAX-Vorschlag, Bild |

**Supervised Learning** („überwacht") lernt aus Daten **mit bekannter Antwort** und
teilt sich in zwei Aufgaben:
- **Regression** – Ziel ist eine **Zahl** (erwarteter Umsatz nächsten Monat). Die
  lineare Regression ist ihr einfachster Vertreter.
- **Klassifikation** – Ziel ist eine **Kategorie** (Kunde „churnt" ja/nein,
  Rechnung „pünktlich/verspätet").

**Unsupervised Learning** („unüberwacht") bekommt **keine** vorgegebene Antwort und
sucht selbst Muster:
- **Clustering** – ähnliche Fälle gruppieren (z. B. Kunden nach Kaufverhalten in
  Segmente).
- **Anomalie-/Ausreißererkennung** – das Ungewöhnliche finden (ein Umsatzeinbruch,
  ein auffälliger Rabatt).

**Generative KI** erzeugt **neue** Inhalte statt eine Zahl/Klasse vorherzusagen –
Texte, Code, Bilder. Genau darauf baut **Copilot** auf (→ Kapitel 7).

> 💡 **Merksatz:** *Supervised lernt aus Antworten, unsupervised sucht Fragen,
> generativ schreibt neue Sätze. Wer die drei unterscheidet, versteht 90 % der
> KI-Schlagzeilen.*

> 🚀 **Profi-Ausblick:** Jedes Modell braucht **Training** (aus Vergangenheitsdaten
> lernen) und **Validierung** (an ungesehenen Daten prüfen, ob es wirklich taugt).
> Zwei Klassiker der Enttäuschung: **Overfitting** (das Modell hat die alten Daten
> auswendig gelernt, aber nichts verstanden) und **Model Drift** (die Welt ändert
> sich, das Modell veraltet). Und die goldene Regel: **Korrelation ist keine
> Kausalität** – „Umsatz und Speiseeisverkauf steigen zusammen" heißt nicht, dass
> das eine das andere verursacht.

---

## 6.3 Wo in Power BI findet man ML und KI?

Man muss kein Data Scientist sein: Power BI bringt fertige KI-Bausteine mit – auf
**drei Ebenen**.

**A) In Power Query (beim Aufbereiten)**
- **„Spalte aus Beispielen"** – kennen Sie schon aus Kapitel 2; im Hintergrund lernt
  Power BI die Regel aus Ihren Beispielen (ein Hauch ML).
- **Textanalyse & Bildinhalte** (Stimmung, Schlüsselwörter, Objekterkennung) über
  **Azure Cognitive Services** – für Fortgeschrittene/Premium.
- **R- und Python-Skripte** als Transformationsschritt für eigene Modelle.

**B) In der Berichtsansicht (fertige KI-Visuals)**
- **Schlüsseleinflussfaktoren** (*Key Influencers*) – erklärt, **was** einen Wert nach
  oben/unten treibt. „Was steigert den Deckungsbeitrag? → Kategorie = Fahrrad."
- **Zerlegungsbaum** (*Decomposition Tree*) – interaktives Aufbrechen einer Kennzahl
  nach Dimensionen; die KI schlägt vor, wo sich das Aufteilen lohnt.
- **Q&A** – Fragen in **natürlicher Sprache** stellen („Umsatz je Region 2023"),
  Power BI baut das Visual.
- **Intelligente Erzählung** (*Smart Narrative*) – erzeugt einen **automatischen
  Text**, der den Bericht in Worten zusammenfasst.
- **Prognose** (*Forecast*) – auf Liniendiagrammen: verlängert die Zeitreihe per
  exponentieller Glättung inkl. Konfidenzband.
- **Anomalieerkennung** – markiert in Zeitreihen ungewöhnliche Ausschläge samt
  möglicher Erklärung.
- **Clustering** – gruppiert Punkte im Streudiagramm automatisch.

**C) Im Power BI Service / Azure (Modelle trainieren)**
- **AutoML in Dataflows** (Premium) – trainiert ohne Code ein Vorhersagemodell.
- **Azure Machine Learning** – professionelle Modelle andocken.

> 💡 **Merksatz:** *KI in Power BI ist ein Knopf, kein Zauber. Sie beschleunigt die
> Analyse – die Verantwortung fürs Interpretieren bleibt beim Menschen.*

---

## 6.4 🛠️ Gemeinsam (Velora): KI-Visuals ausprobieren

**Schlüsseleinflussfaktoren.** Visual **Schlüsseleinflussfaktoren** einfügen,
`[Deckungsbeitrag]` als „Analysieren", `Kategorie`, `Region`, `Land` als „Erklären".
Power BI zeigt, welcher Faktor den DB am stärksten hebt oder senkt – ein
diagnostisches Werkzeug ohne eine Zeile Code.

**Prognose.** Auf dem Liniendiagramm `Umsatz je Monat` → Analysebereich →
**Prognose** hinzufügen, z. B. 3 Perioden. *(In unserem Ein-Jahres-Datensatz ist die
Prognose fachlich dünn – wie schon bei der Time Intelligence in Kapitel 3 zeigt sie
nur das **Prinzip**. Mit mehreren Jahren Historie wird sie belastbar.)*

**Intelligente Erzählung.** Eine *Smart Narrative* auf die Seite ziehen und den
automatisch erzeugten Text prüfen – stimmen die Aussagen mit den Visuals überein?

> 💡 **Merksatz:** *Vertraue keiner KI-Aussage, die du nicht selbst gegenprüfen
> kannst. „Klingt plausibel" ist kein Beleg.*

---

## ✏️ Übungen (Bürotech) zu Kapitel 6

1. **Einordnen:** Sind diese Aufgaben supervised, unsupervised oder generativ?
   (a) Kunden nach Kaufverhalten in Gruppen teilen, (b) den Umsatz für Q1/2024
   schätzen, (c) eine Textzusammenfassung des Berichts erzeugen.
2. **Schlüsseleinflussfaktoren:** Analysieren Sie `[DB-Marge %]` nach `Warengruppe`
   und `Branche`. Welcher Faktor treibt die Marge?
3. **Prognose:** Fügen Sie dem Liniendiagramm `Umsatz je Monat` eine Prognose hinzu
   und notieren Sie, warum sie hier mit Vorsicht zu genießen ist.
4. **Anomalie/Erzählung:** Aktivieren Sie die Anomalieerkennung bzw. eine
   *Smart Narrative* und prüfen Sie die Aussagen gegen die Rohzahlen.
5. **Profi-Frage:** Nennen Sie einen Grund, warum eine hübsche Prognose trotzdem
   falsch sein kann (Stichworte Overfitting, Drift, Datenqualität).

---

## 🔁 Wiederholung Kapitel 6

- **Reifegrade:** deskriptiv → diagnostisch → **prädiktiv** → präskriptiv. ML/KI hebt
  uns auf die letzten beiden Stufen.
- **Drei Modellfamilien:** **supervised** (mit Label: Regression/Klassifikation),
  **unsupervised** (ohne Label: Clustering/Anomalie), **generativ** (neue Inhalte).
- **Einfachster Anfang:** die **lineare Regression**.
- **KI in Power BI** auf drei Ebenen: Power Query, KI-Visuals (Key Influencers,
  Prognose, Q&A, Smart Narrative), Service/Azure (AutoML).
- **Garbage in, garbage out:** KI ersetzt kein sauberes Modell – sie baut darauf auf.
- **Korrelation ≠ Kausalität**, und jede KI-Aussage will gegengeprüft werden.

## ❓ Verständnisfragen zu Kapitel 6

1. Was unterscheidet **supervised** von **unsupervised** Learning?
2. Ist eine **Umsatzprognose** Regression oder Klassifikation – und warum?
3. Nennen Sie zwei KI-Funktionen, die in Power BI **ohne Code** nutzbar sind.
4. Warum ist eine Prognose auf **nur einem Jahr** Daten mit Vorsicht zu genießen?
5. Was heißt „Korrelation ist keine Kausalität" – mit einem Beispiel?

<details>
<summary>Lösungen</summary>

1. **Supervised** lernt aus Daten **mit bekannter Antwort** (Label) und sagt diese
   vorher; **unsupervised** bekommt **keine** Antwort und sucht selbst Muster/Gruppen.
2. **Regression** – das Ziel ist eine **Zahl** (erwarteter Umsatz), keine Kategorie.
3. z. B. **Schlüsseleinflussfaktoren**, **Prognose** im Liniendiagramm, **Q&A**,
   **Intelligente Erzählung**, **Zerlegungsbaum** (zwei genügen).
4. Es fehlt **Historie**: Saison- und Trendmuster lassen sich aus einem einzigen Jahr
   kaum verlässlich schätzen; das Modell rät im Grunde.
5. Zwei Größen können **gemeinsam** steigen, ohne dass eine die andere **verursacht**
   (z. B. Speiseeis- und Sonnenbrand­zahlen steigen im Sommer beide – Ursache ist die
   Hitze, nicht das Eis).

</details>
