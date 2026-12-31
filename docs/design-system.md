# Design-System – Stauder Gartenpflege

> Aus dem bestehenden Code abgeleitet, nicht neu erfunden. Die Wahrheit steht
> in `app/assets/css/main.css`; dieses Dokument erklärt, **warum** die Werte
> so sind und wann man welchen nimmt.

## Haltung

Handwerk, nicht Hochglanz. Die Seite soll aussehen wie ein sorgfältig
gepflegter Garten im Spätsommer: warm, ruhig, etwas altmodisch in der
Typografie, ohne Agentur-Glätte. Gegenentwurf zu Stockfoto-Blau und
Bauunternehmer-Orange.

Ein Adjektiv: **bodenständig**.

## Farben

Alle Farben sind Tailwind-v4-Tokens in `@theme static`. **Nie Hex-Werte im
Markup** — immer `bg-bg`, `text-ink`, `border-line` und so weiter.

### Hellmodus

| Token | Wert | Verwendung |
|---|---|---|
| `bg` | `#f4efe6` | Seitenhintergrund, warmes Creme |
| `bg-soft` | `#ebe4d6` | leicht abgesetzte Flächen |
| `cream` | `#faf6ee` | kleine Karten auf dem Hintergrund (Hero) |
| `ink` | `#1d2a22` | Fließtext und Überschriften |
| `ink-soft` | `#4a5649` | Sekundärtext |
| `muted` | `#4a4640` | Labels, Nummern, Monospace-Kleinkram |
| `line` | `#d8cfbd` | Trennlinien, Rahmen, Tag-Umrandungen |
| `accent` | `#2b382e` | Primärgrün (`primary-600`, auch Nuxt-UI-`primary`): Buttons, Hervorhebungen |
| `accent-soft` | `#5b7a4b` | hellere Akzentvariante |
| `accent-ink` | `#f4efe6` | Text **auf** Akzentflächen |
| `sun` | `#d4a94a` | Goldakzent: Schrift nur auf Grün, auf Creme nur als Linie |
| `logo` / `sprout` | wie `accent` / `panel-line`, dunkel `sun` / `accent` | Baumlogo und frische Triebe beim Wachsen (Logo-Intro) |
| `band` / `band-ink` | `#2b382e` / `#f4efe6` | dunkelgrünes Band (Ablauf-Abschnitt) |
| `panel` / `panel-ink` | `#2b382e` / `#f4efe6` | dunkelgrüne Leistungskarte und Text darauf |
| `panel-muted` / `panel-line` | `#d8cfbd` / `#7f9a75` | Nummern bzw. Trennlinien und Tag-Rahmen auf der Karte |
| `panel-accent` | `#f4efe6` | Hover-Fläche und Ranke auf der Karte |
| `eyebrow-line` | `#d4a94a` | Linie vor den Abschnittslabels |
| `footer` / `footer-ink` | `#2b382e` / `#f4efe6` | Footer |
| `scrim` / `scrim-ink` | `#1d2a22` / `#f4efe6` | Überlagerungen auf Bildern |
| `paper` | `#faf6ee` | Aufkleber und Karten über Bildern |

Alle grünen Flächen des Hellmodus und das Logo nutzen **ein** Grün,
`primary-600` (`#2b382e`). Es ist dasselbe wie die Leistungskarte im
Dunkelmodus. Im `logo.svg` steht der Wert fest, bei Änderungen dort mitziehen.

### Dunkelmodus

`.dark` auf `<html>`, gesetzt von `@nuxtjs/color-mode`. Bis zum ersten Klick
auf den Schalter gilt die Systemeinstellung.

Die Dunkelwerte sind **nicht** invertierte Hellwerte. Zwei Regeln, die beim
Überarbeiten erarbeitet wurden und die man nicht brechen sollte:

1. **Flächen bilden eine Helligkeitsleiter**: `bg` (`#161e18`) < `bg-soft`
   (`#202b22`) < `cream` (`#2b382e`). Ohne diese Staffelung verschwimmt
   alles zu einer Fläche — gemessener Flächenkontrast 1,39 statt vorher 1,12.
2. **`line` (`#5d7060`) ist bewusst deutlich heller als jede Fläche.** Sonst
   verschwinden Trennlinien und Tag-Rahmen ganz. Tag-Rahmen-Kontrast 2,31.

Akzent im Dunkelmodus ist das helle Grün `#add592` mit dunklem `accent-ink`
`#0e140f` — das dunkle Grün des Hellmodus wäre unsichtbar.
Kursive Wörter in Überschriften sind im Dunkelmodus golden (`sun`). Im
Hellmodus bleiben sie `accent` und sind golden unterstrichen, weil Gold als
Schrift auf Creme nur 1,9 Kontrast hat. Die Teilüberschriften der
Leistungskarte sind in beiden Modi golden, denn die Karte ist in beiden grün.

### Kontrast-Schuld

Der **Hellmodus** hat mit 1,06 Flächenkontrast (`cream` gegen `bg`) und 1,43
bei den Rahmen (`line`) schwächere Werte als der Dunkelmodus vor seiner
Überarbeitung. Bisher bewusst nicht angefasst, weil nur der Dunkelmodus
beanstandet wurde. Bekannte Schuld, kein Versehen. Die Leistungskarte ist
seit #9 davon ausgenommen: Sie nutzt die `panel`-Farben.

## Typografie

| Token | Schrift | Verwendung |
|---|---|---|
| `--font-display` | Instrument Serif | Überschriften, große Zahlen |
| `--font-sans` | Geist 400–700 | Fließtext |
| `--font-script` | Fraunces 100–900, kursiv | hervorgehobene Wörter in Überschriften |
| `--font-signature` | Great Vibes | Unterschrift im Über-mich-Teil |
| `--font-mono` | Geist Mono (lokal) | Eyebrows, Nummern, Tags — immer `uppercase` mit weitem `tracking` |

Das wiederkehrende Muster einer Sektion: Monospace-Eyebrow in Versalien,
darunter eine Serifen-Überschrift mit **einem** kursiven Wort in Fraunces,
darunter Fließtext in Geist.

`font-display: swap` — Text ist sofort lesbar, auch bevor die Schrift da ist.

## Form und Raum

- **Radien:** Karten, Bilder, Dialoge und Info-Boxen haben einheitlich 16 px:
  `rounded-card`, festgelegt als `--radius-card` in `main.css`. Der Footer
  hat ihn nur oben (`rounded-t-card`). Buttons und Tags sind `rounded-full`.
  - Einzige Ausnahme bei Bildern ist der Bogen im Hero-Porträt. Sein Radius
    ist genau die halbe Bildbreite; größere Werte lassen den Browser auch
    die unteren Ecken verkleinern.
  - In `:ui` und `class` von Nuxt-UI-Komponenten `rounded-(--radius-card)`
    schreiben. `rounded-card` kennt tailwind-merge nicht, dann bliebe der
    Standardradius zusätzlich stehen.
- **Sektionsrhythmus:** `py-16 lg:py-24` (64 / 96 px) für alle Sektionen. Der
  botanische Trenner bringt keinen eigenen Außenabstand mit, der Footer hält
  mit `mt-16 lg:mt-24` denselben Takt.
- **Sektionskopf:** `gap-5 lg:gap-16`, darunter `mb-10 lg:mb-16`; Überschrift
  zu Einleitung `mb-5`, Einleitung höchstens `max-w-lg`.
- **Zeilenhöhe:** Fließtext `leading-relaxed` an der umgebenden Komponente.
  Absätze aus Nuxt Content erben sie (`app.config.ts`).
- **Inhaltsbreite:** `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`.
- **Breakpoint „mobil":** unter **1024 px** (`lg`). Gilt einheitlich für den
  Scroll-Wipe in der Galerie und für den WhatsApp-CTA im Hero.
- **Bilder:** Galerie-Kacheln `aspect-4/5`. Vorher-Nachher-Paare müssen
  **beide auf 4:5 vorliegen und aufeinander registriert sein**, sonst zeigt
  der Wipe zwei verschiedene Gärten statt eines veränderten.

## Botanische Deko

Handgezeichnete SVG-Ranken als absolut positionierte Elemente mit
`opacity-[0.08]`, immer `pointer-events-none` und `aria-hidden="true"`. Sie
sind Textur, nie Information. Im Zweifel weglassen — der Farn hinter dem
Hero-CTA ist genau deshalb entfernt worden.

## Navigation

Eigenbau, kein Nuxt-UI-Bestandteil: Leiste 64 px hoch, in der Mitte ein
96-px-Logo, das auf einem Halbkreis (128 × 64, Radius 64) nach unten aus der
Leiste hängt. Logo und Halbkreis sind konzentrisch zur Unterkante der
Leiste, daraus ergibt sich ringsum gleichmäßig 16 px Luft. Die Haarlinie
unter der Leiste ist an der Ansatzstelle unterbrochen.

Die Leiste bleibt beim Scrollen stehen. Dafür muss `body` bei `overflow-x: clip`
bleiben (`hidden` hebt `sticky` auf). Sprungziele halten über
`scroll-padding-top` Abstand.

Die Abschnitte stehen in `constants/navigation.ts`. Links dorthin gehen in
Bausteinen, die auf allen Seiten erscheinen, über `useSectionLink()`, damit sie
auch von Impressum und Datenschutz zur Startseite führen.

Das mobile Menü ist höchstens so hoch wie der Bildschirm und scrollt bei
Platzmangel in sich. Im Quelltext stehen Menüsymbol und Menü vor der Leiste,
damit Tab direkt vom Symbol in das Menü führt.

Beim ersten Besuch der Startseite wandert das Logo aus dem Intro in die Leiste.
Die Regeln dazu stehen in `logo-intro.css`, Zeiten und Maße in
`constants/logoIntro.ts`.

Im Dunkelmodus ist das Logo einfarbig golden (`sun`): Das SVG dient als Maske
über einer `bg-sun`-Fläche.
