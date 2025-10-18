import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../assets/Leaderboard.css";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/game/leaderboard")
      .then((res) => setPlayers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="leaderboard-container">
      <h1 className="leaderboard-title">🏆 Leaderboard</h1>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Games Played</th>
            <th>Games Won</th>
            <th>Win Rate %</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p, idx) => (
            <tr key={p.id}>
              <td>{idx + 1}</td>
              <td>{p.name}</td>
              <td>{p.gamesPlayed}</td>
              <td>{p.gamesWon}</td>
              <td>{p.winRate.toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Link to="/" className="back-link">
        <button className="back-button">Back to Home</button>
      </Link>
    </div>
  );
}
