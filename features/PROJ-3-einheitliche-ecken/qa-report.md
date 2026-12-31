# QA-Bericht: PROJ-3 Einheitliche, dezentere Ecken (#13)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Getestet am:** 2026-12-31 · **Commit:** `7d1a53e`, erneut nach Entfernen des Logo-Stickers

## Ergebnis
**Produktionsreif:** Ja
- Akzeptanzkriterien: 12 von 12 bestanden
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0

## Akzeptanzkriterien
Gemessen bei 375, 768 und 1280 px, jeweils hell und dunkel.
- ✅ AK-1: Leistungskarte 16 px
- ✅ AK-2: Ablauf 16 px
- ✅ AK-3: Porträt in „Über mich“ ist ein Rechteck mit 16 px
- ✅ AK-4: Einzugsgebiet 16 px, die Fläche schneidet das Kartenbild zu, kein Spalt
- ✅ AK-5: alle vier Bildpaare 16 px, auch beim Ziehen des Reglers
- ✅ AK-6: Kontaktbereich oben 16 px, unten eckig
- ✅ AK-7: Bogen wie bisher (sichtbar 144 px, ab 1024 px 160 px), untere Ecken echte 16 px (vorher sichtbar 15,7 bzw. 17,5 px)
- ✅ AK-8: Karte „Ohne Chemie“ weiterhin 16 px
- ✅ AK-9: WhatsApp-Rückfrage 16 px, Buttons weiter rund
- ✅ AK-10: Info-Boxen in der Datenschutzerklärung 16 px. Das Impressum enthält derzeit keine
- ✅ AK-11: dieselben Werte in allen sechs Kombinationen
- ✅ AK-12: Vorher/Nachher-Vergleich von Radius, Lage und Größe aller Elemente der Startseite (vor dem Entfernen des Stickers): Nur die Flächen aus AK-1 bis AK-7 haben sich geändert

## Edge Cases
- ✅ EC-1: Porträt wächst mit, Radius bleibt, Gesicht vollständig sichtbar
- ➖ EC-2: überholt. Der Logo-Sticker ist auf Wunsch vom 31.12.2026 (Kommentar in #13) entfernt, das Porträt hat dieselbe Größe und Lage wie vorher
- ✅ EC-3: Hervorhebung bleibt innerhalb der Leistungskarte
- ✅ EC-4: kein seitliches Scrollen, kein abgeschnittener Text. Der bisherige Überstand des Logo-Stickers bei 375 px entfällt

## Sicherheit
- Keine Auffälligkeiten, nur Darstellung

## Automatisierte Tests
- 35 von 35 Browsertests in Chromium grün, davon 12 neu (`tests/card-radius.test.cjs`, prüft auch, dass der Sticker weg ist)

## Nicht getestet
- Safari und Firefox

## Screenshots
![Über mich, 1280 px: Porträt mit 16 px, ohne Logo-Sticker](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798722517-ueber-mich-ohne-sticker-desktop.png?raw=true)
![Leistungskarte, 1280 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719239-leistungen-desktop.png?raw=true)
![Einzugsgebiet, 1280 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719244-region-desktop.png?raw=true)
![Vorher/Nachher, 1280 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719248-galerie-desktop.png?raw=true)
![Über mich, 375 px: Porträt mit 16 px, ohne Logo-Sticker](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798722523-ueber-mich-ohne-sticker-mobil.png?raw=true)
![Ablauf, 1280 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719257-ablauf-desktop.png?raw=true)
![Kontaktbereich, 1280 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719260-kontakt-desktop.png?raw=true)
![Hero, 1280 px: Bogen unverändert, untere Ecken 16 px](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-13/1798719264-hero-desktop.png?raw=true)
