export const parkScenes = {
  q2: {
    type: "quiz",
    background: "park",
    characters: [{ id: "interviewer", x: 15 }],
    question: "She asks what you like to do for fun.",
    choices: [
      { text: "A) Reading", next: "q3", effects: { affection: 2 } },
      { text: "B) Gaming",  next: "q3", effects: { affection: 1 } },
    ],
  },
};
