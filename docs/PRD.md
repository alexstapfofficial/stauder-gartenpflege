# PRD – Stauder Gartenpflege

> Nachträglich erstellt. Die Seite war zum Zeitpunkt dieses Dokuments bereits
> gebaut und live; Vision, Zielgruppe und Kernfunktionen sind aus Code und
> Inhalten abgeleitet, Erfolgskriterien und Nicht-Ziele mit dem Betreiber
> abgestimmt.

## Vision

Fabian Stauder pflegt als Einpersonenbetrieb Gärten im Spessart. Die Website
ist sein Schaufenster und sein Erstkontakt: Sie soll zeigen, dass hier ein
Mensch arbeitet und nicht eine Firma — derselbe Ansprechpartner vom ersten
Anruf bis zum letzten Laubsack. Keine anonyme Dienstleisterseite, sondern
eine persönliche Visitenkarte, die Vertrauen schafft, bevor jemand anruft.

## Zielgruppe

Private Gartenbesitzer im Umkreis von rund 18 km um Mönchberg — Röllbach,
Eschau, Schmachtenberg, Collenberg und Umgebung. Menschen, die ihren Garten
nicht selbst pflegen können oder wollen und einen verlässlichen Handwerker
suchen, den sie persönlich kennen. Die Hemmschwelle liegt beim ersten
Kontakt: Man will wissen, mit wem man es zu tun hat, bevor man jemanden auf
sein Grundstück lässt.

## Kernfunktionen

Ein Einseiter, der die Leistungen zeigt, mit Vorher-Nachher-Bildern belegt,
was dabei herauskommt, und den Ablauf einer Beauftragung erklärt. Der Weg zur
Anfrage ist bewusst kurz und formularlos: WhatsApp, Telefon oder E-Mail,
direkt aus jedem Abschnitt erreichbar. Alle Inhalte liegen in Nuxt Content
und sind über Nuxt Studio pflegbar, damit Texte und Bilder ohne Entwickler
änderbar bleiben.

## Erfolgskriterien

Die Seite gilt als erfolgreich, wenn **regelmäßig Erstkontakte eingehen** —
über WhatsApp, Telefon oder E-Mail. Das ist das einzige Ziel, auf das die
Seite hinarbeitet: Jeder Call-to-Action führt auf genau einen dieser drei
Wege.

Gezählt wird manuell. Die Seite misst das nicht, und sie soll es auch nicht:
Es gibt kein Formular, keinen Funnel und kein Conversion-Tracking.

## Rahmenbedingungen

- **Team:** eine Person, nebenher. Alles muss ohne Entwickler pflegbar bleiben.
- **Datenschutz:** DSGVO. Keine Formulare und keine Konten, also keine
  Nutzerdaten in eigener Hand. Erhoben werden Server-Logs beim Hoster sowie
  Reichweitendaten über Vercel Web Analytics und Speed Insights — letztere
  derzeit auf Grundlage berechtigten Interesses, siehe `PROJ-1`. Der
  Erstkontakt über WhatsApp ist in der Datenschutzerklärung gesondert
  beschrieben; dort werden Telefonnummer, Profilname und Nachrichteninhalt
  verarbeitet, und WhatsApp kann Metadaten in die USA übermitteln.
- **Hosting:** Vercel, serverseitige Ausführung in Frankfurt am Main (`fra1`).
  Statische Inhalte werden über das weltweite CDN des Anbieters ausgeliefert,
  eine Verarbeitung außerhalb der EU ist dadurch möglich.
- **Rechtstexte:** Impressum und Datenschutzerklärung sind vorhanden, aber
  noch nicht juristisch geprüft. Offen sind USt-IdNr., Handwerkskammer, ein
  Satz zur Verbraucherstreitbeilegung sowie die Frage, ob WhatsApp Ireland
  Limited oder Meta Platforms Ireland als Anbieter zu nennen ist.

## Nicht-Ziele

- **Kein Kontaktformular.** Der direkte Draht ist Teil des Versprechens; ein
  Formular würde eine Antwortzeit suggerieren, die ein Einpersonenbetrieb
  nicht garantieren kann — und Daten erheben, die sonst nirgends anfallen.
- **Keine Terminbuchung und kein Kundenkonto.** Jeder Auftrag beginnt mit
  einer kostenlosen Besichtigung vor Ort, nicht mit einem Kalenderslot.
- **Kein Shop, keine Preise online.** Angebote entstehen nach Besichtigung,
  transparent nach Stunden, Material und Entsorgung.
- **Kein Blog und keine Mehrsprachigkeit.** Das Einzugsgebiet ist
  deutschsprachig und 18 km groß.
- **Keine Ausweitung des Gebiets über die Seite.** Weitere Entfernungen
  werden im Gespräch geklärt, nicht beworben.
