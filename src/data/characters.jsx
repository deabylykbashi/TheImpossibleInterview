/* CHARACTERS (optional sprites layer)
   Components you can show in a scene via `characters: [{ id, x, y, w, h }]`.
   Replace the placeholder box with an <img src="..."> later.
   x / y / w / h are percentages of the stage. */
export const CHARACTERS = {
  interviewer: ({ x = 60, y = 20, w = 20, h = 70 }) => (
    <div
      className="anim-bounce"
      style={{
        position: "absolute", left: x + "%", top: y + "%", width: w + "%", height: h + "%",
        background: "rgba(255,200,200,.4)", border: "1px solid #fff8",
      }}
    />
  ),
};
