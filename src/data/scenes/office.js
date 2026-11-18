import { endingByPoints } from "../routing";

export const officeScenes = {
  // ---------- QUIZ SCENE ----------
  q1: {
    type: "quiz",
    background: "office",
    characters: [{ id: "Interviewer" }],
    question: "...",
    choices: [
      { text: "A) Hello!",              next: "q3", effects: { affection: 2 } },
      { text: "B) ...",                 next: "q2", effects: { affection: 0 } },
      { text: "C) Good morning.",       next: "q2", effects: { affection: 1 } },
    ],
  },

  // ---------- TYPED-ANSWER SCENE ----------
  // The player types; the first entry in `answers` whose `match` fits is used.
  // If nothing fits, `fallback` is used. Both work like a normal choice
  // (`next` can be an id or a function, `effects` change the points).
  q3: {
    type: "text",
    background: "office",
    characters: [{ id: "interviewer" }],
    question: "She asks: \"What's your name?\"",
    placeholder: "Type a name...",
    answers: [
      { match: ["red", "pink"], next: endingByPoints, effects: { affection: 2 } },
      { match: /blue|green/,    next: endingByPoints, effects: { affection: 1 } },
      { match: "my dad works here",        next: "secret_scene" }, // jump to a special scene
    ],
    fallback: { next: endingByPoints, effects: { affection: 0 } },
  },
};
