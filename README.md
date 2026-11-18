# Quiz Game Template (React + Vite)

## Run it
    npm install
    npm run dev        # then open the printed local URL
    npm run build      # production build in /dist

## Where things live
    src/main.jsx              entry point
    src/Game.jsx              game state (current scene + points) and goTo()
    src/styles.css            all styling (layers, question box, buttons, animations)
    src/engine/Scene.jsx      builds a scene out of stacked layers; add new scene TYPES here
    src/engine/matches.js     matching rules for typed answers
    src/components/           Choices, QuestionBox, Hotspots, TextAnswer
    src/data/backgrounds.jsx  background components (CSS / img / svg / canvas)
    src/data/characters.jsx   character sprite components
    src/data/routing.js       START_SCENE, INITIAL_STATS, endingByPoints()
    src/data/scenes/          your story: one file per chapter, merged in index.js

## Adding content
- New scene: add an entry to a file in src/data/scenes/ (or create a new file and add it to index.js).
- New scene type: add a case in src/engine/Scene.jsx (and a component in src/components/ if needed).
- New background / character: add it to data/backgrounds.jsx or data/characters.jsx and refer to it by name.
- Branching: any `next` can be a scene id OR a function (stats) => sceneId.
