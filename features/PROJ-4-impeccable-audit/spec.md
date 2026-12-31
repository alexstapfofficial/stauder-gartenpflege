# PROJ-4: Impeccable-Audit der Website

**Status:** Planned
**Erstellt:** 2026-12-31

## Abhängigkeiten
- PROJ-2 (Logo-Intro) und PROJ-3 (einheitliche Ecken) sind gemergt. Geprüft wird dieser Stand.
- Prüfregeln und Aufbau des Berichts: Skill `.claude/skills/impeccable-audit/` im Repo. Er ist für die Durchführung verbindlich. Bei Abweichungen gilt diese Spec.

## User Stories
- Als Betreiber der Website möchte ich einen belegten Bericht über technische und gestalterische Mängel, damit ich entscheiden kann, was zuerst verbessert wird.
- Als Entwickler möchte ich zu jedem wichtigen Mangel einen fertigen Vorschlag für ein Folge-Issue, damit ich ihn direkt beauftragen kann.

## Außerhalb des Umfangs
- Mängel beheben. Dieses Feature liefert nur den Bericht.
- Änderungen an Website-Code, Inhalten, Bildern, Tests, Abhängigkeiten oder Konfiguration
- Folge-Issues anlegen. Darüber wird nach dem Lesen entschieden.
- Juristische Prüfung von Impressum und Datenschutz
- Programme von Impeccable herunterladen oder ausführen

## Akzeptanzkriterien
- [ ] AK-1: Angenommen das Audit ist abgeschlossen, wenn man den Feature-Ordner öffnet, dann liegt dort `audit-bericht.md` auf Deutsch.
- [ ] AK-2: Angenommen der Bericht ist geöffnet, wenn man den Anfang liest, dann stehen dort das Gesamturteil, eine Punktzahl von 0 bis 4 für Barrierefreiheit, Performance, Theming, Responsive Design und Umsetzung, die Summe von 20 und die Anzahl der Funde je Stufe P0 bis P3.
- [ ] AK-3: Angenommen der Bericht enthält Funde, wenn man einen beliebigen Fund liest, dann nennt er Stufe, Fundstelle, Auswirkung für Besucher, Beleg und eine konkrete Empfehlung.
- [ ] AK-4: Angenommen ein Fund ist mit P0 oder P1 eingestuft, wenn man ihn anhand der Beschreibung auf der laufenden Seite nachstellt, dann tritt er wie beschrieben auf.
- [ ] AK-5: Angenommen der Bericht ist geöffnet, wenn man den Abschnitt zur Durchführung liest, dann belegt er die Prüfung von Startseite, Impressum und Datenschutz bei 375, 768 und 1280 px Breite in Hell- und Dunkelmodus.
- [ ] AK-6: Angenommen der Bericht ist geöffnet, wenn man die Funde zur Barrierefreiheit liest, dann sind gemessene Kontraste, Bedienung nur mit der Tastatur und reduzierte Bewegung ausdrücklich behandelt, auch wenn dort nichts auffiel.
- [ ] AK-7: Angenommen der Bericht ist geöffnet, wenn man nach den bedienbaren Besonderheiten sucht, dann sind Logo-Intro, Vorher/Nachher-Regler, mobiles Menü, Farbschalter und WhatsApp-Rückfrage jeweils mit Ergebnis behandelt.
- [ ] AK-8: Angenommen eine Gestaltung ist in `docs/design-system.md`, `docs/PRD.md` oder einer Spec bewusst festgelegt, wenn sie im Bericht als Mangel steht, dann nennt der Fund das messbare Problem und das Dokument mit der Entscheidung.
- [ ] AK-9: Angenommen es gibt Funde mit P0, P1 oder P2, wenn man das Ende des Berichts liest, dann steht dort eine nach Wichtigkeit sortierte Liste möglicher Folge-Issues mit Titel, Fehlverhalten und erwartetem Ergebnis.
- [ ] AK-10: Angenommen der Bericht ist geöffnet, wenn man seine Grenzen liest, dann steht dort, was nicht geprüft werden konnte, mindestens echtes Safari auf dem iPhone.
- [ ] AK-11: Angenommen man vergleicht den Stand vor und nach diesem Feature, wenn man die geänderten Dateien ansieht, dann liegen alle im Feature-Ordner, abgesehen vom Status in `features/INDEX.md`.

## Edge Cases
- EC-1: Was passiert, wenn in einem Bereich nichts auffällt? Der Bereich bleibt im Bericht und nennt, was geprüft wurde. Es werden keine Mängel erfunden.
- EC-2: Was passiert, wenn derselbe Mangel an vielen Stellen vorkommt? Er wird einmal als Muster mit allen Fundstellen beschrieben.
- EC-3: Was passiert, wenn ein Mangel vermutet, aber nicht nachgestellt werden kann? Er wird als „nicht bestätigt“ gekennzeichnet und nicht in die Punktzahl eingerechnet.
- EC-4: Was passiert bei sehr vielen Kleinigkeiten? Der Bericht nennt höchstens fünf Funde der Stufe P3.
- EC-5: Was passiert, wenn ein schwerer Fehler entdeckt wird, etwa eine nicht bedienbare Anfrage? Er steht als P0 ganz oben und wird trotzdem nicht in diesem Feature behoben.

## Technische Anforderungen (optional)
- Performance-Werte nennen, wie und unter welchen Bedingungen sie gemessen wurden. Sie gelten nicht als Messung der Live-Seite.

## Offene Fragen
- Keine

## Product Decisions
- _Nur Bericht, keine Korrekturen_: So bleibt der Umfang klein, und jede Änderung wird bewusst beauftragt. (2026-12-31)
- _Audit nach PROJ-3_: Sonst würden Dinge bemängelt, die gerade geändert werden. (2026-12-31)
- _Nur die Prüfanleitung von Impeccable im Repo_: Die mitgelieferten Startskripte laden ein Programm aus dem Internet nach. Das soll in der Factory nicht laufen. Automatische Treffer des Impeccable-Detektors fehlen deshalb im Bericht. (2026-12-31)
- _Bewusste Gestaltung gilt vor allgemeinen Regeln_: Impeccable lehnt zum Beispiel kleine Texte über Überschriften ab, hier sind sie Teil des Designs. (2026-12-31)
