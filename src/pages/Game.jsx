import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/Game.css";
import { TextField } from "@mui/material";

function Game() {
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [triesLeft, setTriesLeft] = useState(8);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [error, setError] = useState("");

  const gameId = localStorage.getItem("gameId");
  const playerName = localStorage.getItem("playerName");
  const navigate = useNavigate();

  const handleGuess = async () => {
    if (!guess.trim()) {
      setError("Guess is required");
      return;
    }
    if (!/^\d+$/.test(guess)) {
      setError("Only numbers are allowed");
      return;
    }
    if (guess.length !== 4) {
      setError("Guess must be exactly 4 digits");
      return;
    }

    setError("");

    const response = await fetch(
      `http://localhost:8080/api/game/guess/${gameId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guess }),
      }
    );

    const result = await response.json();
    console.log(result);

    setHistory((prev) => [...prev, result]);
    setGuess("");

    if (result.finished) {
      setGameOver(true);
      setWon(result.won);
      setTriesLeft(result.triesLeft);
    } else {
      setTriesLeft(result.triesLeft);
    }
  };

  const handleNewGame = async () => {
    const response = await fetch("http://localhost:8080/api/game/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ playerName }),
    });

    const newGame = await response.json();

    // reset state
    localStorage.setItem("gameId", newGame.gameId);
    setHistory([]);
    setTriesLeft(8);
    setGameOver(false);
    setWon(false);
    setGuess("");
    setError("");
  };

  return (
    <div>
      <Link to="/leaderboard">🏆 View Leaderboard</Link>

      <h1>Welcome, {playerName}!</h1>
      <h2>Tries left: {triesLeft}</h2>
      {gameOver && (
        <h2 className="game-information">
          {won ? "You Won!" : " Game Over"} <br />
          Secret Number was: {history[history.length - 1]?.secretNumber}
        </h2>
      )}

      {!gameOver ? (
        <div className="input-row">
          <TextField
            id="guess-input"
            label="Enter 4 digits"
            variant="outlined"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            error={!!error}
            helperText={error}
            inputProps={{ maxLength: 4 }}
            sx={{
              input: { color: "white", textAlign: "center" },
              "& label": { color: "#f5f5f5" },
              "& label.Mui-focused": { color: "#f5f5f5" },
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#f5f5f5" },
                "&:hover fieldset": { borderColor: "#f5f5f5" },
                "&.Mui-focused fieldset": { borderColor: "#f5f5f5" },
              },
              width: "150px",
            }}
          />
          <button onClick={handleGuess}>Guess</button>
        </div>
      ) : (
        <div>
          <button onClick={handleNewGame}> New Game</button>
        </div>
      )}
      <div className="game-history">
        <h3>History:</h3>
        <ul>
          {history.map((h, index) => (
            <li key={index}>
              Guess: {h.guess} → M: {h.m}, P: {h.p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Game;
