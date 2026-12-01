# SPOTTED – Regeln für KI-Assistenten (Claude Code, Codex) und das Team

SPOTTED ist eine ortsbasierte Entdeckungs-Plattform (Hochschulprojekt HdM, WS 2026/27).
Stack: AdonisJS 7 (MVC) · Edge-Templates · Lucid ORM · SQLite · Vite · Alpine.js.
Oberfläche komplett auf **Deutsch**, Ansprache in der **Du-Form**.

## Woher das Design kommt

- **Figma-Datei „SPOTTED“** (fileKey `Zi5OXaN7XyCpKMZKo4wum9`)
  - Seite **Components** – alle Komponenten mit Varianten und Regeln (links Basis, rechts zusammengesetzt).
  - Seite **Screens** – alle Seiten als Sektionen **P01–P14** (gleiche Nummern wie im Page Flow), jeder Zustand als Desktop- (1440) und Mobil-Frame (360). Gelbe „Notiz fürs Team“ neben den Frames lesen!
- Beim Umsetzen einer Seite: In Figma Rechtsklick auf den Frame → „Copy link to selection“ → Link an Claude Code geben (Figma MCP Server). Nur den Frame verlinken, nicht die ganze Datei.
- Funktional verbindlich ist die **Page Definition** (PDF). Bei Widerspruch gilt die Page Definition.

## Styling-Regeln (wichtig)

1. **Nur Design Tokens verwenden.** Alle Werte stehen in `resources/css/tokens.css` (aus Figma erzeugt).
   - Farben: semantische Tokens wie `var(--bg-surface)`, `var(--text-secondary)`, `var(--action-primary)`, `var(--status-error-text)`.
   - **Keine Hex-Werte**, keine Primitives (`--green-600`, `--coral-600` …) in Komponenten.
   - Abstände: `var(--gap-…)`, `var(--padding-…)`, `var(--layout-…)`; Radien: `var(--radius-button)`, `var(--radius-card)` …
   - Schatten nur für schwebende Elemente: `var(--elevation-sm|md|lg)`.
2. **`tokens.css` nie von Hand ändern.** Änderungen in Figma machen und die Datei neu erzeugen.
3. **Typografie:** Klassen aus `resources/css/base.css` – `.type-display`, `.type-h1`, `.type-h2`, `.type-h3`, `.type-body`, `.type-body-small`, `.type-label`, `.type-button`, `.type-caption` – oder die Tokens `--font-size-…`/`--line-height-…`. Überschriften: Bricolage Grotesque (`--font-display`), Text: DM Sans (`--font-body`).
4. **Mobile first.** Grundstyles für Mobil, dann `@media (min-width: 768px)` (Tablet + Desktop) und `@media (min-width: 1200px)` (Desktop). Keine horizontale Scrollleiste ab 360 px.
5. **Layout-Helfer** aus `base.css`: `.page-container` (max. 1200 px, Seitenrand), `.page-main`, `.page-narrow` (Formulare, 8 von 12 Spalten), `.card-grid` (Spot-Karten 1/2/3 Spalten), `.grid`.
6. **Kein Dark Mode.** SPOTTED hat nur ein helles Theme.
7. **Schriften** kommen über npm (`@fontsource-variable/…`), **keine Google-Fonts-Links** (DSGVO).
8. **Icons:** nur Lucide über edge-iconify, z. B. `@svg('lucide:map-pin', { width: 20, height: 20 })`. Strichstärke 2, Farbe über `currentColor`.
9. Die alten Starter-Kit-Variablen (`--ink`, `--paper`, `--card`, `--sp-…`) sind nur eine Brücke für bestehende Seiten. **Neuen Code direkt mit SPOTTED-Tokens schreiben.**

## Barrierefreiheit

- Icon-Buttons ohne sichtbaren Text immer mit `aria-label`.
- Sichtbarer Fokus (`:focus-visible`, kommt aus `base.css`) nicht entfernen.
- Formulare: Fehler direkt am Feld (`aria-describedby`) **und** bei mehreren Fehlern eine Zusammenfassung oben (Alert „Fehler“, `role="alert"`).
- Aktuelle Seite in der Pagination: `aria-current="page"`. Umschalter (Folgen, Abstimmen, Filter): `aria-pressed` bzw. `aria-expanded`.

## Seiten-Layout

- **Jede Seite** nutzt das gemeinsame Layout: `@layouts.app({ title: 'Mein Profil' })` … `@end`
  (`components/layouts/app.edge`). Es bringt den Header, `<main class="page-container page-main">`,
  den Tab-Titel „… – SPOTTED“ und die Meldungen (Flash) mit. Kein eigenes `<html>`-Gerüst pro Seite.
- Der **Header** (`components/site_header.edge`) zeigt je nach Status Gast / Angemeldet / Admin.
  Abmelden und Passwort ändern stehen **nicht** im Header, sondern im Menü ⚙ auf „Mein Profil“.
- „+ Spot posten“ verlinkt auf die Route **`spots.create`** (zurzeit ein Platzhalter in `start/routes.ts`).
  Beim Umsetzen von „Spot erstellen“ den Routennamen beibehalten.
- **Prüfung im Browser** (Alpine) ist nur Komfort: gleiche Regeln und Texte wie in `app/validators/*`, der Server prüft immer mit.
  Werte aus der Datenbank nie direkt in JavaScript schreiben, sondern über `data-*`-Attribute übergeben (XSS).
- Es gibt **kein Dashboard**: Nach Login und Registrierung geht es zum Feed (`home`).

## Komponenten: Figma → Edge

| Figma-Komponente                                           | Edge-Datei                                                        | Status               |
| ---------------------------------------------------------- | ----------------------------------------------------------------- | -------------------- |
| Button (Primary/Secondary/Text/Destructive · Medium/Small) | `components/button.edge` · `css/components/button.css`            | ✅ fertig            |
| Icon-Button (Secondary/Ghost)                              | `components/icon_button.edge` · `css/components/icon-button.css`  | ✅ fertig            |
| Input (Text/Password/Select/Search)                        | `components/field/*`, `input/control.edge`, `select/control.edge` | vorhanden – anpassen |
| Textarea                                                   | `components/textarea/control.edge`                                | vorhanden – anpassen |
| Alert (Fehler/Erfolg/Hinweis)                              | `components/alert/*`                                              | vorhanden – anpassen |
| Avatar (S/M/L · Foto/Initialen)                            | `components/avatar.edge` · `css/components/avatar.css`            | ✅ fertig            |
| Logo (Platzhalter „SPOTTED“)                               | `components/logo.edge` · `css/components/logo.css`                | ✅ fertig            |
| Nav-Item / Reiter                                          | `components/nav_link.edge` · `css/components/nav-item.css`        | ✅ fertig            |
| Header (Gast/Angemeldet/Admin · Desktop/Mobil)             | `components/site_header.edge` · `css/components/site-header.css`  | ✅ fertig            |
| Chip, Feed-Switch, Badge                                   | `components/chip.edge`, `feed_switch.edge`, `badge.edge`          | neu                  |
| Spot-Card (Feed/Gespeichert/Eigene)                        | `components/spot_card.edge`                                       | neu                  |
| Pagination                                                 | `components/pagination.edge`                                      | neu                  |
| Empty State (L/S)                                          | `components/empty_state.edge`                                     | neu                  |
| Autocomplete-Liste, Foto-Upload                            | `components/autocomplete.edge`, `photo_upload.edge`               | neu                  |
| Abstimmung, Abstimmungs-Balken                             | `components/vote.edge`                                            | neu                  |
| Kommentar, Kommentar-Eingabe                               | `components/comment.edge`, `comment_form.edge`                    | neu                  |
| Menü (Neutral/Mit Gefahr)                                  | `components/menu.edge` · `css/components/menu.css`                | ✅ fertig            |
| Foto-Vorschau (Typ/Größe prüfen, Vorschau)                 | Alpine `imagePreview` in `resources/js/app.js`                    | ✅ fertig            |
| Feld-Regel (Live-Hinweis, z. B. „Mindestens 8 Zeichen“)    | `css/components/field-rule.css` (`.field-rule`, `.is-ok`)         | ✅ fertig            |
| Dialog (Löschen bestätigen)                                | `components/dialog.edge`                                          | neu                  |

**Alle fertigen Komponenten mit Beispielen: Seite `/styleguide`** (`pages/styleguide.edge`). Neue Komponenten dort ergänzen.
CSS pro Komponente in `resources/css/components/<name>.css`, in `app.css` importieren.

Varianten in Edge als Props abbilden, Namen wie in Figma (z. B. `type: 'primary'`, `size: 'small'`). CSS-Klassen nach BEM: `.button`, `.button--primary`, `.spot-card__title`.

## Seiten (Page Flow P01–P14)

P01 Feed · P02 Spot-Detail · P03 Spot erstellen · P04 Spot bearbeiten · P05 Öffentliches Profil · P06 Mein Profil · P07 Profil bearbeiten · P08 Passwort ändern · P09 Gespeichert · P10 Login · P11 Registrierung · P12 Admin-Bereich · P13 Kategorien verwalten · P14 Fehlerseiten 403/404.

## Verhalten (aus den Notizen in Figma)

- **Feed:** Suche immer sichtbar; Stadt, Hauptkategorie, Unterkategorien im aufklappbaren Filter-Panel (`<details>` oder Alpine, `aria-expanded`), „Filter · 2“ zeigt aktive Filter. Alle Filter und die Seite stehen in der URL (`?q=&city=&category=&sub=&page=`). Neueste zuerst, 12 Spots pro Seite. Stadt im Titel nur aus dem Filter – kein Standort-Tracking.
- **Spot-Detail:** rechte Spalte (Abstimmung, Speichern, „Dein Spot“) ab 768 px `position: sticky`. Eine Stimme pro Person und Spot, änderbar; eigene Spots nicht bewertbar. Abstimmen asynchron (fetch) mit Formular-Fallback.
- **Spot erstellen/bearbeiten:** Unterkategorie mit Vorschlägen; vor dem Speichern normalisieren (klein, ohne Akzente/Leerzeichen-Dopplung), keine Dopplungen. Foto optional, max. 1, Vorschau sofort, Prüfung im Browser und auf dem Server. Löschen immer über Bestätigungsdialog (`<dialog>`).
- **Gäste:** geschützte Aktionen sind sichtbar und führen zum Login; danach zurück zur Ausgangsseite.
- Alle Formulare mit CSRF-Token und serverseitiger Validierung (VineJS).
