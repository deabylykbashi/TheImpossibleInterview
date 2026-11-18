/* SCENES: merge every scene file here.
   Every scene has:
     type:        "menu" | "map" | "quiz" | "text" | "end"   (add your own in engine/Scene.jsx)
     background:  key of BACKGROUNDS
     characters:  optional array of { id, x, y, w, h } from CHARACTERS
   Per type:
     menu: title, buttons: [{ text, next }]
     map:  prompt, hotspots: [{ label, x, y, w, h, next }]   (x/y/w/h in %)
     quiz: question, choices: [{ text, next, effects: { stat: delta } }]
     text: question, placeholder, answers: [{ match, next, effects }], fallback: { next, effects }
     end:  title, text (string or function of stats), buttons
   "next" is another scene id, OR a function (stats) => sceneId for branching. */
import { menuScenes } from "./menu";
import { officeScenes } from "./office";
import { parkScenes } from "./park";
import { endingScenes } from "./endings";

export const SCENES = {
  ...menuScenes,
  ...officeScenes,
  ...parkScenes,
  ...endingScenes,
};
