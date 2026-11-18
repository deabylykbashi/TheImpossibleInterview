// Row of answer buttons
export default function Choices({ choices, onPick }) {
  return (
    <div className="choices">
      {choices.map((c, i) => (
        <button key={i} className="choice" onClick={() => onPick(c)}>{c.text}</button>
      ))}
    </div>
  );
}
