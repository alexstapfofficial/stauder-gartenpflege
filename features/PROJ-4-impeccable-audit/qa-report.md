# QA-Bericht: PROJ-4 Impeccable-Audit der Website (#15)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md) · **Bericht:** [audit-bericht.md](audit-bericht.md)
**Getestet am:** 2026-12-31

## Ergebnis
**Abgabereif:** Ja
- Akzeptanzkriterien: 11 von 11 bestanden
- Fehler im Bericht: keine offenen. Die Mängel der Website stehen im Audit-Bericht und werden hier nicht gezählt.

## Akzeptanzkriterien
- ✅ AK-1: `audit-bericht.md` liegt auf Deutsch im Feature-Ordner
- ✅ AK-2: Gesamturteil, fünf Punktzahlen, Summe 12 von 20 und Anzahl je Stufe stehen am Anfang. Summe und Anzahl nachgezählt (0 / 5 / 6 / 5)
- ✅ AK-3: alle 16 Funde haben Fundstelle, Auswirkung, Beleg und Empfehlung
- ✅ AK-4: kein P0. P1-1, P1-2, P1-3 und P1-5 in frischen Browserfenstern erneut nachgestellt. P1-4 einmal in vier Kombinationen gemessen und am Belegbild geprüft
- ✅ AK-5: 18 Durchgänge in der Tabelle unter „Durchführung“
- ✅ AK-6: Kontraste, Tastatur und reduzierte Bewegung im eigenen Abschnitt
- ✅ AK-7: alle fünf Besonderheiten mit Ergebnis
- ✅ AK-8: Regler und Bildunterschriften nennen Messwert und Dokument, übrige Entscheidungen sind nicht als Mangel gewertet
- ✅ AK-9: neun mögliche Folge-Issues, decken alle P1 und P2 ab
- ✅ AK-10: Grenzen genannt, an erster Stelle Safari auf dem iPhone
- ✅ AK-11: geändert sind nur der Feature-Ordner und der Status in `features/INDEX.md`

## Edge Cases
- ✅ EC-1: Intro und Farbschalter ohne Fund, mit Angabe der Prüfung
- ✅ EC-2: wiederkehrende Mängel sind zusammengefasst (Menülinks, Fokus, Bewegungen)
- ✅ EC-3: keine unbestätigten Funde. Offene Browser bei P2-1 sind benannt
- ✅ EC-4: genau fünf P3
- ✅ EC-5: kein P0 gefunden

## Sicherheit
- Keine Auffälligkeiten: nur Text und Bilder, kein Code geändert

## Automatisierte Tests
- Keine neuen, weil AK-11 Dateien außerhalb des Feature-Ordners ausschließt
- Lint, Typecheck und Build: Ergebnis im Pull Request
- Vorhandene Browsertests unter `tests/` nicht ausgeführt, am Website-Code hat sich nichts geändert
