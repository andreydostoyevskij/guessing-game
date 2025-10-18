import "./assets/App.css";
import Game from "./pages/Game";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Leaderboard from "./pages/Leaderboard";

function Home() {
  return (
    <div>
      <h1>Guessing Game</h1>
      <p>
        Rules: 4-digit secret, all digits different. 8 tries. After each guess →
        M:m; P:p.
      </p>
      <Link to="/login">
        <button>Start Game</button>
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/game" element={<Game />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
