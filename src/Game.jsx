import { useState } from "react";
import Scene from "./engine/Scene";
import { SCENES } from "./data/scenes";
import { START_SCENE, INITIAL_STATS } from "./data/routing";

/* GAME: holds the current scene id and the player's stats (points, flags...). */
export default function Game() {
  const [sceneId, setSceneId] = useState(START_SCENE);
  const [stats, setStats] = useState(INITIAL_STATS);

  // Move to another scene, optionally changing stats (or resetting the game).
  // `next` can be a scene id string OR a function (stats) => sceneId.
  // The function receives the stats AFTER this choice's effects were applied,
  // which is how point-based branching / multiple endings work.
  const goTo = (next, effects, reset) => {
    // 1. work out the new stats
    let newStats = stats;
    if (reset) {
      newStats = INITIAL_STATS;
    } else if (effects) {
      newStats = { ...stats };
      for (const k in effects) newStats[k] = (newStats[k] || 0) + effects[k];
    }
    setStats(newStats);

    // 2. resolve where to go (fixed id, or decided by the stats)
    setSceneId(typeof next === "function" ? next(newStats) : next);
  };

  const scene = SCENES[sceneId];
  if (!scene) return <div className="stage">Missing scene: {sceneId}</div>;

  return (
    <div className="stage">
      {/* key={sceneId} remounts the scene so the fade-in animation replays */}
      <Scene key={sceneId} scene={scene} stats={stats} goTo={goTo} />
    </div>
  );
}
