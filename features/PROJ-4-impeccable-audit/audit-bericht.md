# Audit-Bericht: Website Stauder Gartenpflege

**Stand:** Commit `d9a207a` · **Geprüft am:** 2026-12-31 · **Regeln:** `.claude/skills/impeccable-audit/` · **Auftrag:** [spec.md](spec.md)

## Gesamturteil

**12 von 20 Punkten: Akzeptabel, mit deutlichem Verbesserungsbedarf.** Die Anfrage per WhatsApp, Telefon und E-Mail funktioniert auf der Startseite. Auf Impressum und Datenschutz führen dagegen alle Menüpunkte ins Leere, auch „Anfragen“. Der Vorher/Nachher-Regler ist ohne Maus oder Finger nicht bedienbar.

| Bereich | Punkte (0–4) | Wichtigster Befund |
|---|---|---|
| Barrierefreiheit | 2 | Regler nicht per Tastatur bedienbar (P1-2) |
| Performance | 3 | Viel Skript für eine statische Seite (P2-6) |
| Theming | 3 | Farben fast durchgehend über Tokens, eine Ausnahme (P3-4) |
| Responsive Design | 2 | Menü im Querformat nicht ganz erreichbar (P2-4) |
| Umsetzung | 2 | Navigation der Rechtsseiten ohne Ziel (P1-1) |
| **Summe** | **12 / 20** | **Akzeptabel** |

| Stufe | Bedeutung | Anzahl |
|---|---|---|
| P0 | blockiert die Nutzung | 0 |
| P1 | große Erschwernis oder Verstoß gegen WCAG AA | 5 |
| P2 | lästig, Umweg vorhanden | 6 |
| P3 | Feinschliff | 5 |

**Zusammenhängendes, eigenständiges System? Ja, mit Mängeln in der Umsetzung.** Farben, Schriften, Kartenradius und Logo-Intro wirken wie aus einem Guss und passen zum Betrieb. Die Punktabzüge kommen von fehlerhaftem Verhalten, nicht von der Gestaltung.

**Als Nächstes:** zuerst P1-1, weil dort Anfragen verloren gehen können. Danach der Regler (P1-2, P2-1 und P2-2 in einem Zug), dann Fokus und Kontraste.

## Funde

Kontraste gelten nach WCAG 2.2 AA: 4,5 für normalen Text, 3 für großen Text und Bedienelemente. Dateien ohne Pfad liegen in `app/components/content/`.

### P1

#### P1-1: Menü und „Anfragen“ führen auf Impressum und Datenschutz ins Leere
- **Bereich:** Umsetzung
- **Fundstelle:** `app/app.vue:23–30` (Menüpunkte), `:98` und `:178` („Anfragen“). Betrifft Desktop-Leiste und mobiles Menü.
- **Auswirkung:** Wer auf einer Rechtsseite „Anfragen“ oder „Leistungen“ antippt, sieht keine Reaktion. Ein Erstkontakt kann so verloren gehen, und Erstkontakte sind laut `docs/PRD.md` das einzige Ziel der Seite.
- **Beleg:** `/impressum` öffnen, „Anfragen“ anklicken. Die Adresse wird zu `/impressum#kontakt`, die Seite bleibt stehen, ein Ziel `#kontakt` gibt es dort nicht. Alle sechs Links verhalten sich so, auf beiden Rechtsseiten, bei 375 und 1280 px. ![Impressum nach Klick auf Anfragen](belege/impressum-nach-anfragen.png)
- **Empfehlung:** Die Links auf die Startseite richten, also `/#leistungen`, `/#kontakt` und so weiter.

#### P1-2: Vorher/Nachher-Regler ist nicht per Tastatur bedienbar
- **Bereich:** Barrierefreiheit · **WCAG:** 2.1.1 (A), 4.1.2 (A), 2.5.7 (AA)
- **Fundstelle:** `GallerySectionItem.vue:101–114`, alle vier Bildpaare
- **Auswirkung:** Wer mit Tastatur oder Vorlesesoftware arbeitet, erreicht den Regler nicht und sieht nur je eine Bildhälfte. Auch ein einfacher Klick ins Bild bewegt nichts, es geht nur Ziehen.
- **Beleg:** Startseite bei 1280 px, mit Tab ab dem WhatsApp-Link im Abschnitt „Ablauf“: Der nächste Halt ist die Telefonnummer im Footer, die Galerie wird übersprungen. In den Bildpaaren gibt es kein fokussierbares Element und keine Rolle, Pfeiltasten ändern nichts.
- **Bezug zur Gestaltung:** Das Ziehen am Rechner ist gewollt (Text in `content/index.md`). Der Mangel ist die fehlende Alternative.
- **Empfehlung:** Einen beschrifteten Schieberegler (`input type="range"`) über das Bild legen, mit Pfeiltasten und Klick auf die Zielposition.

#### P1-3: Fokus auf umrandeten und schlichten Buttons kaum sichtbar
- **Bereich:** Barrierefreiheit · **WCAG:** 1.4.11 (AA), 2.4.7 (AA)
- **Fundstelle:** `HeroSection.vue:180–188` („Was ich mache“), `app/components/WhatsappDialog.vue:23–30` („Abbrechen“)
- **Auswirkung:** Mit der Tastatur ist nicht erkennbar, wo man steht. In der WhatsApp-Rückfrage ist „Abbrechen“ zuerst ausgewählt, ohne dass man es erkennt.
- **Beleg:** Bei Fokus gibt es keinen Rahmen, nur eine leicht getönte Fläche. Gemessener Unterschied vorher/nachher: höchstens 1,2 (hell) und 1,27 (dunkel), nötig sind 3. Zum Vergleich rechts ein Menülink mit gut sichtbarem Rahmen. ![Fokus: Was ich mache, Abbrechen, Ablauf](belege/fokus-hell.png)
- **Empfehlung:** Beiden Buttons denselben Fokusrahmen geben wie den gefüllten Buttons (2 px in `accent`).

#### P1-4: Bildunterschriften in der Galerie teils schlecht lesbar
- **Bereich:** Barrierefreiheit · **WCAG:** 1.4.3 (AA)
- **Fundstelle:** `GallerySectionItem.vue:128–141`
- **Auswirkung:** Die helle Schrift (14 px) verschwimmt mit hellen Bildteilen. Am deutlichsten bei „Rollrasen verlegt“.
- **Beleg:** Kontrast an den Bildpunkten hinter dem Text gemessen, Regler auf 50 %:

  | „Rollrasen verlegt“ | Mittelwert (Median) | Anteil unter 4,5 |
  |---|---|---|
  | 375 px, hell | 3,30 | 90 % |
  | 375 px, dunkel | 3,87 | 68 % |
  | 1280 px, hell | 3,83 | 65 % |
  | 1280 px, dunkel | 4,47 | 50 % |

  „Hanau“ liegt bei 1280 px hell zu 14 % unter 4,5, die übrigen Titel höchstens zu 5 %. ![Rollrasen verlegt](belege/bildunterschrift-hell.png)
- **Bezug zur Gestaltung:** `docs/design-system.md` sieht `scrim` für Überlagerungen auf Bildern vor. Der Verlauf ist auf Höhe der Schrift aber schon zu durchsichtig.
- **Empfehlung:** Den Verlauf hinter der Schrift kräftiger halten oder die Titel wie „Vorher“ und „Nachher“ auf eine dunkle Fläche setzen. Diese erreichen mindestens 6,0.

#### P1-5: Unterste Footer-Zeile knapp unter dem Mindestkontrast
- **Bereich:** Barrierefreiheit · **WCAG:** 1.4.3 (AA)
- **Fundstelle:** `ContactSection.vue:244` (Copyright, Impressum, Datenschutz)
- **Auswirkung:** Die Links zu den Rechtsseiten sind mit 11 px klein und zugleich blass. Der Abstand zum Grenzwert ist gering. Die Einstufung als P1 folgt der Regel „WCAG-AA-Verstoß“, praktisch wiegt der Fund leichter als die anderen.
- **Beleg:** 4,43 im Hellmodus statt 4,5, von axe-core bestätigt. Im Dunkelmodus 5,15.
- **Empfehlung:** Deckkraft der Schrift von 55 auf 65 % anheben.

### P2

#### P2-1: Regler bleibt beim Ziehen mit der Maus hängen
- **Bereich:** Umsetzung
- **Fundstelle:** `GallerySectionItem.vue:36–61` und `:104`
- **Auswirkung:** Der Regler stoppt nach wenigen Pixeln und folgt danach der Maus, obwohl keine Taste gedrückt ist. Umweg: langsam am runden Griff ziehen.
- **Beleg:** Chromium, 1280 px, Ziehen über 150 px, Ziel rund 78 %:

  | Greifpunkt | Ergebnis |
  |---|---|
  | Griff, Schritte von 1, 3 oder 10 px | 78,4 % (richtig) |
  | Griff, schneller Ruck (20 px je Schritt) | bleibt bei 53,9 % |
  | weiße Linie, 120 px unter dem Griff | bleibt bei 51,3 % |

  In den beiden letzten Fällen startet der Browser sein eigenes Bild-Ziehen (`dragstart`). In Firefox trat es beim schnellen Ziehen am Griff nicht auf. In WebKit brach der Test genau in diesen beiden Fällen ab, das Ergebnis ist dort offen.
- **Empfehlung:** Bild-Ziehen des Browsers unterbinden und auf Pointer-Ereignisse mit Capture umstellen.

#### P2-2: Regler folgt nach einer abgebrochenen Berührung dem Scrollen
- **Bereich:** Responsive Design
- **Fundstelle:** `GallerySectionItem.vue:50–60`, `touchcancel` wird nicht behandelt
- **Auswirkung:** Unterbricht das Handy das Ziehen, etwa durch einen Anruf, verschiebt der nächste Wisch den Regler ungewollt.
- **Beleg:** Simulierte Berührung bei 375 px, zweimal gleich: Nach dem Abbruch steht der Regler bei 61,7 %, nach einem normalen Scrollwisch an anderer Stelle bei 15,7 %.
- **Empfehlung:** Bei Abbruch genauso aufräumen wie beim Loslassen. Mit P2-1 zusammen lösbar.

#### P2-3: Dauerbewegungen laufen trotz „reduzierter Bewegung“ weiter
- **Bereich:** Barrierefreiheit · **WCAG:** Bezug zu 2.2.2 (A)
- **Fundstelle:** `HeroSection.vue:209` (Hintergrundform), `:243` (Zweig) und `:148` (pulsierender Punkt), `ServicesSection.vue:170` (Farn), `app/assets/css/main.css:78` (weiches Scrollen)
- **Auswirkung:** Wer Bewegung im System abgeschaltet hat, etwa wegen Schwindel, sieht weiter schwankende Pflanzen und weite Scrollfahrten.
- **Beleg:** Mit `prefers-reduced-motion: reduce` laufen auf der Startseite vier endlose Animationen, genauso viele wie ohne. `scroll-behavior` bleibt `smooth`. Logo-Intro und automatischer Wischeffekt halten sich an die Einstellung.
- **Einstufung:** P2, weil die Bewegungen klein und rein dekorativ sind.
- **Empfehlung:** Diese vier Animationen und das weiche Scrollen bei reduzierter Bewegung abschalten.

#### P2-4: Mobiles Menü im Querformat nicht ganz erreichbar
- **Bereich:** Responsive Design
- **Fundstelle:** `app/app.vue:41–43` und `:156–187`
- **Auswirkung:** Auf dem quer gehaltenen Handy liegen Telefonnummer und „Anfragen“ im Menü unterhalb des Bildschirms. Umweg: Handy drehen oder das WhatsApp-Symbol nutzen.
- **Beleg:** Bei 812 × 375 px ist die geöffnete Kopfleiste 466 px hoch. Telefon steht bei 393 px, „Anfragen“ bei 421 px. Nach 1500 px Scrollen bleiben beide genau dort, weil die Leiste stehen bleibt. ![Menü im Querformat](belege/menue-querformat.png)
- **Empfehlung:** Menü auf Bildschirmhöhe begrenzen und in sich scrollen lassen.

#### P2-5: Große Schrift schneidet Überschriften ab
- **Bereich:** Responsive Design · **WCAG:** Bezug zu 1.4.4 (AA)
- **Fundstelle:** `HeroSection.vue:169`, `app/components/LegalPage.vue:19`, dazu `app/assets/css/main.css:81` und `:93`
- **Auswirkung:** Bei stark vergrößerter Schrift fehlt das Ende der Überschrift. Hinscrollen geht nicht, weil seitliches Scrollen gesperrt ist.
- **Beleg:** 375 px breit, Grundschrift vergrößert (`font-size` am `html`-Element). „Datenschutzerklärung“ endet bei 150 % erst bei 417 px, bei 200 % bei 552 px. „Meine Leidenschaft.“ endet bei 175 % bei 402 px. Bei 130 % passt alles. ![Datenschutz bei 200 %](belege/schrift-200-prozent.png)
- **Einordnung:** Normales Zoomen im Browser funktioniert, bei 320 px Breite wird nichts abgeschnitten. Deshalb kein P1.
- **Empfehlung:** Silbentrennung für große Überschriften erlauben und ihre Größe an der Breite begrenzen.

#### P2-6: Viel Skript für eine überwiegend statische Seite
- **Bereich:** Performance
- **Fundstelle:** Größte Skriptdatei des Builds (411 KB, komprimiert 136 KB), `nuxt.config.ts:31` (Styles in jeder Seite)
- **Auswirkung:** Auf schwächeren Handys reagiert die Seite kurz nach dem Laden verzögert.
- **Beleg:** Startseite mobil gedrosselt: 455 bis 551 ms blockierte Rechenzeit, als gut gelten unter 200 ms. 176 KB Skript komprimiert, davon beim Laden und im Intro 62 % des Codes genutzt. Ohne Intro erscheint das Hero-Bild nach 2,9 s, gut wären 2,5 s. Jede Seite enthält außerdem rund 245 KB Styles, beim Impressum 96 % der Datei (komprimiert zusammen 39 KB).
- **Empfehlung:** Untersuchen, was in der größten Datei steckt, und selten Gebrauchtes wie den WhatsApp-Dialog erst bei Bedarf laden. Danach mit gleichem Verfahren nachmessen.

### P3

#### P3-1: Mobiles Menü ohne übliche Hilfen
- **Bereich:** Barrierefreiheit · **Fundstelle:** `app/app.vue:63–73`, `:156–187`
- **Auswirkung:** Tastaturnutzer müssen das Menü über das Symbol schließen, Vorlesesoftware findet es nicht als Navigation.
- **Beleg:** Escape und ein Klick daneben schließen es nicht. Es gibt weder Navigationsbereich noch `aria-controls`. Zwischen Symbol und erstem Menüpunkt liegen vier andere Tab-Halte.
- **Empfehlung:** Als `nav` auszeichnen, Escape unterstützen und das Menü direkt hinter das Symbol setzen.

#### P3-2: Gliederung im Kontaktbereich
- **Bereich:** Barrierefreiheit · **Fundstelle:** `ContactSection.vue:14`, `:203–211`
- **Auswirkung:** Beim Springen über Überschriften klingt „Kontakt“ wie ein Unterpunkt des Einzugsgebiets.
- **Beleg:** Auf eine `h2` folgt direkt eine `h4`, von axe-core bestätigt. „Lass uns quatschen“ ist keine Überschrift. Der Footer liegt innerhalb von `main` und gilt deshalb nicht als Seitenfuß.
- **Empfehlung:** „Lass uns quatschen“ als `h2` auszeichnen, „Kontakt“ als einfaches Label.

#### P3-3: Hero-Bild wird auf normalen Bildschirmen doppelt geladen
- **Bereich:** Performance · **Fundstelle:** `HeroSection.vue:129–143`
- **Auswirkung:** Unnötiges Datenvolumen beim ersten Laden.
- **Beleg:** Bei 1280 px und einfacher Pixeldichte werden die Fassungen mit 576 und mit 288 px Breite geladen. Das Vorladen kennt nur die große. Mobil mit doppelter Dichte tritt es nicht auf.
- **Empfehlung:** Beim Vorladen dieselbe Bildauswahl angeben wie am Bild.

#### P3-4: Reste neben dem Design-System
- **Bereich:** Theming und Umsetzung · **Fundstelle:** `HeroSection.vue:148`, `app/components/AppLogo.vue`, `app/components/TemplateMenu.vue`
- **Auswirkung:** Für Besucher keine, erschwert aber die Pflege.
- **Beleg:** Der grüne Punkt nutzt `#4caf50` statt eines Tokens. `docs/design-system.md` verbietet Hex-Werte im Markup. Die beiden Komponenten werden nirgends verwendet, `docs/stack.md` nennt sie bereits als offen.
- **Empfehlung:** Vorhandenen Grünton nutzen, ungenutzte Dateien löschen.

#### P3-5: Lange Zeilen in den Rechtstexten
- **Bereich:** Umsetzung · **Fundstelle:** `app/components/LegalPage.vue:11`
- **Auswirkung:** Lange Absätze lesen sich am Rechner mühsamer.
- **Beleg:** Rund 86 Zeichen je Zeile bei 1280 px, empfohlen sind 65 bis 75.
- **Empfehlung:** Textspalte etwas schmaler setzen.

## Muster
- **Der Regler ist ein Eigenbau mit drei Funden** (P1-2, P2-1, P2-2). Ein Umbau löst alle zusammen.
- **Die Navigation geht von der Startseite aus** (P1-1). Neue Unterseiten hätten denselben Fehler.
- **Reduzierte Bewegung ist im Skript beachtet, in den Styles nicht** (P2-3).

## Bedienbare Besonderheiten

| Besonderheit | Ergebnis | Was geprüft wurde |
|---|---|---|
| Logo-Intro | ✅ ohne Fund | Vier Größen (375 × 812, 768 × 1024, 1280 × 800, 812 × 375). „Termin anfragen“ liegt überall im Bild. Nach dem Scrollen sitzt das Logo mit 96 px in der Leiste. Kontrast mindestens 6,7 (hell) und 9,9 (dunkel), gemessen bei 1280 px. Bei reduzierter Bewegung läuft es nicht |
| Vorher/Nachher-Regler | ❌ P1-2, P2-1, P2-2 | Maus, simulierte Berührung, Tastatur. Der Wischeffekt beim Scrollen läuft mobil sauber von 100 auf 0 %. Ziehen mit dem Finger funktioniert, die Seite scrollt dabei nicht mit |
| Mobiles Menü | ⚠️ P1-1, P2-4, P3-1 | Öffnet mit Tippen und Enter und meldet seinen Zustand. Auf der Startseite führt der Link zum Abschnitt und schließt das Menü |
| Farbschalter | ✅ ohne Fund | Wechselt per Tastatur, bleibt nach Neuladen und auf den Rechtsseiten erhalten, meldet den aktiven Zustand. Fokus sichtbar |
| WhatsApp-Rückfrage | ⚠️ P1-3 | Titel wird vorgelesen, Tab bleibt im Fenster, Escape schließt, der Fokus kehrt zum Auslöser zurück. Der Link enthält Nummer und Nachricht |

## Barrierefreiheit: Messungen
- **Kontraste:** Alle sichtbaren Texte auf drei Seiten in beiden Modi. Unter dem Grenzwert liegen nur P1-4 und P1-5. Der niedrigste Wert sonst ist 4,94 im Hellmodus („Kontakt“) und 4,80 im Dunkelmodus (Nummern der Leistungen). Impressum und Datenschutz liegen überall mindestens 1,5 über dem Grenzwert.
- **Nur Tastatur:** Startseite bei 1280 und 375 px sowie Impressum mit Tab durchlaufen. Die Reihenfolge ist auf dem Desktop sinnvoll, es gibt keine Falle. Funde: P1-2, P1-3, P3-1.
- **Reduzierte Bewegung:** Funde siehe P2-3. Das Intro entfällt, die Regler stehen fest auf 50 %.
- **Automatische Prüfung mit axe-core:** Impressum und Datenschutz ohne Befund. Auf der Startseite nur P1-5 und P3-2.

## Was gut ist
- WhatsApp, Telefon und E-Mail sind auf der Startseite schnell erreichbar, „Termin anfragen“ steht sofort im Intro.
- Der Dunkelmodus ist eigenständig abgestimmt und hat bessere Kontraste als der Hellmodus.
- Bilder laden in passender Größe, alle außer dem Hero erst bei Bedarf. Beim Laden verschiebt sich fast nichts (0,003 bis 0,007, gut ist unter 0,1).
- Kein seitliches Scrollen bei 320, 375, 768 und 1280 px. Sprungziele landen richtig unter der Leiste.
- Touch-Flächen halten das AA-Mindestmaß ein, durch Größe oder Abstand. Die empfohlenen 44 px erreichen einige nicht (Farbschalter 28 px, Menüsymbol 36 × 43 px).

## Bewusst nicht als Mangel gewertet
- Kleine Labels über Überschriften, Nummern wie „01 / 06“ und Schreibmaschinenschrift: festgelegt in `docs/design-system.md`.
- Schwache Flächen- und Rahmenkontraste im Hellmodus (1,06 und 1,43): dort als bekannte Schuld beschrieben. Betroffen sind Flächen und Trennlinien, kein Text.
- Fehlendes Formular: Nicht-Ziel in `docs/PRD.md`.

## Durchführung

Geprüft wurde der Produktions-Build auf einem lokalen Server, in Chromium ohne sichtbares Fenster. Jede Kombination wurde geladen, durchgescrollt, gemessen und als Bild erfasst:

| Seite | 375 px | 768 px | 1280 px |
|---|---|---|---|
| Startseite | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ |
| Impressum | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ |
| Datenschutz | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ | hell ✅ dunkel ✅ |

✅ heißt geprüft, nicht fehlerfrei. In allen 18 Durchgängen: kein seitliches Scrollen und keine Fehler in der Konsole außer den zwei Vercel-Skripten, die es nur auf der Live-Seite gibt. Die Durchgänge der Startseite liefen ohne Intro (Aufruf mit Sprungmarke), das Intro wurde getrennt geprüft: 375 und 1280 px hell, 768 px und Querformat dunkel. Das Ziehen am Regler lief zusätzlich in Firefox und WebKit.

### Ladezeit

**Laborwerte, keine Messung der Live-Seite.** Lokaler Server mit gzip. Mobil: 375 × 812, doppelte Pixeldichte, 1,6 Mbit/s, 150 ms Verzögerung, vierfach gedrosselter Prozessor. Desktop ungedrosselt.

| Seite | Erster Inhalt | Größter Inhalt | Blockierte Rechenzeit | Übertragen |
|---|---|---|---|---|
| Startseite mobil (3 Läufe) | 528–624 ms | 528–624 ms (Button im Intro) | 455–551 ms | 557 KB |
| Startseite mobil, ohne Intro (1 Lauf) | 676 ms | 2920 ms (Hero-Bild) | 341 ms | 468 KB |
| Impressum mobil (1 Lauf) | 724 ms | 724 ms | 429 ms | 322 KB |
| Datenschutz mobil (1 Lauf) | 752 ms | 752 ms | 388 ms | 351 KB |
| Startseite Desktop (1 Lauf) | 172 ms | 172 ms | 82 ms | 607 KB |

## Grenzen der Prüfung
- **Echtes Safari auf dem iPhone wurde nicht geprüft**, ebenso kein anderes echtes Handy oder Tablet. Berührungen waren simuliert.
- Keine echte Vorlesesoftware (VoiceOver, NVDA, TalkBack). Aussagen dazu stützen sich auf den Seitenaufbau.
- Keine Messung der Live-Seite bei Vercel, auch keine echten Besucherdaten.
- Ruckeln auf schwachen Geräten ist nicht beurteilt.
- P2-1 ist nur in Chromium bestätigt.
- Automatische Treffer des Impeccable-Detektors fehlen, seine Programme wurden wie festgelegt nicht ausgeführt.
- Rechtstexte wurden nicht inhaltlich geprüft.

Nicht bestätigte Vermutungen gibt es keine.

## Mögliche Folge-Issues

Nach Wichtigkeit sortiert, jedes einzeln umsetzbar.

1. **Menü und „Anfragen“ auf Impressum und Datenschutz reparieren** (P1-1)
   Falsch: Die Links bleiben ohne Wirkung. Erwartet: Sie öffnen die Startseite am passenden Abschnitt.
2. **Vorher/Nachher-Regler für alle bedienbar machen** (P1-2, P2-1, P2-2)
   Falsch: Keine Tastaturbedienung, und Ziehen kann hängen bleiben. Erwartet: Der Regler lässt sich mit Pfeiltasten, Klick, Maus und Finger bewegen und endet immer beim Loslassen oder Abbruch.
3. **Sichtbarer Fokus auf „Was ich mache“ und „Abbrechen“** (P1-3)
   Falsch: Der ausgewählte Button ist kaum zu erkennen. Erwartet: Ein Rahmen mit mindestens 3 Kontrast in beiden Farbmodi.
4. **Bildunterschriften der Galerie lesbar machen** (P1-4)
   Falsch: Titel verschwimmen auf hellen Bildern. Erwartet: Mindestens 4,5 Kontrast bei jeder Reglerstellung.
5. **Kontrast der Footer-Zeile anheben** (P1-5)
   Falsch: 4,43 im Hellmodus. Erwartet: Mindestens 4,5 in beiden Modi.
6. **Mobiles Menü im Querformat scrollbar machen** (P2-4)
   Falsch: Telefon und „Anfragen“ liegen außerhalb des Bildschirms. Erwartet: Alle Einträge sind bei 812 × 375 px erreichbar.
7. **Reduzierte Bewegung vollständig beachten** (P2-3)
   Falsch: Vier Animationen und weiches Scrollen laufen weiter. Erwartet: Bei dieser Einstellung bewegt sich nichts von selbst.
8. **Überschriften bei großer Schrift umbrechen** (P2-5)
   Falsch: Bei 375 px und 150 bis 200 % Schriftgröße wird Text abgeschnitten. Erwartet: Überschriften bleiben vollständig lesbar.
9. **Skriptmenge der Startseite senken** (P2-6)
   Falsch: Rund 500 ms blockierte Rechenzeit im gedrosselten Test. Erwartet: Unter 200 ms bei gleichem Messverfahren.
