# PROJ-2: Logo-Intro

**Status:** Planned
**Erstellt:** 2026-12-30

## Abhängigkeiten
- Keine
- Vorlage für Ablauf, Timing und Optik: `features/PROJ-2-logo-intro/logo-hero-prototyp.html`. Bei Abweichungen gilt diese Spec.
- Vorlage für das Wachstum: `public/img/logo-growth-map.png` (900 × 900, Rotkanal = Zeitpunkt des Wachstums, Grünkanal = Deckung). Unverändert verwenden, nicht neu komprimieren.

## User Stories
- Als Gartenbesitzer möchte ich beim ersten Blick auf die Seite ein ruhiges, hochwertiges Intro sehen, damit ich den Namen Stauder Gartenpflege in Erinnerung behalte.
- Als Gartenbesitzer möchte ich sofort einen Termin anfragen können, damit ich nicht auf eine Animation warten muss.
- Als wiederkehrender Leser möchte ich das Intro innerhalb eines Besuchs nur einmal sehen, damit es mich nicht aufhält.
- Als Fabian möchte ich den Satz im Intro in Nuxt Studio ändern können, damit ich keinen Entwickler brauche.

## Außerhalb des Umfangs
- Änderungen an Aufbau, Texten oder Gestaltung der bestehenden Abschnitte, auch des bisherigen Heros („Dein Garten. Meine Leidenschaft.“). Er folgt unverändert nach dem Intro.
- Der Link „Animation noch einmal ansehen“ aus dem Prototyp
- Merken des Intros über ein Neuladen oder einen Besuch hinaus, also kein Cookie und kein Browser-Speicher dafür
- Intro auf Impressum und Datenschutz
- Neue Abhängigkeiten oder Dienste

## Akzeptanzkriterien

### Wachsen
- [ ] AK-1: Angenommen die Startseite wird neu geladen, wenn nicht gescrollt wird, dann wächst das Baumlogo groß und mittig vom Stamm aus und ist nach 4 bis 5 Sekunden vollständig.
- [ ] AK-2: Angenommen das Logo wächst, wenn neue Triebe erscheinen, dann sind sie zuerst hellgrün und nehmen danach die Logofarbe an.
- [ ] AK-3: Angenommen das Logo wächst noch, wenn gescrollt wird, dann wächst es etwa dreimal so schnell fertig und hat dabei keine Lücken in bereits gewachsenen Teilen.

### Name und Anfrage
- [ ] AK-4: Angenommen das Logo ist zu etwa 70 % gewachsen, wenn die Schrift erscheint, dann blenden nacheinander „Stauder“, „Gartenpflege“ und „Alles für dein Zuhause unter freiem Himmel“ weich ein (je etwa 2 Sekunden, Beginn nach 0 / 0,45 / 1,1 Sekunden), ohne ihre Position zu verändern.
- [ ] AK-5: Angenommen der Name ist sichtbar, wenn die Fenstergröße 375 × 600, 390 × 844, 1280 × 720 oder 1440 × 900 beträgt, dann steht „Stauder“ in einer Zeile über „Gartenpflege“, beide sind sichtbar gleich breit (höchstens 2 px Abweichung) und nichts überlappt oder wird abgeschnitten.
- [ ] AK-6: Angenommen die Startseite wird geladen, wenn das Logo noch wächst, dann ist „Termin anfragen“ bereits sichtbar und führt unter 1024 px zur bestehenden WhatsApp-Rückfrage, ab 1024 px zum Kontaktbereich.

### Übergang in die Navigation
- [ ] AK-7: Angenommen das Intro ist sichtbar, wenn nach unten gescrollt wird, dann blendet die Schrift aus und das Logo wird stufenlos kleiner, bis es in 96 × 96 px genau an der heutigen Stelle in der Navigationsleiste sitzt.
- [ ] AK-8: Angenommen das Logo ist noch unterwegs, wenn man die Navigationsleiste betrachtet, dann sind Trennlinie und Halbkreis noch nicht vollständig sichtbar; bei der Ankunft des Logos sind sie es.
- [ ] AK-9: Angenommen das Logo ist noch nicht angekommen, wenn wieder nach oben gescrollt wird, dann wächst es auf dem Rückweg mit dem Scrollen zur Ausgangsgröße zurück.
- [ ] AK-10: Angenommen das Logo ist angekommen, wenn ganz nach oben gescrollt wird, dann bleibt die Navigationsleiste fertig stehen und oben beginnt die Seite mit dem bisherigen Hero, ohne leere Fläche.
- [ ] AK-11: Angenommen das Logo ist angekommen, wenn der Intro-Bereich entfällt, dann springt der sichtbare Inhalt nicht ruckartig, und es geschieht nicht, solange gescrollt wird oder ein Finger aufliegt.

### Wann das Intro läuft
- [ ] AK-12: Angenommen das Intro ist gelaufen, wenn man zum Impressum oder zur Datenschutzseite und zurück zur Startseite navigiert, dann läuft es nicht erneut.
- [ ] AK-13: Angenommen jemand steigt über Impressum oder Datenschutz ein, wenn er zum ersten Mal zur Startseite wechselt, dann läuft das Intro.
- [ ] AK-14: Angenommen die Startseite wird mit Anker aufgerufen (z. B. `/#kontakt`), wenn sie lädt, dann läuft kein Intro, die Navigationsleiste ist fertig und der Zielabschnitt ist sichtbar.
- [ ] AK-15: Angenommen reduzierte Bewegung ist im System eingestellt, wenn die Startseite lädt, dann läuft kein Intro und die Seite beginnt mit fertiger Navigationsleiste und bisherigem Hero.

### Darstellung und Zugänglichkeit
- [ ] AK-16: Angenommen der Dunkelmodus ist aktiv, wenn das Intro läuft, dann ist das Logo goldgelb wie in der Navigationsleiste und neue Triebe haben das helle Grün des Dunkelmodus; ein Wechsel des Farbschemas während des Intros wird sofort übernommen.
- [ ] AK-17: Angenommen das Intro ist sichtbar, wenn Menü, Farbschalter oder ein Navigationslink benutzt wird, dann funktionieren sie wie bisher.
- [ ] AK-18: Angenommen JavaScript ist abgeschaltet, wenn die Startseite geladen wird, dann sind Navigationsleiste mit Logo, „Termin anfragen“ und alle bisherigen Inhalte sichtbar.
- [ ] AK-19: Angenommen die Startseite ist geladen, wenn die Überschriften ausgelesen werden, dann gibt es genau eine Hauptüberschrift (h1), nämlich die des bisherigen Heros.
- [ ] AK-20: Angenommen der Satz im Intro wird im Inhalt der Startseite geändert, wenn die Seite neu gebaut wird, dann zeigt das Intro den neuen Satz.

## Edge Cases
- EC-1: Was passiert beim Neuladen mitten auf der Seite? Stellt der Browser eine Position weiter unten wieder her, läuft kein Intro und die Navigationsleiste ist fertig. Beim Neuladen ganz oben läuft das Intro.
- EC-2: Was passiert bei sehr schnellem Wischen auf dem Handy? Das Logo kommt sauber in der Navigationsleiste an, der Inhalt springt nicht und es bleibt keine leere Fläche.
- EC-3: Was passiert, wenn das Fenster während oder nach dem Intro gedreht oder in der Größe geändert wird? Logo und Name passen sich an, ein angekommenes Logo bleibt in der Navigationsleiste.
- EC-4: Was passiert, wenn die Wachstumskarte nicht lädt? Logo, Name und Satz erscheinen fertig, der Übergang in die Navigation funktioniert trotzdem.
- EC-5: Was passiert beim Laden mit langsamer Verbindung? Das fertige Logo blitzt nicht auf, bevor das Wachsen beginnt.

## Technische Anforderungen (optional)
- Für das Intro werden keine Daten im Browser gespeichert.
- Farben kommen aus den bestehenden Design-Tokens, Schriften aus dem Projekt.
- Der bestehende Test der Logofarbe in der Navigationsleiste muss weiter dasselbe prüfen. Er darf vorher scrollen, aber nicht abgeschwächt werden.

## Offene Fragen
- Keine

## Product Decisions
- _Eigenes Logo statt fremdem Motiv_: Das Baumlogo wirkt eigenständig und führt den Blick in die Navigation. Mähen, kahler Garten, Magnolie und Clematis-Ranke wurden verworfen. (2026-12-30)
- _Name in normaler Schrift statt aus Ranken_: Er bleibt gut lesbar und wirkt ruhiger. (2026-12-30)
- _Intro nur einmal, Navigationsleiste bleibt danach stehen_: Wer hochscrollt, soll nicht erneut durch die Animation. (2026-12-30)
- _Kein Speicher im Browser_: Nach einem Neuladen darf das Intro wieder laufen, dafür braucht es keine Einwilligung und keinen Hinweis. (2026-12-30)
- _Einstieg über Rechtsseiten zeigt das Intro_: Es lief in diesem Besuch noch nicht. (2026-12-30)
- _Button von Anfang an sichtbar_: Erstkontakte sind das einzige Erfolgsziel der Seite. (2026-12-30)
- _Name im Intro ist keine Hauptüberschrift_: Der bisherige Hero behält diese Rolle. (2026-12-30)
