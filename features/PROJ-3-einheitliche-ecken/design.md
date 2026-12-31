# Design: PROJ-3 Einheitliche, dezentere Ecken

**Spec:** [spec.md](spec.md)

## A) Komponenten
```
Design-System
+-- Kartenradius (ein Wert: 16 px)
Startseite
+-- Hero: Porträt (Bogen oben bleibt, unten Kartenradius), kleine Karte „Ohne Chemie“
+-- Leistungen: grüne Karte
+-- Über mich: Porträt als Rechteck
+-- Ablauf: grüne Fläche
+-- Vorher/Nachher: Bilder
+-- Einzugsgebiet: Karte (Fläche und Kartenbild)
+-- Kontakt: nur die oberen Ecken
WhatsApp-Rückfrage: Dialogfenster
Rechtsseiten: Info-Boxen
```

## B) Datenmodell
Keine Daten. Inhalte und Texte bleiben unverändert.

## C) Technische Entscheidungen
- **Ein zentraler Wert:** Der Kartenradius steht neben den Farben im Design-System. Alle Karten und Bilder greifen darauf zu, eine spätere Änderung passiert an einer Stelle.
- **Hero-Bogen genau in halber Bildbreite:** Bisher war der Bogen größer angegeben, als das Bild breit ist. Der Browser verkleinert dann alle Ecken im selben Verhältnis, auch die unteren. Mit genau halber Breite sieht der Bogen gleich aus und unten bleiben es echte 16 px.
- **Kartenbild ohne eigene Rundung:** Im Einzugsgebiet schneidet die Fläche das Bild zu. So sind beide Kanten zwangsläufig deckungsgleich.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Backend nötig?
Nein, es ändert sich nur die Darstellung.

## Decision Log
- **Entscheidung:** eigener Name „Kartenradius“ | **Alternative:** vorhandene 16-px-Stufe an jeder Stelle eintragen | **Abwägung:** Der Name sagt, wofür der Wert gedacht ist, und lässt sich zentral ändern (2026-12-31)
- **Entscheidung:** Nuxt-UI-Radien nicht global ändern | **Alternative:** globalen Radius anheben | **Abwägung:** Das würde auch Buttons und Menüs verändern, die laut Spec bleiben (2026-12-31)

## Umsetzung
- Wie geplant gebaut, keine Abweichungen. Der Wert steht als `--radius-card` in `main.css` und ist im Design-System beschrieben.
- Auch die kleine Karte „Ohne Chemie“ nutzt jetzt den gemeinsamen Wert. Sichtbar ändert sich dort nichts.
- Das Dialogfenster braucht eine eigene Schreibweise, damit der Standardradius von Nuxt UI sicher ersetzt wird. Der Grund steht im Design-System.
- Der runde Logo-Sticker auf dem Porträt in „Über mich“ ist entfernt. Das wünschte der Auftraggeber nach dem ersten Bau (Kommentar in #13), es ersetzt EC-2 der Spec.
