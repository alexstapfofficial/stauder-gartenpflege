# Design: PROJ-2 Logo-Intro

**Spec:** [spec.md](spec.md)

## A) Komponenten
```
Seite
+-- Navigationsleiste (Bestand)
|   +-- Leiste, Trennlinie, Halbkreis: blenden während des Intros erst ein
|   +-- Logo: erscheint, sobald das wandernde Logo angekommen ist
+-- Startseite
|   +-- Logo-Intro (neu, Inhaltsbaustein, in Nuxt Studio sichtbar)
|   |   +-- Platz für das große Logo
|   |   +-- Name in zwei gleich breiten Zeilen (keine Überschrift)
|   |   +-- Satz (pflegbar)
|   |   +-- "Termin anfragen" (derselbe Baustein wie im Hero)
|   |   +-- Pfeil nach unten
|   |   +-- Wanderndes Logo (liegt über der Seite, nimmt keine Klicks an)
|   +-- Bisheriger Hero und alle weiteren Abschnitte (unverändert)
```

Die Logik ist aufgeteilt: Zustand des Intros, Wachstum, Weg in die Navigation, Textbreite. Alle Zeiten und Maße stehen gesammelt in einer Konstantendatei.

## B) Datenmodell
Es werden keine Daten gespeichert. Im Arbeitsspeicher der geöffneten Seite liegt nur der Stand des Intros:
- **offen**: lief noch nicht
- **läuft**: Logo wächst oder ist unterwegs
- **angekommen**: Navigationsleiste ist fertig, der Intro-Bereich ist noch da
- **vorbei**: Intro-Bereich ist entfernt, bleibt so bis zum Neuladen

Der Satz im Intro liegt in `content/index.md`.

## C) Technische Entscheidungen
- **Ohne JavaScript ist die Seite fertig:** Die ausgelieferte Seite zeigt Navigation und Hero wie bisher, der Intro-Bereich ist ausgeblendet. Ein winziges Skript im Seitenkopf schaltet das Intro ein, bevor der Browser etwas zeichnet. So blitzt weder das fertige Logo noch der falsche Aufbau auf.
- **Dieses Skript entscheidet auch, ob das Intro läuft:** nicht bei Anker in der Adresse, reduzierter Bewegung oder wenn eine Position weiter unten wiederhergestellt wird.
- **Layout per CSS, Feinschliff per Skript:** Button und Abstände stehen damit sofort richtig, auch bevor die Skripte geladen sind.
- **Logo wächst aus der mitgelieferten Karte:** Jeder Bildpunkt kennt seinen Zeitpunkt. Lädt die Karte nicht, erscheint alles fertig.
- **Farben aus den vorhandenen Tokens:** Logofarbe und Triebfarbe werden bei jedem Wechsel des Farbschemas neu gelesen.
- **Ankunft ist ein fester Punkt:** Logo, Trennlinie und Halbkreis sind im selben Moment fertig. Ab da folgt nichts mehr dem Scrollen.
- **Entfernen nur in Ruhe:** Erst wenn kurz nicht gescrollt wurde und kein Finger aufliegt, entfällt der Bereich. Die Scrollposition wird ausgeglichen. Bleibt dabei eine Lücke, gleitet der Inhalt weich nach oben.
- **Navigationsleiste bleibt wirklich stehen:** Sie ist im Bestand als feste Leiste angelegt, scrollt aber wegen einer Einstellung am Seitenkörper mit weg. Das wird behoben, weil die Spec eine stehende Leiste verlangt. Es wirkt auf allen Seiten. Sprungziele halten deshalb Abstand zur Leiste.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Backend nötig?
Nein, alles läuft im Browser.

## Decision Log
- **Entscheidung:** Eigenes wanderndes Logo, das bei der Ankunft gegen das der Navigation getauscht wird | **Alternative:** das Navigationslogo selbst vergrößern | **Abwägung:** Das bestehende Logo bleibt unangetastet und klickbar, dafür gibt es kurz zwei Elemente. (2026-12-30)
- **Entscheidung:** Satz als Inhaltsbaustein in der Startseite | **Alternative:** Feld im Seitenkopf der Inhaltsdatei | **Abwägung:** So pflegt Fabian alle übrigen Abschnitte schon. (2026-12-30)
- **Entscheidung:** Triebe im Hellmodus im hellsten vorhandenen Grün | **Alternative:** Grünton des Prototyps | **Abwägung:** Die Spec verlangt bestehende Tokens, der Ton ist etwas ruhiger als im Prototyp. (2026-12-30)
- **Entscheidung:** Ankunft und fertige Leiste im selben Moment | **Alternative:** Zeiten des Prototyps, dort ist das Logo kurz vor der Leiste fertig | **Abwägung:** Die Spec verlangt es so. (2026-12-30)

## Umsetzung
- Gebaut wie geplant. Logo und "Termin anfragen" sind jetzt gemeinsame Bausteine, die Navigation und Hero ebenfalls nutzen. Deren Aussehen und Verhalten ist gleich geblieben.
- **Neuladen mitten auf der Seite:** Der Router merkt sich die Position beim Neuladen nicht zuverlässig. Deshalb gilt zusätzlich: Scrollt die Seite nach einem Neuladen, bevor der Besucher etwas getan hat, war es der Browser, und das Intro entfällt.
- **Sehr schnelles Scrollen:** Ist das Logo noch nicht fertig gewachsen, wächst es in der Navigationsleiste zu Ende. Erst danach entfällt der Intro-Bereich.
- **Wachstumskarte hängt:** Nach 10 Sekunden erscheint alles fertig.
- **Handy im Querformat:** weniger Abstand und kein Pfeil, damit das Logo Platz hat.
