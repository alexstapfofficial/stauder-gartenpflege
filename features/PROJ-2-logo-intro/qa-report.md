# QA-Bericht: PROJ-2 Logo-Intro (#11)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Getestet am:** 2026-12-30 · **Commit:** `e6aef68`

## Ergebnis
**Produktionsreif:** Ja, nach einem kurzen Blick auf einem echten iPhone
- Akzeptanzkriterien: 20 von 20 bestanden
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0 offen

## Akzeptanzkriterien
- ✅ AK-1: gemessen etwa 4,4 s ab Wachstumsbeginn
- ✅ AK-2: neue Triebe hellgrün, dunkeln nach (Bildfolge)
- ✅ AK-3: Scrollen beschleunigt auf das Dreifache, in den Aufnahmen keine Lücken
- ✅ AK-4: Einblenden ab 70 %, nur Deckkraft, versetzt um 0 / 0,45 / 1,1 s
- ✅ AK-5: alle vier Größen, an Pixeln gemessen höchstens 1 px Abweichung, keine Überlappung
- ✅ AK-6: Button sofort da, mobil WhatsApp-Rückfrage, Desktop Kontaktbereich
- ✅ AK-7: Ankunft bei exakt 96 × 96 px, mittig, 16 px von oben
- ✅ AK-8: Trennlinie und Halbkreis erreichen 100 % bei der Ankunft
- ✅ AK-9: Rückweg endet in exakt derselben Größe und Lage
- ✅ AK-10: nach der Ankunft beginnt der Hero oben direkt unter der Leiste
- ✅ AK-11: sichtbarer Inhalt versetzt sich höchstens 1 px. Bei aufliegendem Finger (simuliert) bleibt der Bereich stehen
- ✅ AK-12, AK-13: einmal je Besuch, auch beim Einstieg über das Impressum. Die Datenschutzseite nutzt denselben Weg, wurde aber nicht einzeln durchgespielt
- ✅ AK-14, AK-15: kein Intro mit Anker und bei reduzierter Bewegung
- ✅ AK-16: Umschalten in beide Richtungen während des Wachsens
- ✅ AK-17: Menü, Farbschalter und Navigationslink während des Intros
- ✅ AK-18: ohne JavaScript Navigation und Hero vollständig
- ✅ AK-19: genau ein h1
- ✅ AK-20: geänderter Satz in `content/index.md` erscheint (im Dev-Server geprüft)

## Edge Cases
- ✅ EC-1: Neuladen mitten auf der Seite behält die Position, ganz oben läuft das Intro
- ✅ EC-2: Sprung über die ganze Strecke in einem Bild, Inhalt bleibt stehen
- ✅ EC-3: Drehen und Größenwechsel während und nach dem Intro
- ✅ EC-4: Karte blockiert, alles erscheint fertig, Übergang funktioniert
- ✅ EC-5: ab dem ersten Bild kein fertiges Logo sichtbar, auch gedrosselt

## Gefunden und behoben
- **High:** Navigationsleiste scrollte schon vor diesem Feature mit weg. Sie steht jetzt auf allen Seiten.
- **Medium:** Intro startete beim Neuladen mitten auf der Seite.
- **Low:** Namenszeilen wichen durch gerundete Buchstabenabstände stärker ab.

## Sicherheit
- Keine Auffälligkeiten: keine Eingaben, keine Daten, nichts im Browser gespeichert. Das Skript im Seitenkopf ist ein fester Text.

## Automatisierte Tests
- 23 Browsertests in Chromium grün, davon 9 neu für das Intro. Diese 9 auch in WebKit und Firefox grün.

## Nicht getestet
- Echtes Safari auf iPhone oder iPad: Nachschwingen, einfahrende Adressleiste, Wischen mit echtem Finger
- Ruckelfreiheit auf schwachen Handys

## Screenshots
![375 × 600, hell: Wachsen, fertig, Schrift blendet aus, kurz vor Ankunft, danach](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-11/1798667833-intro-mobil.png?raw=true)
![1440 × 900, dunkel: Wachsen, fertig, unterwegs, danach](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-11/1798667836-intro-desktop.png?raw=true)
![390 × 844, 1280 × 720 und Querformat 844 × 390](https://github.com/alexstapfofficial/stauder-gartenpflege/blob/factory-assets/screenshots/issue-11/1798667841-intro-groessen.png?raw=true)
