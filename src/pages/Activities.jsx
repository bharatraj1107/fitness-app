import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import ActivityItem from "../components/ActivityItem";

export default function Activities() {
  const { state } = useContext(AppContext);

  const valid = state.activities.filter(a =>
    a.steps > 0 &&
    a.caloriesBurned > 0 &&
    a.workoutMinutes > 0 &&
    typeof a.goalAchieved === "boolean"
  );

  return (
    <div>
      <h2>Activities</h2>
      {valid.map(a => (
        <ActivityItem key={a.activityId} activity={a} />
      ))}
    </div>
  );
}