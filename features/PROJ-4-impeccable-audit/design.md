# Design: PROJ-4 Impeccable-Audit der Website

**Spec:** [spec.md](spec.md)

## A) Bestandteile
```
Feature-Ordner
+-- audit-bericht.md: der Bericht für den Betreiber
|   +-- Gesamturteil, Punktzahl, Anzahl der Funde
|   +-- Funde nach Wichtigkeit (P0 bis P3)
|   +-- Bedienbare Besonderheiten, je mit Ergebnis
|   +-- Durchführung und Messwerte
|   +-- Grenzen der Prüfung
|   +-- Vorschläge für Folge-Issues
+-- belege/: Bilder, auf die der Bericht verweist
+-- qa-report.md: Prüfung des Berichts gegen die Spec
```

## B) Datenmodell
Keine Daten. Jeder Fund nennt Stufe, Fundstelle, Auswirkung, Beleg und Empfehlung.

## C) Technische Entscheidungen
- **Prüfung am Produktions-Build:** So sehen Besucher die Seite. Der Entwicklungsserver wäre langsamer und lieferte falsche Werte zur Ladezeit.
- **Echter Browser statt nur Code lesen:** Drei Seiten in drei Breiten und zwei Farbmodi ergeben 18 Durchgänge. Dazu kommen Tastatur, Berührung, reduzierte Bewegung und vergrößerte Schrift.
- **Messen, dann nachstellen:** Jeder schwere Fund wird in einem frischen Browserfenster nachgestellt, bevor er in den Bericht kommt.
- **Prüfskripte außerhalb des Repos:** Die Spec erlaubt nur Dateien im Feature-Ordner. Der Bericht beschreibt die Schritte so, dass sie von Hand nachvollziehbar sind.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Backend nötig?
Nein, es entsteht nur ein Bericht.

## Decision Log
- **Entscheidung:** Belegbilder im Feature-Ordner | **Alternative:** nur Links zu hochgeladenen Bildern | **Abwägung:** Der Bericht bleibt auch später vollständig, das Repo wächst dafür leicht (2026-12-31)
- **Entscheidung:** keine dauerhaften Tests | **Alternative:** Prüfskripte unter `tests/` ablegen | **Abwägung:** AK-11 schließt Änderungen außerhalb des Feature-Ordners aus (2026-12-31)

## Umsetzung
- Wie geplant. Für Kontrast und Struktur kam zusätzlich das Prüfwerkzeug axe-core zum Einsatz, außerhalb des Repos installiert.
- Die Ladezeit lief über einen kleinen Vorschaltserver mit gzip, weil der lokale Server unkomprimiert ausliefert.
- Der Build brauchte in der Factory Node 22 wie in der CI. Für Node 26 gibt es kein fertiges Binary von `better-sqlite3`.
