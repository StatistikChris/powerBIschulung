# Kapitel 7 – Copilot und Arbeiten in der Datenanalyse

> Generative KI (Kapitel 6) hat einen Namen im Microsoft-Alltag: **Copilot**. Bevor
> wir Knöpfe drücken, klären wir die Begriffe – **LLM**, **Agent**,
> **Agentenworkflow** – und **was ein Agent an Kontext braucht**, um überhaupt sinnvoll
> zu arbeiten. Denn Copilot ist nur so gut wie das Modell und der Kontext, den man ihm
> gibt. Damit schließt sich der Kreis zum sauberen Datenmodell aus Teil 1.

---

## 7.1 LLM, Agent und Agentenworkflow – wo ist der Unterschied?

Die drei Begriffe werden ständig verwechselt. Sie bauen aufeinander auf:

| Begriff | Was es ist | Kann es allein handeln? | Bild |
|---|---|---|---|
| **LLM** | ein **Sprachmodell** – sagt das nächste Wort vorher, erzeugt Text | **nein**, es redet nur | ein sehr belesener Praktikant, der nur reden darf |
| **Agent** | LLM **+ Werkzeuge + Ziel + Schleife** | **ja**, es kann Schritte tun | derselbe Praktikant, jetzt mit Telefon, Tabellenzugriff und Auftrag |
| **Agenten­workflow** | mehrere Schritte/Agenten **orchestriert** | ja, geregelt/wiederholbar | ein ganzes Team mit Ablaufplan |

- Ein **LLM** (Large Language Model) ist der Motor: Es bekommt Text und erzeugt Text.
  Von sich aus kann es **nichts abfragen und nichts ausführen** – es „weiß" nur, was in
  seinem Training und im aktuellen Kontext steht.
- Ein **Agent** entsteht, wenn man das LLM mit **Werkzeugen** (Function Calling, s. u.),
  einem **Ziel** und einer **Schleife** („denke → handle → prüfe → wiederhole")
  ausstattet. Jetzt kann es eine Datenbank abfragen, ein Measure schreiben, ein Visual
  bauen.
- Ein **Agentenworkflow** verkettet mehrere solcher Schritte zu einem **planbaren
  Ablauf** – z. B. „Daten holen → bereinigen → Bericht bauen → zusammenfassen". Das ist
  weniger Zauber, mehr Fließband.

> 💡 **Merksatz:** *Ein LLM redet, ein Agent handelt, ein Workflow organisiert. Copilot
> ist ein Agent – ein LLM, dem Microsoft Werkzeuge und Kontext an die Hand gegeben hat.*

---

## 7.2 Kontext und LLMs – ein Agent braucht Kontext

Ein LLM hat kein Gedächtnis an *Ihre* Firma und keinen Zugriff auf *Ihre* Zahlen –
außer dem, was man ihm im Moment der Frage mitgibt. Dieses „Mitgeben" heißt **Kontext**,
und er setzt sich aus mehreren Bausteinen zusammen:

| Baustein | Wer setzt ihn? | Rolle | Beispiel bei Copilot |
|---|---|---|---|
| **System Prompt** | Betreiber (Microsoft) | Rolle, Grundregeln, Rahmen | „Du bist ein hilfreicher Analyse-Assistent in Power BI." |
| **Developer Prompt** | Entwickler/App | technische Anweisungen, Werkzeuge | „Nutze diese Measures; antworte in DAX." |
| **User Prompt** | **Sie** | die konkrete Aufgabe | „Zeig mir Umsatz je Region 2023." |
| **Function Calling** | Modell ruft, App führt aus | **Werkzeuge** benutzen | fragt das Datenmodell tatsächlich ab |
| **RAG** | App | **relevante Daten** dazuladen | holt Ihre Tabellen-/Feldnamen als Kontext |

- **System Prompt** – der oberste Rahmen: Wer bin ich, was darf ich, wie verhalte ich
  mich? Von Ihnen nicht sichtbar, aber immer da.
- **Developer Prompt** – anwendungsspezifische Anweisungen: welche Werkzeuge existieren,
  welches Format erwartet wird.
- **User Prompt** – **Ihre** Eingabe. Hier entscheidet **Prompt Engineering**: je klarer
  und konkreter die Frage, desto besser die Antwort.
- **Function Calling** – die Brücke vom Reden zum Handeln: Das Modell **schlägt vor**,
  ein Werkzeug aufzurufen (z. B. „frage das Datenmodell ab"), die Anwendung **führt es
  aus** und gibt das Ergebnis zurück. So kommt der Agent an echte Zahlen statt zu raten.
- **RAG** (*Retrieval Augmented Generation*) – statt zu hoffen, dass das Modell etwas
  „weiß", lädt man ihm die **relevanten Fakten aktiv dazu** (Ihre Feldnamen, Definitionen,
  Dokumente). Das Modell antwortet dann **auf Basis Ihrer Daten**, nicht aus dem Gedächtnis.

> 💡 **Merksatz:** *Ein LLM weiß nur, was im Kontext steht. Gute Antworten sind kein
> Glück, sondern die Folge von gutem Kontext – System-, Developer-, User-Prompt, plus
> Werkzeuge und dazugeladene Fakten.*

> 🚀 **Profi-Ausblick:** Dieselbe „Garbage in, garbage out"-Logik wie beim Datenmodell
> gilt beim Kontext. Zu viel irrelevanter Kontext verwässert die Antwort, zu wenig führt
> zu Halluzination. Wer Agenten in echten Analyse-Pipelines baut, verbringt die meiste
> Zeit nicht mit dem Modell, sondern mit **Kontext-Kuratierung**: Was gebe ich mit, was
> lasse ich weg, wie beschreibe ich meine Felder? Genau hier zahlt sich ein **sauber
> benanntes Datenmodell** (Kapitel 3–4) doppelt aus.

---

## 7.3 Copilot in der Praxis

Copilot ist die generative KI (Kapitel 6) als **Agent** eingebettet in die
Microsoft-Werkzeuge. Drei Orte sind fürs Controlling relevant:

**Copilot in Microsoft 365** (Word, Outlook, Teams, PowerPoint)
- E-Mails und Dokumente entwerfen, Besprechungen zusammenfassen, aus einem Word-Text
  eine Präsentation bauen. Der Alltagshelfer rund um den Bericht.

**Copilot in Excel**
- **Formeln erklären und erzeugen**, Daten **analysieren** und Trends benennen,
  **Muster** und Ausreißer vorschlagen, Formatierung und PivotTable-Vorschläge.
- Ideal für die **schnelle Vorprüfung**, bevor Daten überhaupt nach Power BI wandern.

**Copilot in Power BI**
- **Bericht automatisch entwerfen** – Copilot schlägt auf Basis des Modells eine
  ganze Berichtsseite vor.
- **Measures per Sprache** – „Erstelle ein Measure Deckungsbeitrag" → Copilot generiert
  den **DAX-Code**, den Sie prüfen und übernehmen.
- **Berichte zusammenfassen** (Smart Narrative), **Q&A** in natürlicher Sprache,
  das **Datenmodell beschreiben** lassen.

**Warum ein sauberes Modell hier entscheidet:** Copilot liest **Ihre Tabellen- und
Feldnamen** als Kontext (das ist RAG in der Praxis). Heißt die Spalte `Umsatz`, versteht
Copilot die Frage „Zeig mir den Umsatz". Heißt sie `Summe_Betrag_2`, rät es. **Der
Aufräum-Aufwand aus Kapitel 3–4 ist die Voraussetzung dafür, dass Copilot überhaupt
funktioniert.**

### 🛠️ Gemeinsam (Velora): Copilot ein Measure schreiben lassen

1. Copilot öffnen, Aufgabe: „Erstelle ein Measure **DB-Marge %** als Deckungsbeitrag
   geteilt durch Umsatz."
2. Den vorgeschlagenen DAX **lesen und prüfen**: Nutzt er `DIVIDE` (Kapitel 3!) statt
   „/"? Verweist er auf die richtigen Measures?
3. **Gegen eine Handrechnung** kontrollieren, bevor Sie übernehmen.
4. Danach Copilot bitten, die **Berichtsseite zusammenzufassen**, und den Text prüfen.

> 💡 **Merksatz:** *Copilot ist ein schneller Praktikant, kein Wirtschaftsprüfer. Er
> liefert einen Entwurf in Sekunden – **prüfen und verantworten müssen ihn Sie.***

> 🚀 **Profi-Ausblick:** In Unternehmen kommen **Governance** und **Datenschutz** dazu:
> Wer darf Copilot auf welche Daten loslassen? Wo werden Prompts verarbeitet? Copilot
> kann **halluzinieren** (plausibel klingende, falsche Aussagen) – deshalb braucht jede
> KI-Ausgabe eine **Nachvollziehbarkeitskette** zurück zu den Rohdaten. Und der stärkste
> Hebel für gute Copilot-Ergebnisse ist unspektakulär: **saubere, sprechende Namen,
> dokumentierte Measures, ein klares Sternschema.** Gute KI beginnt bei guten Daten.

---

## ✏️ Übungen (Bürotech) zu Kapitel 7

1. **Begriffe:** Erklären Sie in je einem Satz den Unterschied zwischen **LLM**,
   **Agent** und **Agentenworkflow**.
2. **Kontext:** Ordnen Sie zu – wer setzt **System Prompt**, **Developer Prompt** und
   **User Prompt**? Wozu dienen **Function Calling** und **RAG**?
3. **Copilot/DAX:** Lassen Sie (gedanklich oder real) ein Measure `Zielerreichung %`
   erzeugen und prüfen Sie es gegen Kapitel 3 (nutzt es `DIVIDE`?).
4. **Modellhygiene:** Warum liefert Copilot bei Bürotech bessere Ergebnisse, wenn die
   Spalte „Umsatz" heißt statt „Summe_Betrag_2"?
5. **Verantwortung:** Nennen Sie zwei Gründe, warum eine Copilot-Ausgabe **immer**
   gegengeprüft gehört.

---

## 🔁 Wiederholung Kapitel 7

- **LLM redet, Agent handelt, Workflow organisiert.** Copilot ist ein Agent.
- Ein Agent braucht **Kontext**: System-, Developer-, User-Prompt, dazu **Function
  Calling** (Werkzeuge nutzen) und **RAG** (relevante Daten dazuladen).
- **Ein LLM weiß nur, was im Kontext steht** – gute Antworten sind kuratierter Kontext.
- **Copilot** hilft in **M365**, **Excel** und **Power BI** (Bericht entwerfen, DAX
  generieren, zusammenfassen, Q&A).
- **Prüfen bleibt Pflicht:** Copilot ist ein Praktikant, kein Prüfer – Halluzinationen
  sind möglich.
- **Gute KI beginnt bei guten Daten:** sprechende Namen, dokumentierte Measures,
  sauberes Sternschema (Teil 1) sind die Voraussetzung.

## ❓ Verständnisfragen zu Kapitel 7

1. Was macht aus einem **LLM** einen **Agenten**?
2. Was ist der Unterschied zwischen **Function Calling** und **RAG**?
3. Ein LLM erfindet eine Kennzahl, die es nicht gibt. Wie nennt man das, und wie beugt
   man vor?
4. Warum profitiert Copilot in Power BI von einem **sauber benannten** Datenmodell?
5. Nennen Sie drei Einsatzorte von Copilot im Microsoft-Umfeld.

<details>
<summary>Lösungen</summary>

1. **Werkzeuge, ein Ziel und eine Schleife** – ein Agent kann handeln (Tools aufrufen,
   Schritte planen), ein reines LLM kann nur Text erzeugen.
2. **Function Calling** = das Modell **benutzt Werkzeuge** (z. B. eine Datenabfrage
   ausführen); **RAG** = der App **lädt relevante Daten/Dokumente in den Kontext**,
   damit das Modell auf Fakten statt aus dem Gedächtnis antwortet.
3. **Halluzination.** Vorbeugen durch besseren **Kontext** (RAG, klare Definitionen)
   und durch **konsequentes Gegenprüfen** der Ausgabe an den Rohdaten.
4. Copilot liest **Feld-/Tabellennamen als Kontext** (RAG). Sprechende Namen wie
   `Umsatz` versteht es direkt; kryptische wie `Summe_Betrag_2` führen zu Raten.
5. **Microsoft 365** (Word/Outlook/Teams/PowerPoint), **Excel**, **Power BI**.

</details>
