
# Game Jam Website

Die Seite im Ordner `web-dev` ist nicht live, die aktuelle Website befindet sich im `/web` Ordner. \

Das verwendete Astro Framework unterstützt SSR, Ausgabe der Website als statische Website.\
Mit dem Game Jam Styling wurde eine React Website mit React, Shadcn und RadixUI erstellt, diese Komponente werden hier weiterverwendet. \
Ziel: Komponente wiederverwenden und so leichter neuen Inhalt mit einheitlichem Design erstellen. Bessere Übersicht als wenn alles in einer .html Datei ist.\
Kein schlechtes CSS (keine #ids referenzieren!), jedoch unschöner Tailwind Code möglich.\
Wieso TS Lösung und nicht andere Programmiersprache? Weil es sich so gut und einfach dafür eignet, wenig Einarbeitungsaufwand, viele Tools vorhanden. Und am Schluss wird es zu einer HTML,CSS,JS Seite gebaut.

## TODO

vor release 2027
- [ ] Abstände zwischen Text und HTML Tags (z.B. `text und<a href..>`)
- [ ] alle Links im Text korrekt anzeigen
- [ ] Docker Build automatisieren https://docs.astro.build/en/recipes/docker/
  - (ich habe jetzt einfach den `dist` Ordner zu `/web` kopiert)
  - [ ] Dockerfile erstellen
  - [ ] Dateien von game-jam-2027/web-dev zu /web verschieben

hohe Priorität
- [ ] Bildergalerie für Fotos erstellen
  - [ ] https://docs.astro.build/en/recipes/build-custom-img-component/
- [ ] Anmeldeformular `SignupForm.astro`
  - [ ] JS für Signup in Astro umsetzen
  - [ ] Formular verbessern (vorhandene Komponente nutzen, Styling, Inhalt?)
  - [ ] Testing
    - [ ] Test für Formular erstellen (unit test? manueller test mit email vereinfachen? Fehlermeldung oder Erfolg wird angezeigt)
    - [ ] Mobilansicht lighthouse Test: sicherstellen dass gesamter Inhalt lesbar ist auf Mobile (ausser das Game-Jam-Game)

sobald möglich
- [ ] UI Reference von Game Jam Planner?
- [ ] Programm `Program.astro` anpassen und anzeigen : gesammeltes Feedback umsetzen
- [ ] minecraftia Font ersetzen mit schönerer Schriftfamilie (selber anpassen, weil ich keine bessere Font finde?)
- [ ] itch io game selber hosten ohne iframe (Dateien sind vorhanden)
- [ ] static.css auflösen
- [ ] Game Jam Planner React Elemente von React ablösen?
- [ ] HTML head meta elemente auslagern (komponente?)
- [ ] Youtube Videos nur laden und anzeigen wenn Cookies akzeptiert

---------------


## Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

