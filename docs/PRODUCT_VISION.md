# Cevyn – Product Vision

## 1. Vision

Cevyn ist ein visual-first Visual-Analytics-Workspace. Kern ist die
verständliche, ausdrucksstarke und interaktive Visualisierung von Daten,
verbunden zu Dashboards, ohne dass jemand Code schreiben muss.

Cevyn ist keine breite Data-Plattform, keine ETL-Lösung und kein
Fabric-Klon. Datenaufbereitung, KI und später Machine Learning dienen
der visuellen Analyse und bleiben auf sie begrenzt. Apache ECharts wird
tief genutzt, ist aber nicht das Produktmodell.

```text
Data → Understand → Explore → Visualize → Dashboard → Share
```

## 2. Prinzipien

- **Visual First:** Charts und Dashboards sind das Zentrum. Verstehen,
  Explore und KI münden in dieselben Visuals.
- **Einfaches bleibt einfach:** Fortgeschrittenes erscheint erst, wenn
  es gebraucht wird. Gute Interaktion und wenig Komplexität gehen vor
  einer breiten Feature-Liste.
- **Ein Modell für alle Wege:** Von Hand bauen, Ask Cevyn und Explore
  arbeiten auf denselben Datensätzen, Feldern, Visuals und Aktionen.
- **Direkt bearbeiten:** Ziehen für Beziehungen (Feld → Slot), Controls
  für Werte und Einstellungen.
- **Wiederverwendbar:** Ein berechnetes Feld oder eine Kennzahl gilt in
  allen Visuals und Analysen.
- **Die Daten bleiben im Mittelpunkt:** Gestaltung und Animation stützen
  die Analyse und überlagern sie nicht.

## 3. Drei Wege, eine Engine

- **Von Hand:** Felder in Slots ziehen, Typ wählen, gestalten.
- **Ask Cevyn:** natürliche Sprache wird zu Aktionen im Modell von
  Cevyn, nachvollziehbar und editierbar; die KI schreibt nie direkt
  ECharts-Code.
- **Explore:** Python erzeugt Kandidaten für Erkenntnisse, die KI
  priorisiert und erklärt, Cevyn zeigt sie als Visuals.

Alle drei teilen einen Projektzustand und dieselben Aktionen.

## 4. Daten für die visuelle Analyse

Bewusst begrenzt: Daten sollen verständlich und darstellbar werden.

- **Verstehen:** Datentabelle, physische und semantische Typen,
  Feldrollen mit Override.
- **Profiling:** deterministisch im Backend (Anzahl, Fehlwerte,
  eindeutige Werte, Min/Max, Mittel, Verteilung, Häufigkeiten); die KI
  erklärt und priorisiert, rechnet aber nicht.
- **Qualität:** Fehlwerte, Duplikate, ungültige Werte, Typumwandlung.
- **Leichte Operationen:** Filtern, Sortieren, Gruppieren, Aggregieren.
- **Berechnete Felder** (Zeilenebene) als strukturierter Ausdruck:
  Zahl, Text, Datum, Bedingung, Typumwandlung. **Kennzahlen** sind
  Aggregationen (`SUM Revenue`, `COUNT DISTINCT Customer`) und überall
  wiederverwendbar.

Rohdaten müssen nicht schon die Form haben, die ein Visual braucht. Der
kanonische Fall sind Fußballdaten:

```text
Home Goals + ":" + Away Goals → Result
→ Count by Result → Sort descending → Bar chart
1:0  142 · 2:1  113 · 0:0  91 · 1:1  87
```

## 5. Visuals und Dashboards

- **Heute:** Bar, Line, Pie, Donut, Scatter und die Card.
- **Später:** Table, Text, Bild, Filter und Slicer; weitere Charts nach
  Bedarf (Area, Heatmap, Boxplot, Treemap, Sankey, Radar, Maps).
  Ausdrucksstarke Konfiguration geht vor der Zahl der Charttypen.
- **Dashboards:** mehrere Visuals auf einer Page, verbunden durch
  Datenauswahl, später Filter, Drill-down, Zoom und gemeinsame Controls.

## 6. Teilen

- **Speichern:** eine `.cevyn`-Datei mit dem Projektzustand (Datensätze,
  berechnete Felder, Kennzahlen, Visuals, Page, Filter), zuerst JSON,
  später ein Container mit Parquet und Assets.
- **Export:** PNG, SVG, PDF, CSV, interaktives HTML.
- **Veröffentlichen:** Links, veröffentlichte Dashboards, später
  Zusammenarbeit und Rechte.
- **Machine Learning** bleibt eine Erweiterung: Prognosen, Cluster und
  Anomalien fließen in Visuals zurück; Cevyn wird kein ML-Studio.

## 7. MVP

Der erste echte MVP schafft mindestens diesen Ablauf:

```text
Upload Dataset → Understand Data → Review Types and Profile
→ Filter / Aggregate → Create Visualizations → Arrange Dashboard
→ Use Shared Filters and Selection → Save Project → Reopen Project
```

Ziel ist nicht die Zahl der Features, sondern ein vollständiger,
verständlicher und wiederholbarer Ablauf.
