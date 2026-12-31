# PROJ-3: Einheitliche, dezentere Ecken

**Status:** Planned
**Erstellt:** 2026-12-31

## Abhängigkeiten
- PROJ-2 (Logo-Intro) ist gebaut und gemergt. Sein Ablauf und Aussehen bleiben unverändert.

## User Stories
- Als Gartenbesitzer möchte ich eine ruhige, einheitlich gestaltete Seite sehen, damit der Betrieb sorgfältig und professionell wirkt.
- Als Fabian möchte ich, dass Karten und Bilder überall dieselben Ecken haben, damit die Seite wie aus einem Guss aussieht.

## Außerhalb des Umfangs
- Buttons in jeder Form, auch Menü-, WhatsApp- und Farbschalter-Symbol, bleiben unverändert.
- Bewusst runde Elemente bleiben unverändert: Badge am Hero-Porträt, runder Logo-Sticker in „Über mich“, Halbkreis und Logo in der Navigationsleiste, Tags und Nummern, Griff des Vorher/Nachher-Reglers, organische Hintergrundformen.
- Die kleinen Beschriftungen „Vorher“ und „Nachher“ bleiben unverändert.
- Keine Änderung an Farben, Schatten, Abständen, Größen, Bildausschnitten oder Texten.

## Akzeptanzkriterien
- [ ] AK-1: Angenommen die Startseite ist geöffnet, wenn man die grüne Leistungskarte betrachtet, dann haben alle vier Ecken einen Radius von 16 px.
- [ ] AK-2: Angenommen die Startseite ist geöffnet, wenn man die grüne Fläche im Abschnitt „Ablauf“ betrachtet, dann haben alle vier Ecken einen Radius von 16 px.
- [ ] AK-3: Angenommen die Startseite ist geöffnet, wenn man das Porträt in „Über mich“ betrachtet, dann ist es ein Rechteck mit 16 px Radius an allen vier Ecken statt der bisherigen ovalen Form.
- [ ] AK-4: Angenommen die Startseite ist geöffnet, wenn man die Karte im Einzugsgebiet betrachtet, dann haben Fläche und Kartenbild deckungsgleiche Ecken mit 16 px Radius, ohne sichtbaren Spalt.
- [ ] AK-5: Angenommen die Startseite ist geöffnet, wenn man die Vorher/Nachher-Bilder betrachtet, dann haben alle Bilder an allen vier Ecken einen Radius von 16 px, auch während der Regler bewegt wird.
- [ ] AK-6: Angenommen die Startseite ist geöffnet, wenn man den Kontaktbereich am Seitenende betrachtet, dann haben seine beiden oberen Ecken einen Radius von 16 px und die unteren sind eckig wie bisher.
- [ ] AK-7: Angenommen die Startseite ist geöffnet, wenn man das Porträt im Hero betrachtet, dann ist der Bogen oben unverändert und die beiden unteren Ecken haben einen Radius von 16 px.
- [ ] AK-8: Angenommen die Startseite ist ab 1024 px Breite geöffnet, wenn man die kleine Karte „Ohne Chemie“ im Hero betrachtet, dann hat sie weiterhin einen Radius von 16 px.
- [ ] AK-9: Angenommen die WhatsApp-Rückfrage ist geöffnet, wenn man das Dialogfenster betrachtet, dann haben alle vier Ecken einen Radius von 16 px und die Buttons darin sind unverändert.
- [ ] AK-10: Angenommen Impressum oder Datenschutz ist geöffnet, wenn dort eine abgesetzte Info-Box sichtbar ist, dann hat sie einen Radius von 16 px.
- [ ] AK-11: Angenommen die Seite ist bei 375, 768 oder 1280 px Breite geöffnet, wenn man AK-1 bis AK-10 prüft, dann gelten in Hell- und Dunkelmodus dieselben Radien.
- [ ] AK-12: Angenommen man vergleicht die Seite vor und nach der Änderung, wenn man Buttons und die unter „Außerhalb des Umfangs“ genannten Elemente betrachtet, dann sehen sie unverändert aus.

## Edge Cases
- EC-1: Was passiert, wenn das Porträt in „Über mich“ auf großen Bildschirmen mit der Texthöhe mitwächst? Der Radius bleibt 16 px, das Gesicht bleibt vollständig sichtbar.
- EC-2: Was passiert mit dem runden Logo-Sticker am Porträt? Er bleibt an seiner Stelle und überdeckt weiterhin die untere rechte Ecke, ohne das Gesicht zu verdecken.
- EC-3: Was passiert beim Überfahren einer Leistung mit der Maus? Die Hervorhebung ragt nicht sichtbar über die Ecken der Leistungskarte hinaus.
- EC-4: Was passiert bei 375 px Breite? Keine Fläche ragt über den Bildschirmrand und kein Text wird durch die Ecken abgeschnitten.

## Technische Anforderungen (optional)
- Der Kartenradius wird an einer Stelle festgelegt und im Design-System dokumentiert, damit neue Karten ihn automatisch übernehmen.

## Offene Fragen
- Keine

## Product Decisions
- _16 px als einheitlicher Wert_: Deutlich dezenter als die bisherigen 24 bis 40 px, passt aber noch zur warmen, bodenständigen Gestaltung. (2026-12-31)
- _Der Bogen im Hero bleibt_: Er ist die einzige bewusste Ausnahme bei den Bildern und gibt dem Einstieg Charakter. (2026-12-31)
- _Untere Ecken im Hero-Porträt auf 16 px_: Sie sollen zu den übrigen Karten passen, nur der Bogen ist die Ausnahme. (2026-12-31)
- _„Über mich“ verliert die ovale Form_: Ausdrücklicher Wunsch, der Abschnitt soll zu den Karten passen. (2026-12-31)
- _Buttons sind ausgenommen_: Sie bleiben als runde Form klar als Bedienelement erkennbar. (2026-12-31)
