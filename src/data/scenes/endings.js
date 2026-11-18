/* ENDINGS (chosen by endingByPoints in data/routing.js)
   Each ending is its own scene, so it can have its own background,
   characters and animations. `reset: true` clears the points on restart. */
export const endingScenes = {
  ending_good: {
    type: "end",
    background: "end",
    characters: [{ id: "girl", x: 40 }],
    title: "Good Ending",
    text: (stats) => `She says yes! Final affection: ${stats.affection}`,
    buttons: [{ text: "Back to menu", next: "menu", reset: true }],
  },
  ending_neutral: {
    type: "end",
    background: "end",
    title: "Neutral Ending",
    text: (stats) => `You part as friends. Final affection: ${stats.affection}`,
    buttons: [{ text: "Back to menu", next: "menu", reset: true }],
  },
  ending_bad: {
    type: "end",
    background: "end",
    title: "Bad Ending",
    text: (stats) => `  You got lost and missed the interview. Final points: ${stats.affection}`,
    buttons: [{ text: "Back to menu", next: "menu", reset: true }],
  },
  secret_scene: {
    type: "end",
    background: "end",
    title: "Secret Ending",
    text: "You got the job!",
    buttons: [{ text: "Back to menu", next: "menu", reset: true }],
  },
};
