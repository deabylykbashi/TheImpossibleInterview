export const menuScenes = {
  // ---------- MAIN MENU ----------
  menu: {
    type: "menu",
    background: "menu",
    title: "My Quiz Game",
    buttons: [{ text: "Start", next: "map1" }],
  },

  // ---------- CLICKABLE MAP SCENE (no answer options, click a spot to move on) ----------
  map1: {
    type: "map",
    background: "map",
    prompt: "Where should you go?",
    hotspots: [
      { label: "Building 15", x: 10, y: 40, w: 25, h: 30, next: "q1" },
      { label: "Building 13", x: 60, y: 40, w: 25, h: 30, next: "q1" },
    ],
  },
};
