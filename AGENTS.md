# Cevyn – Agent Instructions

Cevyn ist ein visual-first Visual-Analytics-Workspace: Daten laden,
verstehen und daraus interaktive Dashboards bauen, von Hand oder mit Ask
Cevyn. Stack: React, TypeScript, Vite, ECharts, dnd-kit · FastAPI,
Polars, uv. Ordner: `frontend/`, `backend/`, `docs/`, `scripts/`.

Diese Datei gilt in jeder Aufgabe. Alles andere steht in den Docs unten;
lies nur, was die Aufgabe braucht.

## Harte Regeln

1. **Code nur auf ausdrücklichen Auftrag.** Diskussionen über
   Architektur, UX, Ideen, Refactorings oder Alternativen sind keine
   Erlaubnis, Dateien zu ändern.
2. **Anwendungscode tippt der Nutzer selbst.** Der Agent zeigt
   Codeblöcke (`docs/DEVELOPMENT.md` §18) und ändert keine Code-Dateien.
   Mechanische Schritte (Umzüge, Umbenennungen) zeigt er als Skript, das
   der Nutzer ausführt.
3. **Erst lesen, dann planen.** Bestehende Dateien, Typen, Komponenten
   und Muster suchen und erweitern statt einen Sonderfall danebenzustellen
   (C6). Bei größeren Änderungen zuerst ein kurzer Plan, dann warten.
4. **Nur die Aufgabe.** Was außerhalb liegt, wird ein Issue (unten), kein
   Nebenbei-Fix.
5. **Neuer Code folgt `docs/DEVELOPMENT.md` §21**; `scripts/check.sh` ist
   vor dem Abschluss grün.
6. **Docs beschreiben nur Umgesetztes.** Geplantes heißt geplant; nichts
   gilt als erledigt, nur weil es in einem Prompt oder Plan stand.
7. **Nie committen oder pushen ohne Auftrag.** Am Ende einer Einheit
   einen Checkpoint vorschlagen (`docs/DEVELOPMENT.md` §16); gearbeitet
   wird auf einem Branch je Slice, nie direkt auf `main`. Der Aufruf von
   `/slice` ist der Auftrag für die Git-Schritte, die der Skill nennt.
8. **Öffentliches Repo:** keine Secrets, keine persönlichen oder
   beruflichen Screenshots.
9. **Sprache:** Docs Deutsch; Code, Kommentare und Commits Englisch.
10. **Backend nur mit uv** (`uv add`, `uv run`), nie `pip`; `polars`
    bleibt `< 2`.

## Befehle

```bash
cd "$(git rev-parse --show-toplevel)"
scripts/check.sh                # all checks, backend and frontend
scripts/check.sh --smoke-light  # plus smoke test, light theme only
scripts/check.sh --smoke        # plus smoke test, both themes (once per PR)
scripts/after-merge.sh          # after a merge: update main, delete merged branches
```

- `scripts/check.sh` läuft aus jedem Ordner und hält beim ersten Fehler.
  Der Nutzer startet es, nicht der Agent (`docs/DEVELOPMENT.md` §13).
- API-Typen nach Änderungen an den Pydantic-Modellen: `npm run api:types`
  in `frontend/` (nie von Hand).
- App lokal starten: `docs/DEVELOPMENT.md` §8–9.
- Terminal-Blöcke beginnen und enden im Repo-Root (§17).

## Docs

| Datei                    | Aufgabe                                                  | max. Zeilen | ändern, wenn                                  |
| ------------------------ | -------------------------------------------------------- | ----------- | --------------------------------------------- |
| `AGENTS.md`              | Einstieg: harte Regeln, Befehle, Karte der Docs          | 150         | sich eine Regel für alle Aufgaben ändert      |
| `docs/DEVELOPMENT.md`    | wie man arbeitet: Ablauf, Prüfungen, Git, Issues, §21    | 400         | sich Ablauf, Prüfungen oder Regeln ändern     |
| `docs/ARCHITECTURE.md`   | wie das System gebaut ist: Modell, Datenfluss, Schichten | 400         | sich Modell, Datenfluss oder Schichten ändern |
| `docs/DESIGN_SYSTEM.md`  | wie die Oberfläche aussieht: Tokens, Panel-Regeln, Icons | 300         | ein wiederverwendbares UI-Muster entsteht     |
| `docs/PRODUCT_VISION.md` | warum und für wen                                        | 150         | sich Scope oder ein Produktprinzip ändert     |
| `docs/ROADMAP.md`        | aktueller Slice und die nächsten                         | 100         | ein Slice beginnt oder endet                  |
| `docs/ORCHESTRATION.md`  | Rolle des Orchestrator-Chats                             | 80          | sich die Zusammenarbeit ändert                |

Jede Tatsache steht an einer Stelle, die anderen verweisen. Erledigtes
steht in Git, PRs und geschlossenen Issues, nicht in den Docs.

## Issues

Was außerhalb des aktuellen Slices liegt, wird ein GitHub Issue, wenn der
Nutzer es nennt: genau ein Typ (`bug`, `feature`, `design`, `tech-debt`,
`idea`), optional ein Bereich (`area:*`), genau eine Priorität außer bei
`idea` (ohne Angabe `prio:medium`, und das erwähnen). Regeln in
`docs/DEVELOPMENT.md` §20. Issues nicht eigenständig in den Slice ziehen:
Der Agent schlägt passende beim Abgleich vor, der Orchestrator gibt sie
frei. Ein erledigtes schließt `Fixes #<nr>` im PR.

## Während des Umbaus

`docs/FOUNDATION.md` ist das Zielbild des Umbaus, `docs/FOUNDATION_INVENTORY.md`
sein Inventar; `docs/ARCHITECTURE.md` und `docs/DESIGN_SYSTEM.md` sind
veraltet. Ein Slice liest nur seine Zeile in FOUNDATION 16.2, die dort
genannten Abschnitte und seine Inventar-Zeilen (Ablauf: FOUNDATION 16.3).
Der Abschnitt entfällt am Ende des Umbaus.
