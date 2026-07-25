import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PlayerDetail from "./pages/PlayerDetail";
import MatchHistory from "./pages/MatchHistory";
import Courts from "./pages/Courts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/players/:id" element={<PlayerDetail />} />
      <Route path="/matches" element={<MatchHistory />} />
      <Route path="/courts" element={<Courts />} />
    </Routes>
  );
}

export default App;
