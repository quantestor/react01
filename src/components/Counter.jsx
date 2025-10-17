import { useState } from "react";

export default function Counter({ initial = 0, step = 1 }) {
  const [count, setCount] = useState(initial);
//   console.log("Counter rendered with count:", count);
//   console.log("State", useState());
    return (
    <div style={{ display: "inline-flex", gap: 2, alignItems: "center" }}>
      <button onClick={() => setCount(c => c - step)}>-</button>
      <strong>{count}</strong>
      <button onClick={() => setCount(c => c + step)}>+</button>
    </div>
  );
}
