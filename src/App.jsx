import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Activities from "./pages/Activities";
import ActivityDetail from "./pages/ActivityDetail";
import Filter from "./pages/Filter";
import Stats from "./pages/Stats";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Link to="/activities">Activities</Link> |{" "}
        <Link to="/filter">Filter</Link> |{" "}
        <Link to="/stats">Stats</Link>
      </div>

      <Routes>
        <Route path="/activities" element={<Activities />} />
        <Route path="/activities/:id" element={<ActivityDetail />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;