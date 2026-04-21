import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Filter() {
  const { state } = useContext(AppContext);
  const [value, setValue] = useState("");

  const filtered = state.activities.filter(a =>
    a.steps >= value
  );

  return (
    <div>
      <h2>Filter</h2>
      <input
        data-testid="filter-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {filtered.map(a => (
        <div key={a.activityId}>{a.name}</div>
      ))}
    </div>
  );
}