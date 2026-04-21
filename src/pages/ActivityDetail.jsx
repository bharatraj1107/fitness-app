import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function ActivityDetail() {
  const { id } = useParams();
  const { state } = useContext(AppContext);

  const activity = state.activities.find(a => a.activityId == id);

  if (!activity) return <h2>Activity not found</h2>;

  const efficiency =
    activity.workoutMinutes > 0
      ? activity.caloriesBurned / activity.workoutMinutes
      : 0;

  return (
    <div>
      <h2>{activity.name}</h2>
      <p>Efficiency: {efficiency}</p>
    </div>
  );
}