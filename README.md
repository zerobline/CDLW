# lebendeworte.org

Website des Clubs der lebenden Worte. Reines HTML, CSS und JavaScript, ohne Baukasten und ohne Build-Schritt.
Netlify veröffentlicht den Ordner `site/` bei jeder Änderung im Produktions-Branch.

## Wo ändere ich was?

| Was | Datei |
| --- | --- |
| Startseite | `site/index.html` |
| Nächstes Treffen | `site/naechstes-treffen/index.html` |
| Weitere Seiten | `site/<seitenname>/index.html` |
| Farben, Schriften, Abstände | `site/css/style.css` (Farben ganz oben) |
| Menü, Cookie-Hinweis, Karte, Formular | `site/js/main.js` |
| Bilder | `site/images/` |

Kopf- und Fusszeile stehen in jeder Seite. Änderungen daran in allen `index.html` und in `404.html` machen.

## Lokal ansehen

    python3 -m http.server 8000 --directory site

Danach http://localhost:8000 öffnen.

## Netlify

- **Einstellungen** kommen aus `netlify.toml` (kein Build-Befehl, Ordner `site`).
- **Kontaktformular**: läuft über Netlify Forms. In Netlify unter *Forms* die Formularerkennung einschalten, neu veröffentlichen
  und eine E-Mail-Benachrichtigung einrichten. Ohne diese Schritte kommen keine Nachrichten an.
- **Tracking** (Google Analytics, Tag Manager, Hotjar) startet erst nach Zustimmung im Cookie-Hinweis.

## Suchmaschinen

- Neue Seiten in `site/sitemap.xml` eintragen.
- `test-ii`, `startseite-ii` und `nachstes-treffen-ii` sind alte Seiten und mit `noindex` von der Suche ausgeschlossen.
- Vorschaubild beim Teilen: `site/images/vorschau-1200x630.jpg`.

## Bildnachweis

`site/images/haken.svg`: [Twemoji](https://github.com/jdecked/twemoji), Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
