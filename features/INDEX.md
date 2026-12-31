# Feature-Karte – Stauder Gartenpflege

> Die Seite war bei Anlage dieser Karte bereits gebaut und live. Was schon
> steht, ist unten als Bestand aufgeführt und bekommt rückwirkend **keine**
> IDs — die Karte führt ab hier nur, was noch ansteht.

## Roadmap

| ID | Feature | Status | Ordner |
|---|---|---|---|
| PROJ-1 | Einwilligung für Web-Analytics | Roadmap | |
| PROJ-2 | Logo-Intro | Approved | features/PROJ-2-logo-intro/ |
| PROJ-3 | Einheitliche, dezentere Ecken | Approved | features/PROJ-3-einheitliche-ecken/ |
| PROJ-4 | Impeccable-Audit der Website | Architected | features/PROJ-4-impeccable-audit/ |

### PROJ-1 im Kern

`@vercel/analytics` und `@vercel/speed-insights` laufen derzeit ohne
Einwilligung auf Grundlage berechtigten Interesses. Deutsche
Aufsichtsbehörden bewerten das bei Analyse-Werkzeugen teils anders. Zu
entscheiden ist zwischen zwei Wegen:

- **Einwilligungsbanner** — beide Skripte erst nach aktiver Zustimmung
  laden, Widerruf jederzeit möglich, Datenschutzerklärung entsprechend
  anpassen.
- **Entfernen** — beide Pakete ausbauen. Kostet die Reichweitenmessung,
  macht das Thema aber ersatzlos erledigt und passt dazu, dass die Seite
  ihren Erfolg ohnehin nicht misst (siehe PRD, Erfolgskriterien).

Die Entscheidung gehört in die Spec, nicht hierher.

## Bau-Reihenfolge

`P0: PROJ-1`

Keine Abhängigkeiten. PROJ-1 ist der einzige offene Punkt mit echtem
Risiko, weil die Seite live ist.

## Nächste freie ID

`PROJ-5`

## Bestand (bereits gebaut, ohne ID)

- Startseite als Einseiter: Hero, Leistungen, Über mich, Ablauf,
  Vorher-Nachher-Galerie, Einzugsgebiet, Kontakt-Footer
- Rechtsseiten `/impressum` und `/datenschutz`, geteilt über `LegalPage`
  und `useLegalPage`
- Inhalte in Nuxt Content, über Nuxt Studio pflegbar
- Navigation mit zentriertem Logo auf Halbkreis
- Hell/Dunkel-Schalter, Präferenz per Cookie
- Scroll-gesteuerter Vorher-Nachher-Wipe, nur unter 1024 px
- WhatsApp als Erstkontakt: Icon in der Navigation, Hero-CTA unter 1024 px,
  Inline-Link im Ablauf-Text

## Zurückgestellt

Beim Anlegen der Karte bewusst **nicht** aufgenommen — hier notiert, damit
sie nicht verlorengehen:

- **Lokale SEO-Sichtbarkeit**: strukturierte Daten (LocalBusiness),
  Einzugsgebiet und Leistungen maschinenlesbar, Google Business
- **Hellmodus-Kontrast**: Flächen 1,06 und Rahmen 1,43 sind schwächer als
  der Dunkelmodus vor seiner Überarbeitung
- **Testabdeckung**: kein Framework vorhanden, `.factory/setup.json` hat
  deshalb keinen `test`-Check
- **Juristische Durchsicht** der Rechtstexte: USt-IdNr., Handwerkskammer,
  Verbraucherstreitbeilegung, WhatsApp Ireland Limited gegen Meta Platforms
  Ireland, DPF-Status von Vercel
