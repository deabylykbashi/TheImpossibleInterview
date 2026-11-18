// Clickable areas on a map scene (x / y / w / h are percentages of the stage)
export default function Hotspots({ hotspots, onPick }) {
  return (
    <div className="layer layer-hotspots">
      {hotspots.map((h, i) => (
        <div
          key={i}
          className="hotspot"
          onClick={() => onPick(h)}
          style={{ left: h.x + "%", top: h.y + "%", width: h.w + "%", height: h.h + "%" }}
        >
          {h.label}
        </div>
      ))}
    </div>
  );
}
