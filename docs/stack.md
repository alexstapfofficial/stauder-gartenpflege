# Stack – Stauder Gartenpflege

> Nachträglich dokumentiert. Der Stack stand bereits; hier ist festgehalten,
> was tatsächlich im Repo läuft, nicht was empfohlen würde.

## Entscheidung

| | |
|---|---|
| **Art des Produkts** | Statisch vorgerenderte Marketing-Website, ein Seiteninhalt plus zwei Rechtsseiten |
| **Sprache / Runtime** | TypeScript, Node.js |
| **Framework** | Nuxt 4 (`compatibilityDate: 2025-01-15`), `app/` als srcDir |
| **UI** | TailwindCSS v4 (CSS-first, **kein** `tailwind.config.js`) + Nuxt UI v4 (Reka UI) |
| **Inhalte** | Nuxt Content v3, Collections in `content.config.ts`, über Nuxt Studio pflegbar |
| **Datenhaltung** | Keine. Inhalte liegen als Markdown im Repo; `better-sqlite3` ist nur der lokale Index von Nuxt Content |
| **Login** | Keiner. Es gibt keine Konten und keine Nutzerdaten |
| **Bilder** | `@nuxt/image` mit IPX, Quellformat WebP |
| **Schriften** | `@nuxt/fonts` über Nuxt UI (Geist, Instrument Serif, Fraunces, Great Vibes; Zuweisung in `main.css`) + Geist Mono lokal aus `public/fonts/` |
| **Tests** | **Keine.** Kein Testframework installiert, kein `test`-Script — siehe „Offene Punkte" |
| **Lint** | `@nuxt/eslint`, Flat Config in `eslint.config.mjs`, stylistic mit `commaDangle: never` und `braceStyle: 1tbs` |
| **Typecheck** | `nuxt typecheck` (vue-tsc) |
| **Paketmanager** | **pnpm** 10.33.0 (`packageManager` in `package.json`) |
| **Hosting** | Vercel, Region `fra1` (Frankfurt) über `vercel.json` |
| **Monitoring** | `@vercel/analytics` und `@vercel/speed-insights` |

## Stack-Packs

**keine.** Die Packs der Software Factory unter
`workflows/starter-kit/stacks/` sind von hier aus nicht einsehbar, und für
Nuxt ist keiner bekannt. Die Konventionen stehen deshalb direkt unten,
statt auf einen Pack zu verweisen.

## Konventionen

### Verzeichnisse
- `app/components/content/` → MDC-Komponenten für Nuxt Content und Studio.
  Namen in PascalCase, im Markdown als `::kebab-case` angesprochen.
- `app/components/` → generische UI-Bausteine (`ThemeToggle`, `LegalPage`).
  Es gibt bewusst **keine** `components/ui/`-Ebene.
- `app/composables/` → wiederverwendbare reaktive Logik, `use*.ts`.
- `app/constants/` → Magic Strings und Konfigurationswerte.
- `content/` → redaktionelle Inhalte. Hier liegt die Wahrheit für Texte,
  Bilder und Kontaktdaten, **nicht** im Code.

### Regeln, die hier mehr als einmal wehgetan haben
- **Tailwind v4, nicht v3.** Kein `@apply` in scoped styles ohne
  `@reference`. Farben ausschließlich über die Tokens in
  `app/assets/css/main.css` (`bg-bg`, `text-ink`, `border-line`, …).
- **Auf der Startseite kein `UApp`, `UButton`, `UIcon`.** Sie bringen
  Varianten-Logik, Overlays und Icon-Laufzeit schon beim Laden mit (#22).
  Stattdessen `PillLink`, `SiteIcon` (Zeichnungen in `constants/icons.ts`)
  und die eigenen `ProseP`/`ProseEm`. Nuxt UI steckt nur noch in der
  WhatsApp-Rückfrage, die `WhatsappDialogLoader` beim ersten Klick lädt.
  Wer Toasts oder Tooltips braucht, muss `UApp` wieder einsetzen.
- **Nuxt UI überschreibt Hover-Klassen.** Eigene Farben auf `UButton`
  brauchen `hover:` und `active:` explizit, sonst gewinnt tailwind-merge
  mit `hover:bg-primary/75`.
- **`:prose="false"` bei `<ContentRenderer>` für die Rechtsseiten**, sonst
  ersetzt Nuxt UI die Überschriften durch Prose-Komponenten und verwirft
  die Klassennamen des Generators.
- **Composables in `.ts` verlieren den Nuxt-Kontext über `await`.** Nur
  `<script setup>` stellt ihn wieder her. Siehe `useLegalPage.ts`:
  `useNuxtApp()` vor dem `await` greifen, danach `runWithContext()`.
- **Collections werden beim Start des Dev-Servers gebaut.** Nach Änderungen
  an `content.config.ts` den Server neu starten und `.nuxt/content` löschen,
  sonst 404.
- **Telefonnummer und WhatsApp-Nachricht** stehen genau einmal in
  `app/constants/contact.ts`; alles andere wird daraus abgeleitet. Die
  Vorkommen in `content/` sind redaktionell und bewusst getrennt.

## Umgebungsvariablen

Keine. Die Anwendung erwartet zur Laufzeit nichts aus der Umgebung — es gibt
keine Schlüssel, kein Backend und keine Konten. `@vercel/analytics` und
`@vercel/speed-insights` konfigurieren sich über die Plattform selbst.

## Befehle

```bash
pnpm install          # inkl. postinstall: nuxt prepare
pnpm dev              # Dev-Server
pnpm build            # Produktions-Build, prerendert /, /datenschutz, /impressum
pnpm preview          # gebauten Output lokal starten
pnpm lint             # eslint .
pnpm typecheck        # nuxt typecheck
```

## Offene Punkte

- **Keine Tests.** `.factory/setup.json` enthält deshalb keinen
  `test`-Check. Ein Vitest-Setup für `constants/` und `composables/` wäre
  der naheliegende Einstieg, ist aber bewusst noch nicht eingeplant.
- **Zwei Lockfiles.** `pnpm-lock.yaml` und `package-lock.json` liegen beide
  im Repo und sind derzeit konsistent mit `package.json`. `packageManager`
  weist auf pnpm; `package-lock.json` ist Altlast und könnte weg.
- **`app/components/AppLogo.vue` und `TemplateMenu.vue`** werden nirgends
  referenziert.
