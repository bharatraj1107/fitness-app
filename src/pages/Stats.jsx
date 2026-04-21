import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Stats() {
  const { state } = useContext(AppContext);

  const valid = state.activities.filter(a =>
    a.steps > 0 &&
    a.caloriesBurned > 0 &&
    a.workoutMinutes > 0 &&
    typeof a.goalAchieved === "boolean"
  );

  const totalActivities = valid.length;
  const goalAchievedCount = valid.filter(a => a.goalAchieved).length;
  const goalNotAchievedCount = valid.filter(a => !a.goalAchieved).length;

  window.appState = {
    totalActivities,
    goalAchievedCount,
    goalNotAchievedCount
  };

  return (
    <div>
      <h2 data-testid="total-activities">{totalActivities}</h2>
      <h2 data-testid="goal-achieved">{goalAchievedCount}</h2>
      <h2 data-testid="goal-not-achieved">{goalNotAchievedCount}</h2>
    </div>
  );
}