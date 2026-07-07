/**
 * Lernzielkontrolle "Power BI Schulung" – Generator für Google Forms.
 *
 * Erzeugt automatisch ein benotetes Quiz (Google Forms) mit allen Fragen,
 * Antwortoptionen, richtigen Lösungen und Punkten – gegliedert nach Kapiteln.
 *
 * NUTZUNG (einmalig, ca. 1 Minute):
 *   1. https://script.google.com  öffnen  →  "Neues Projekt".
 *   2. Den gesamten Inhalt dieser Datei in den Editor kopieren (alten Code ersetzen).
 *   3. Oben die Funktion  "erzeugeLernzielkontrolle"  wählen  →  "Ausführen".
 *   4. Beim ersten Lauf die Berechtigung bestätigen (Google fragt einmalig nach).
 *   5. Im Ausführungsprotokoll erscheint der Bearbeitungs-Link zum fertigen Formular.
 *
 * Das Ergebnis ist ein vollwertiges Quiz: richtige Antworten sind hinterlegt,
 * die Antwortreihenfolge wird pro Frage zufällig gemischt.
 */

// ---------------------------------------------------------------------------
// FRAGENKATALOG  (correct = Index der richtigen Antwort, 0-basiert)
// ---------------------------------------------------------------------------
var QUIZ = {
  title: "Lernzielkontrolle – Power BI Schulung",
  description:
    "Von den Rohdaten zum Modell und weiter zu Visualisierung, KI & Copilot. " +
    "Pro Frage ist genau eine Antwort richtig. Viel Erfolg!",
  pointsPerQuestion: 1,
  sections: [
    {
      title: "Kapitel 0 · Grundlagen",
      questions: [
        {
          q: "In welchem der drei Bausteine von Power BI werden die Daten bereinigt?",
          options: ["Power Query", "Datenmodell", "Berichtsansicht", "Im DAX-Editor"],
          correct: 0
        },
        {
          q: "Was beschreibt den Unterschied zwischen M und DAX korrekt?",
          options: [
            "M bereitet Daten vor dem Laden auf, DAX wertet sie nach dem Laden zur Anzeigezeit aus",
            "DAX bereitet Daten vor dem Laden auf, M wertet sie danach aus",
            "Beide laufen ausschließlich beim Aktualisieren",
            "M ist für Diagramme, DAX für den Import zuständig"
          ],
          correct: 0
        },
        {
          q: "Wie lautet der typische Power-BI-Workflow in der richtigen Reihenfolge?",
          options: [
            "Einlesen → Transformieren → Modellieren → Visualisieren",
            "Modellieren → Einlesen → Visualisieren → Transformieren",
            "Transformieren → Visualisieren → Einlesen → Modellieren",
            "Visualisieren → Modellieren → Transformieren → Einlesen"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 1 · Daten einlesen",
      questions: [
        {
          q: "Warum klickt man bei „Aus Ordner“ zuerst auf „Daten transformieren“ statt auf „Kombinieren“?",
          options: [
            "Um zuerst zu filtern und Fremddateien auszuschließen",
            "Weil „Kombinieren“ die Daten unwiderruflich löscht",
            "Um die Codierung auf ANSI umzustellen",
            "Weil „Kombinieren“ nur mit Excel-Dateien funktioniert"
          ],
          correct: 0
        },
        {
          q: "Welcher Verbindungsmodus ist im Controlling der Standard?",
          options: ["Import", "DirectQuery", "Live Connection", "Composite Model"],
          correct: 0
        },
        {
          q: "Der Wert „2.296,72“ wird nur dann korrekt als Zahl erkannt, wenn …",
          options: [
            "… das richtige Gebietsschema (Deutsch) gesetzt ist",
            "… die Datei als XML vorliegt",
            "… DirectQuery verwendet wird",
            "… die Spalte als Text typisiert bleibt"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 2 · Daten transformieren",
      questions: [
        {
          q: "Welcher eine Befehl macht eine breite Plantabelle (Spalten Jan … Dez) modellfähig?",
          options: [
            "Andere Spalten entpivotieren (Unpivot)",
            "Spalten zusammenführen (Merge Columns)",
            "Erste Zeile als Überschrift verwenden",
            "Duplikate entfernen"
          ],
          correct: 0
        },
        {
          q: "Warum sollte man Textspalten erst bereinigen und dann den Datentyp setzen?",
          options: [
            "Weil ein Leerzeichen oder falsches Format die Typumwandlung sonst zum Fehler kippt",
            "Weil sich Datentypen später nicht mehr ändern lassen",
            "Weil Trim nur auf Zahlenspalten wirkt",
            "Weil sonst das Query Folding startet"
          ],
          correct: 0
        },
        {
          q: "Wozu dient „try … otherwise“ in Power Query?",
          options: [
            "Als Sicherheitsnetz, um z. B. gemischte Datumsformate abzufangen",
            "Um Spalten zu duplizieren",
            "Um Beziehungen im Modell anzulegen",
            "Um Measures zu formatieren"
          ],
          correct: 0
        },
        {
          q: "Was ist der Unterschied zwischen Anfügen (Append) und Zusammenführen (Merge)?",
          options: [
            "Anfügen stapelt Tabellen untereinander (gleiche Struktur), Zusammenführen dockt über einen Schlüssel nebeneinander an",
            "Anfügen braucht einen Schlüssel, Zusammenführen nicht",
            "Beide erzeugen immer eine flache Riesentabelle",
            "Anfügen ist nur bei Datenbanken möglich"
          ],
          correct: 0
        },
        {
          q: "Mit welchem Join findet man gezielt Bestellungen, deren Schlüssel in den Stammdaten fehlt?",
          options: ["Linker Anti-Join", "Innerer Join", "Voller äußerer Join", "Rechter äußerer Join"],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 3 · Datenmodell",
      questions: [
        {
          q: "In einer 1:n-Beziehung – welche Tabelle ist die „1“-Seite?",
          options: [
            "Die Dimensionstabelle",
            "Die Faktentabelle",
            "Immer die Kalendertabelle",
            "Die Measure-Tabelle"
          ],
          correct: 0
        },
        {
          q: "Warum muss man eine Datumstabelle „als Datumstabelle markieren“?",
          options: [
            "Damit Time Intelligence (z. B. Vorjahresvergleich) verlässlich funktioniert",
            "Damit sie im Bericht automatisch ausgeblendet wird",
            "Damit das Query Folding aktiv bleibt",
            "Damit Measures von selbst entstehen"
          ],
          correct: 0
        },
        {
          q: "Monatsnamen werden falsch sortiert (April vor Januar). Wie behebt man das?",
          options: [
            "Spalte „Nach Spalte sortieren“ auf die Monatsnummer setzen",
            "Die Spalte in den Typ Text umwandeln",
            "Eine bidirektionale Beziehung anlegen",
            "Die Datumstabelle löschen und neu importieren"
          ],
          correct: 0
        },
        {
          q: "Wann verwendet man ein Measure statt einer berechneten Spalte?",
          options: [
            "Für Aggregationen – es rechnet im Filterkontext und kostet keinen Speicher",
            "Für zeilenfeste Eigenschaften einer einzelnen Zeile",
            "Immer, wenn Text verarbeitet wird",
            "Nur direkt beim Import"
          ],
          correct: 0
        },
        {
          q: "Warum nutzt man DIVIDE statt des Schrägstrichs „/“?",
          options: [
            "DIVIDE liefert bei Division durch 0 sauber leer statt eines Fehlers",
            "DIVIDE rechnet auch mit Textwerten",
            "„/“ funktioniert in DAX gar nicht",
            "DIVIDE erzeugt automatisch eine Beziehung"
          ],
          correct: 0
        },
        {
          q: "Wie verbindet man eine Plan- und eine Ist-Tabelle sauber?",
          options: [
            "Über konforme Dimensionen (beide an dieselbe Datum-/Produkt-Dimension)",
            "Direkt per Beziehung zwischen Plan- und Ist-Tabelle",
            "Per Merge zu einer einzigen flachen Tabelle",
            "Gar nicht – Plan und Ist lassen sich nicht verbinden"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 4 · Abschluss",
      questions: [
        {
          q: "Wann gilt ein Datenmodell als „fertig“?",
          options: [
            "Wenn die Zahlen stimmen, nachvollziehbar und morgen automatisch aktualisierbar sind",
            "Sobald die ersten Zahlen im Visual erscheinen",
            "Wenn alle Rohspalten importiert wurden",
            "Wenn mindestens eine bidirektionale Beziehung besteht"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 5 · Visualisierung",
      questions: [
        {
          q: "Welches Skalenniveau hat die Variable „Region“?",
          options: ["Nominal", "Ordinal", "Metrisch", "Verhältnisskaliert"],
          correct: 0
        },
        {
          q: "Warum darf man den Monatsnamen nicht wie eine nominale Variable behandeln?",
          options: [
            "Weil er eine Reihenfolge hat (ordinal) und sonst alphabetisch sortiert wird",
            "Weil er metrisch ist und summiert werden muss",
            "Weil er gar keine Bedeutung trägt",
            "Weil er immer als Zahl gespeichert wird"
          ],
          correct: 0
        },
        {
          q: "Welcher Diagrammtyp eignet sich am besten für den Umsatzverlauf über das Jahr?",
          options: ["Liniendiagramm", "Tortendiagramm", "3D-Säulendiagramm", "Einzelne KPI-Karte"],
          correct: 0
        },
        {
          q: "Wie lautet das Grundrezept für den Aufbau eines Visuals?",
          options: [
            "Dimension auf die Achse/Legende, Measure in die Werte",
            "Measure auf die Achse, Dimension in die Werte",
            "Ausschließlich Measures verwenden",
            "Ausschließlich Dimensionen verwenden"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 6 · Machine Learning & KI",
      questions: [
        {
          q: "Was unterscheidet supervised von unsupervised Learning?",
          options: [
            "Supervised lernt aus Daten mit bekannter Antwort (Label), unsupervised sucht selbst Muster",
            "Unsupervised braucht immer ein Label, supervised nicht",
            "Supervised erzeugt ausschließlich Bilder",
            "Es gibt keinen inhaltlichen Unterschied"
          ],
          correct: 0
        },
        {
          q: "Eine Umsatzprognose ist ein Beispiel für …",
          options: [
            "Regression (die Zielgröße ist eine Zahl)",
            "Klassifikation (die Zielgröße ist eine Kategorie)",
            "Clustering",
            "Generative KI"
          ],
          correct: 0
        },
        {
          q: "Welche KI-Funktion ist in Power BI ohne Code nutzbar?",
          options: [
            "Schlüsseleinflussfaktoren, Prognose oder Q&A",
            "Nur über eigene Python-Skripte",
            "Nur im Datenmodell per DAX",
            "Gar keine – KI erfordert immer Code"
          ],
          correct: 0
        },
        {
          q: "Was besagt „Korrelation ist keine Kausalität“?",
          options: [
            "Zwei Größen können gemeinsam steigen, ohne dass eine die andere verursacht",
            "Zwei Größen hängen niemals zusammen",
            "Kausalität lässt sich immer eindeutig beweisen",
            "Korrelation ist grundsätzlich ein Rechenfehler"
          ],
          correct: 0
        }
      ]
    },
    {
      title: "Kapitel 7 · Copilot & Datenanalyse",
      questions: [
        {
          q: "Was macht aus einem reinen LLM einen Agenten?",
          options: [
            "Werkzeuge, ein Ziel und eine Schleife – er kann handeln",
            "Ein größerer Bildschirm",
            "Mehr Trainingsdaten allein",
            "Eine Beziehung im Datenmodell"
          ],
          correct: 0
        },
        {
          q: "Wozu dient RAG (Retrieval Augmented Generation)?",
          options: [
            "Relevante Daten/Feldnamen aktiv in den Kontext laden, damit das Modell auf Fakten antwortet",
            "Das Modell schneller zu trainieren",
            "Diagramme zu formatieren",
            "Beziehungen automatisch anzulegen"
          ],
          correct: 0
        },
        {
          q: "Was beschreibt „Function Calling“?",
          options: [
            "Das Modell nutzt Werkzeuge – es schlägt einen Aufruf vor, die App führt ihn aus",
            "Das Modell ruft den Nutzer telefonisch an",
            "Eine spezielle DAX-Funktion",
            "Das Löschen von Spalten in Power Query"
          ],
          correct: 0
        },
        {
          q: "Warum profitiert Copilot in Power BI von einem sauber benannten Modell?",
          options: [
            "Copilot liest Feld-/Tabellennamen als Kontext; sprechende Namen versteht es direkt",
            "Weil Copilot nur mit englischen Namen arbeitet",
            "Weil kurze Namen die Dateigröße verkleinern",
            "Namen spielen für Copilot keine Rolle"
          ],
          correct: 0
        }
      ]
    }
  ]
};

// ---------------------------------------------------------------------------
// GENERATOR  (nichts weiter anpassen nötig)
// ---------------------------------------------------------------------------
function erzeugeLernzielkontrolle() {
  var form = FormApp.create(QUIZ.title);
  form.setDescription(QUIZ.description);
  form.setIsQuiz(true);
  form.setProgressBar(true);

  var gesamtPunkte = 0;

  QUIZ.sections.forEach(function (section) {
    form.addSectionHeaderItem().setTitle(section.title);

    section.questions.forEach(function (frage) {
      var item = form.addMultipleChoiceItem();
      var punkte = frage.points || QUIZ.pointsPerQuestion;
      gesamtPunkte += punkte;

      var choices = frage.options.map(function (text, i) {
        return item.createChoice(text, i === frage.correct);
      });

      shuffle(choices); // Antwortreihenfolge pro Frage zufällig mischen

      item.setTitle(frage.q).setChoices(choices).setPoints(punkte).setRequired(true);
    });
  });

  Logger.log("Fertig! Formular erstellt mit " + gesamtPunkte + " Punkten.");
  Logger.log("Bearbeiten:  " + form.getEditUrl());
  Logger.log("Teilen:      " + form.getPublishedUrl());
}

// Fisher-Yates-Shuffle
function shuffle(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = array[i];
    array[i] = array[j];
    array[j] = tmp;
  }
  return array;
}
