# Cevyn – Roadmap

## Zweck

Was als Nächstes kommt, kurz. Erledigtes steht in Git, PRs und
geschlossenen Issues; Punkte außerhalb der Planung sind Issues
(`DEVELOPMENT.md` §20). Status: Idee · geplant · in Arbeit · umgesetzt.

## Stand

Cevyn hat einen ersten vollständigen Stand: Datensätze laden und
profilieren, Charts und Cards auf einem Raster, Datenauswahl über
mehrere Visuals, Format-Panel, Dashboard-Stile und Ask Cevyn. Ziel ist
ein Alpha-Release für einen kleinen Kreis von Testern.

## Jetzt

**Umbau auf das Fundament** (in Arbeit): Modell, Format-Panel und Canvas
werden nach `FOUNDATION.md` neu aufgebaut, das alte Frontend läuft
daneben weiter. Reihenfolge und Inhalt der Slices: `FOUNDATION.md` 16.2.

Aktueller Slice: **14, Format-Panel** (in Arbeit): die Teile eines
Visuals und des Dashboards wählen und ihre Werte ändern.

- **Teil 1** (umgesetzt, #144): Form und Farben der App, die Teile eines
  Visuals wählen, Zahlen, Regler, Text, Schalter und Auswahllisten.
- **Teil 2** (als Nächstes, eigener PR): zurück auf Auto, Farbe, Füllung,
  Schatten, Positionsraster und das Dashboard. Plan: Beschreibung von
  #144.

## Danach: Alpha

In dieser Reihenfolge nach dem Umbau:

1. **Daten für Panel und Canvas:** ein geteilter Abfrage-Cache;
   abgeleitete Werte der echten Daten im Panel (Auto-Werte von Min/Max,
   Vorschau der Formate). Table und Tooltip nutzen ihn.
2. **Table:** dritte Art (`tables/`) neben Chart und Card; Spalten,
   Kopf, Zellen und Linien über die Bausteine.
3. **Tooltip-Felder:** frei wählbare Zusatzfelder mit Aggregation, über
   dieselbe Feldliste wie die Table; dieselbe Wahl bestimmt den Inhalt
   der Data Labels.
4. **Datasets:** der Workspace (Liste, Profil, Tabelle, Upload,
   Feldrollen) als eigenes Stück, mit der Tabellen-Komponente der Table.
5. **Dashboard-Einstellungen:** Dokumentname und Textobjekt, feste
   Seitengröße, Locale, Cross-Highlight an oder aus.
6. **Ebenen-Baum:** im Navigator, zeigt Visuals und Textobjekte.
7. **Ask Cevyn ausbauen:** Optik, Layout, Stile und ganze Dashboards als
   Aktionen; Chat mit Verlauf im Tab Ask; ein Schema statt zwei (#30);
   kleines Testset typischer Anfragen.
8. **Persistenz:** `.cevyn`-Datei mit Version und Migrationen
   (`Dashboard.version`), Autosave; Feldrollen zum Datensatz (#29).
   Vorher den App-Namen festlegen (#113), weil er in Dateiendung und
   Format eingeht.
9. **Alpha-Infrastruktur und Vollbild:** Docker-Images, CI ruft
   `scripts/check.sh` (vorher `package-lock.json` neu erzeugen),
   Zugangsschutz, Limits, Datenschutz-Hinweis, Vollbild zum Analysieren
   und Präsentieren.

Nicht im Alpha: Slicer und dashboard-weite Filter; die Datenauswahl
deckt gemeinsames Filtern ab.

## Später

Alles nach dem Alpha steht als Issue im Milestone „MVP“: je Thema ein
Sammel-Issue (Slicer #115, Bearbeitung am Visual #116, Charttypen #117,
Canvas #118, Daten #119, Explore #120, Share #121), dazu einzelne
Issues. Ideen ohne Entscheidung tragen das Label `idea`. Was der MVP
können muss: `PRODUCT_VISION.md`.
