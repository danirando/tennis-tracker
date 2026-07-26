import { useState, useEffect } from "react";

const BASE_SCORES = [
  [6, 0],
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [7, 5],
  [7, 6],
];
const ALL_VALID_PAIRS = BASE_SCORES.flatMap(([a, b]) => [
  [a, b],
  [b, a],
]);
const P1_OPTIONS = [...new Set(ALL_VALID_PAIRS.map((p) => p[0]))].sort(
  (a, b) => a - b,
);

function parseScore(scoreString) {
  if (!scoreString) return [];
  return scoreString.split(", ").map((s) => {
    const [p1, p2] = s.split("-").map(Number);
    return { p1, p2 };
  });
}

function ScorePicker({ value, onChange }) {
  const [sets, setSets] = useState(parseScore(value));

  useEffect(() => {
    setSets(parseScore(value));
  }, [value]);

  function addSet() {
    const updated = [...sets, { p1: 6, p2: 0 }];
    setSets(updated);
    onChange(formatScore(updated));
  }

  function updateSet(index, field, val) {
    const updated = sets.map((set, i) => {
      if (i !== index) return set;
      const newSet = { ...set, [field]: Number(val) };
      const validP2 = ALL_VALID_PAIRS.filter((p) => p[0] === newSet.p1).map(
        (p) => p[1],
      );
      if (field === "p1" && !validP2.includes(newSet.p2)) {
        newSet.p2 = validP2[0];
      }
      return newSet;
    });
    setSets(updated);
    onChange(formatScore(updated));
  }

  function removeSet(index) {
    const updated = sets.filter((_, i) => i !== index);
    setSets(updated);
    onChange(formatScore(updated));
  }

  function formatScore(setsArr) {
    return setsArr.map((s) => `${s.p1}-${s.p2}`).join(", ");
  }

  return (
    <div className="space-y-2">
      {sets.map((set, index) => {
        const validP2 = ALL_VALID_PAIRS.filter((p) => p[0] === set.p1).map(
          (p) => p[1],
        );
        return (
          <div
            key={index}
            className="grid grid-cols-[auto_auto_auto_auto_auto] gap-2 items-center">
            <span className="text-sm">Set {index + 1}</span>
            <select
              value={set.p1}
              onChange={(e) => updateSet(index, "p1", e.target.value)}
              className="border rounded px-2 py-1 text-sm w-16">
              {P1_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="text-sm">-</span>
            <select
              value={set.p2}
              onChange={(e) => updateSet(index, "p2", e.target.value)}
              className="border rounded px-2 py-1 text-sm w-16">
              {validP2.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => removeSet(index)}
              className="text-red-600 text-sm justify-self-start">
              rimuovi
            </button>
          </div>
        );
      })}

      <button type="button" onClick={addSet} className="text-blue-600 text-sm">
        + Aggiungi set
      </button>
    </div>
  );
}

export default ScorePicker;
