import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import SimpleGame from "./pages/SimpleGame"
import UltimateGame from "./pages/UltimateGame"
import AIGame from "./pages/AIGame"
import OnlineGame from "./pages/OnlineGame"
import OnlineSimpleGame from "./pages/OnlineSimpleGame"
import OnlineUltimateGame from "./pages/OnlineUltimateGame"
import Leaderboard from "./pages/Leaderboard"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import Stages from "./pages/Stages"
import Tournaments from "./pages/Tournaments"

function App() {
  return (
    <div className="bg-gray-900 text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/simple" element={<SimpleGame />} />
        <Route path="/ultimate" element={<UltimateGame />} />
        <Route path="/ai" element={<AIGame />} />
        <Route path="/online" element={<OnlineGame />} />
        <Route path="/online-simple" element={<OnlineSimpleGame />} />
        <Route path="/online-ultimate" element={<OnlineUltimateGame />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/stages" element={<Stages />} />
        <Route path="/tournaments" element={<Tournaments />} />
      </Routes>
    </div>
  )
}

export default App
