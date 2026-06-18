#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Erzeugt die beiden Schulungs-Datensaetze (Demo "Velora" + Uebung "Buerotech").
Deterministisch (fester Seed) -> reproduzierbar. Bewusst eingebaute "typische
Probleme": deutsches Datums-/Zahlenformat, Semikolon-Trennzeichen, gemischte
Gross-/Kleinschreibung + Leerzeichen in Kategorien, fehlende Werte, eine
Dublette, ein paar abweichende ISO-Datumszeilen, Pivot-Layout im Plan.
"""
import csv, os, random
from datetime import date, timedelta

random.seed(20260618)
BASE = os.path.dirname(os.path.abspath(__file__))


def de_num(x, dezimal=2):
    """1299.0 -> '1.299,00' (deutsches Format mit Tausenderpunkt, Komma)."""
    s = f"{x:,.{dezimal}f}"            # 1,299.00
    return s.replace(",", "#").replace(".", ",").replace("#", ".")


def de_date(d):
    return d.strftime("%d.%m.%Y")      # 15.03.2023


def write_csv(path, header, rows):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(header)
        w.writerows(rows)


def rand_date(year):
    start = date(year, 1, 1)
    return start + timedelta(days=random.randint(0, 364))


# ---------------------------------------------------------------------------
# DEMO-DATENSATZ "Velora GmbH" (Fahrrad-Grosshandel, Vertriebscontrolling)
# ---------------------------------------------------------------------------
VELORA = os.path.join(BASE, "velora")

# Produkte (mit ABSICHTLICH gemischter Schreibweise der Kategorie)
produkte = [
    ("P-1001", 'Trekkingrad Aventura 28"', "Fahrrad",  420.00),
    ("P-1002", "E-Bike CityFlow",          "E-Bike",  1180.00),
    ("P-1003", "Rennrad Velocita",         "fahrrad",  760.00),   # klein
    ("P-1004", "Mountainbike RockLine",    "Fahrrad",  540.00),
    ("P-1005", "Fahrradhelm AeroSafe",     "Zubehör",   18.50),
    ("P-1006", "Satteltasche TourPack",    "zubehör ",   9.90),   # klein + Leerzeichen
    ("P-1007", "Fahrradschloss SecureMax", "ZUBEHÖR",   14.00),   # GROSS
    ("P-1008", "E-Bike UrbanGlide",        "E-Bike",  1390.00),
    ("P-1009", "Kinderrad MiniRider",      "Fahrrad",  160.00),
    ("P-1010", "LED-Lichtset NightRide",   "Zubehör",    7.50),
]
write_csv(os.path.join(VELORA, "Produkte.csv"),
          ["ProduktNr", "Bezeichnung", "Kategorie", "Einkaufspreis"],
          [(p[0], p[1], p[2], de_num(p[3])) for p in produkte])

# Kunden
kunden = [
    ("K-001", "Radwelt München GmbH",   "München",    "80331", "DE", "Filialist"),
    ("K-002", "CycleStore Hamburg",     "Hamburg",    "20095", "DE", "Filialist"),
    ("K-003", "Bike & Co Leipzig",      "Leipzig",    "04109", "DE", "Fachhandel"),
    ("K-004", "VeloPoint Köln",         "Köln",       "50667", "DE", "Fachhandel"),
    ("K-005", "Drahtesel Wien",         "Wien",       "1010",  "AT", "Fachhandel"),
    ("K-006", "PedalProfi Zürich",      "Zürich",     "8001",  "CH", "Filialist"),
    ("K-007", "Sport Müller Dresden",   "Dresden",    "01067", "DE", "Fachhandel"),
    ("K-008", "RadDiscount Berlin",     "Berlin",     "10115", "DE", "Discounter"),
    ("K-009", "Zweirad Stuttgart",      "Stuttgart",  "70173", "DE", "Fachhandel"),
    ("K-010", "BikeMarkt Salzburg",     "Salzburg",   "5020",  "AT", "Filialist"),
]
write_csv(os.path.join(VELORA, "Kunden.csv"),
          ["KundenNr", "Kunde", "Ort", "PLZ", "Land", "Segment"], kunden)

# Bestellungen pro Vertriebsregion (gleiche Struktur -> spaeter "Aus Ordner")
regionen = {
    "Nord": ["K-002", "K-008"],
    "Sued": ["K-001", "K-006", "K-010"],
    "Ost":  ["K-003", "K-005", "K-007"],
    "West": ["K-004", "K-009"],
}
bestellnr = 50000
alle_bestellungen = []  # fuer Dubletten-/Pruefzwecke
for region, region_kunden in regionen.items():
    rows = []
    for _ in range(random.randint(28, 38)):
        bestellnr += 1
        p = random.choice(produkte)
        listenpreis = round(p[3] * random.uniform(1.35, 1.75), 2)  # Marge
        menge = random.randint(1, 25) if p[2].strip().lower() == "zubehör" else random.randint(1, 6)
        rabatt = random.choice(["", "", "", "0,05", "0,10", "0,15"])
        d = rand_date(2023)
        rows.append([
            f"B-{bestellnr}", de_date(d), random.choice(region_kunden),
            p[0], menge, de_num(listenpreis), rabatt,
        ])
    # ein paar ISO-Datumszeilen einschmuggeln (Format-Inkonsistenz)
    for r in random.sample(rows, k=2):
        d = date(2023, random.randint(1, 12), random.randint(1, 28))
        r[1] = d.strftime("%Y-%m-%d")
    # eine fehlende ProduktNr (Datenluecke)
    random.choice(rows)[3] = ""
    alle_bestellungen.extend([region] + r for r in rows)
    write_csv(os.path.join(VELORA, f"Bestellungen_{region}.csv"),
              ["BestellNr", "Datum", "KundenNr", "ProduktNr", "Menge", "Einzelpreis", "Rabatt"],
              rows)

# Eine exakte Dublette in Region Nord anhaengen (Remove-Duplicates-Lehrbeispiel)
nord_path = os.path.join(VELORA, "Bestellungen_Nord.csv")
with open(nord_path, "r", encoding="utf-8") as f:
    nord_lines = f.read().splitlines()
with open(nord_path, "a", encoding="utf-8") as f:
    f.write("\n" + nord_lines[1])  # erste Datenzeile noch einmal

# Umsatzplan 2023 im PIVOT-Layout (Monate als Spalten) + Titel-/Summenzeilen
monate = ["Jan", "Feb", "Mrz", "Apr", "Mai", "Jun",
          "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
plan_kat = {"Fahrrad": 95000, "E-Bike": 140000, "Zubehör": 22000}
plan_rows = []
plan_rows.append(["Velora GmbH – Umsatzplan 2023 (in EUR)"] + [""] * 12)
plan_rows.append([""] * 13)
plan_rows.append(["Kategorie"] + monate)
summe = [0] * 12
for kat, basis in plan_kat.items():
    werte = []
    for i in range(12):
        saison = 1.0 + 0.25 * (1 if i in (3, 4, 5, 6) else -0.15)
        v = round(basis * saison * random.uniform(0.9, 1.1), -2)
        werte.append(v)
        summe[i] += v
    plan_rows.append([kat] + [de_num(v, 0) for v in werte])
plan_rows.append(["Summe"] + [de_num(v, 0) for v in summe])
with open(os.path.join(VELORA, "Umsatzplan_2023.csv"), "w", newline="", encoding="utf-8") as f:
    csv.writer(f, delimiter=";").writerows(plan_rows)


# ---------------------------------------------------------------------------
# UEBUNGS-DATENSATZ "Buerotech GmbH" (Bueromaterial-Haendler) - parallele Struktur
# ---------------------------------------------------------------------------
BUERO = os.path.join(BASE, "buerotech")

artikel = [
    ("A-200", "Druckerpapier A4 80g",   "Papier",        3.20),
    ("A-201", "Notizbuch A5 kariert",   "papier ",       2.10),   # klein + Leerzeichen
    ("A-202", "Kugelschreiber 10er",    "Schreibgeräte", 4.50),
    ("A-203", "Textmarker 4er Set",     "SCHREIBGERÄTE", 3.80),   # GROSS
    ("A-204", "Laserdrucker LX-300",    "Technik",     189.00),
    ("A-205", "Toner schwarz LX",       "technik",      69.00),   # klein
    ("A-206", "Aktenordner breit",      "Ordnung",       1.95),
    ("A-207", "Locher Metall",          "Ordnung",       7.40),
    ("A-208", "Monitor 24 Zoll",        "Technik",     129.00),
    ("A-209", "Schreibtischlampe LED",  "Technik",      24.90),
]
write_csv(os.path.join(BUERO, "Artikel.csv"),
          ["ArtikelNr", "Artikelbezeichnung", "Warengruppe", "Einkaufspreis"],
          [(a[0], a[1], a[2], de_num(a[3])) for a in artikel])

kunden_b = [
    ("F-01", "Kanzlei Weber & Partner", "Frankfurt", "60311", "DE", "Dienstleistung"),
    ("F-02", "Stadtverwaltung Bonn",    "Bonn",      "53111", "DE", "Öffentlich"),
    ("F-03", "TechStart UG",            "Berlin",    "10178", "DE", "IT"),
    ("F-04", "Praxis Dr. Schmidt",      "Hamburg",   "20144", "DE", "Gesundheit"),
    ("F-05", "Bauplan AG",              "Linz",      "4020",  "AT", "Bau"),
    ("F-06", "Consulting Group Basel",  "Basel",     "4051",  "CH", "Dienstleistung"),
    ("F-07", "Schule am Park",          "Dortmund",  "44135", "DE", "Öffentlich"),
    ("F-08", "Logistik Nord GmbH",      "Bremen",    "28195", "DE", "Logistik"),
]
write_csv(os.path.join(BUERO, "Kunden.csv"),
          ["KundenNr", "Firma", "Ort", "PLZ", "Land", "Branche"], kunden_b)

quartale = {
    "Q1": (date(2023, 1, 1),  date(2023, 3, 31)),
    "Q2": (date(2023, 4, 1),  date(2023, 6, 30)),
    "Q3": (date(2023, 7, 1),  date(2023, 9, 30)),
    "Q4": (date(2023, 10, 1), date(2023, 12, 31)),
}
auftragnr = 7000
for q, (start, ende) in quartale.items():
    spanne = (ende - start).days
    rows = []
    for _ in range(random.randint(22, 30)):
        auftragnr += 1
        a = random.choice(artikel)
        listenpreis = round(a[3] * random.uniform(1.40, 1.80), 2)
        menge = random.randint(1, 50) if a[3] < 10 else random.randint(1, 8)
        rabatt = random.choice(["", "", "", "0,03", "0,08", "0,12"])
        d = start + timedelta(days=random.randint(0, spanne))
        rows.append([
            f"AU-{auftragnr}", de_date(d), random.choice([k[0] for k in kunden_b]),
            a[0], menge, de_num(listenpreis), rabatt,
        ])
    for r in random.sample(rows, k=1):
        r[1] = r[1].replace(".", "/")  # ein abweichendes Datumsformat 15/03/2023
    random.choice(rows)[3] = ""        # fehlende ArtikelNr
    write_csv(os.path.join(BUERO, f"Auftraege_{q}.csv"),
              ["AuftragNr", "Datum", "KundenNr", "ArtikelNr", "Menge", "Listenpreis", "Rabatt"],
              rows)

plan_wg = {"Papier": 8000, "Schreibgeräte": 5000, "Technik": 30000, "Ordnung": 4000}
plan_rows_b = [["Buerotech GmbH – Umsatzplan 2023 (in EUR)"] + [""] * 12, [""] * 13,
               ["Warengruppe"] + monate]
summe_b = [0] * 12
for wg, basis in plan_wg.items():
    werte = [round(basis * random.uniform(0.85, 1.15), -2) for _ in range(12)]
    for i, v in enumerate(werte):
        summe_b[i] += v
    plan_rows_b.append([wg] + [de_num(v, 0) for v in werte])
plan_rows_b.append(["Summe"] + [de_num(v, 0) for v in summe_b])
with open(os.path.join(BUERO, "Umsatzplan_2023.csv"), "w", newline="", encoding="utf-8") as f:
    csv.writer(f, delimiter=";").writerows(plan_rows_b)

print("Fertig. Dateien erzeugt unter:", BASE)
for root, _, files in os.walk(BASE):
    for fn in sorted(files):
        if fn.endswith(".csv"):
            print("  ", os.path.relpath(os.path.join(root, fn), BASE))
