# Lösungsanhang – Übungsdatensatz Bürotech

> Für den Trainer / zur Selbstkontrolle. Die Übungen sind **bewusst parallel** zur
> Velora-Demo aufgebaut; hier die ausgearbeiteten Lösungswege und die typischen
> Stolperstellen.

---

## Kapitel 1 – Aufträge einlesen

- **Aus Ordner** `daten/buerotech/` → Spalte `Name` **Textfilter „beginnt mit
  Auftraege"** → kombinieren. So bleiben `Artikel.csv`, `Kunden.csv`,
  `Umsatzplan_2023.csv` außen vor.
- Trennzeichen **Semikolon**, Codierung **UTF-8**.
- **Denksport-Lösung:** Im Dateinamen steckt das **Quartal** – das ist **redundant**
  zum `Datum` (Quartal lässt sich daraus ableiten). Anders als Veloras Region muss
  man es **nicht** behalten.

---

## Kapitel 2 – Aufträge transformieren

**Datum (drei Formate!).** Bürotech enthält `dd.MM.yyyy`, das ISO-Format **und** eine
Zeile `dd/MM/yyyy`. Robustes Parsen:

```m
try Date.FromText([Datum], [Format="dd.MM.yyyy", Culture="de-DE"])
otherwise try Date.FromText([Datum], [Format="dd/MM/yyyy", Culture="de-DE"])
otherwise Date.FromText([Datum])
```

**Zahlen/Rabatt.** `Listenpreis` als Dezimalzahl **(de-DE)**, `Menge` als ganze Zahl,
`Rabatt` leer → `0`, dann Dezimalzahl.

**Warengruppe vereinheitlichen.** `papier `, `SCHREIBGERÄTE`, `technik` →
**Kürzen → Bereinigen → Großschreibung in jedem Wort** ⇒ `Papier`, `Schreibgeräte`,
`Technik`.

**Fehlende ArtikelNr finden (Anti-Join).** Aufträge **mit Artikel zusammenführen →
Linker Anti** → übrig bleibt genau die Zeile ohne ArtikelNr. **Empfehlung:**
**behalten** und im Modell auf „Unbekannt" mappen, damit der Umsatz erhalten bleibt
(Begründung wie bei Velora).

**Plan entpivotieren.** Obere 2 Zeilen entfernen → erste Zeile als Überschrift →
`Summe`-Zeile herausfiltern → `Warengruppe` markieren → **Andere Spalten
entpivotieren** → `Attribut→Monat`, `Wert→Planumsatz`.

**Umsatz-Spalte.** `[Menge] * [Listenpreis] * (1 - [Rabatt])`.

---

## Kapitel 3 – Modell

**Beziehungen.** `Auftraege[ArtikelNr]→Artikel[ArtikelNr]` und
`Auftraege[KundenNr]→Kunden[KundenNr]`, je **1:n, einfach gerichtet**.

**Datumstabelle.** Wie Velora (M oder `CALENDARAUTO()`), **als Datumstabelle
markieren**, `Monatsname` **nach Monatsnummer sortieren**, mit `Auftraege[Datum]`
verbinden. Monat-Text im Plan über Mapping (`Jan→1 …`) an den Kalender anschließbar
machen.

**Measures.**
```dax
Umsatz = SUMX ( Auftraege, Auftraege[Menge] * Auftraege[Listenpreis] * (1 - Auftraege[Rabatt]) )
Einkaufswert = SUMX ( Auftraege, Auftraege[Menge] * RELATED ( Artikel[Einkaufspreis] ) )
Deckungsbeitrag = [Umsatz] - [Einkaufswert]
DB-Marge % = DIVIDE ( [Deckungsbeitrag], [Umsatz] )
Planumsatz = SUM ( Umsatzplan[Planumsatz] )
Abweichung = [Umsatz] - [Planumsatz]
Zielerreichung % = DIVIDE ( [Umsatz], [Planumsatz] )
```

**Aufräumen.** `ArtikelNr`/`KundenNr` ausblenden, `Umsatz`/`Deckungsbeitrag` als
Währung, `DB-Marge %`/`Zielerreichung %` als Prozent, `Ort`/`Land` als Geo.

**Profi-Aufgabe „Unbekannt"-Zeile.** In `Artikel` eine Zeile
`ArtikelNr = "Unbekannt", Artikelbezeichnung = "Unbekannt", Warengruppe = "Unbekannt"`
ergänzen (z. B. per **Anfügen** einer kleinen Hilfsabfrage) und in `Auftraege` die
leeren `ArtikelNr` durch `"Unbekannt"` ersetzen. Damit greift der Join, und der
Umsatz der betroffenen Zeile bleibt sichtbar.

---

## Erwartete Größenordnungen (grobe Plausibilität)

Damit der Trainer schnell sieht, ob die Teilnehmer richtig liegen:

- **Aufträge gesamt:** rund 100 Zeilen über 4 Quartale (eine je Quartal mit fehlender
  ArtikelNr; eine mit abweichendem Datumsformat).
- **Warengruppen nach Bereinigung:** genau **vier** (`Papier`, `Schreibgeräte`,
  `Technik`, `Ordnung`) – tauchen vorher fälschlich als 6–7 auf.
- **Plan (entpivotiert):** 4 Warengruppen × 12 Monate = **48 Zeilen**.

> 💡 **Merksatz für den Trainer:** *Wenn bei einem Teilnehmer plötzlich „6
> Warengruppen" oder „Umsatz × 1000" steht, ist fast immer die **Schreibweise** bzw.
> das **Gebietsschema** schuld – die zwei häufigsten realen Fehler.*
