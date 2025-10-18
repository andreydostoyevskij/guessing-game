import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Box, Typography } from "@mui/material";
import "../assets/Login.css";
import { Link } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // stop default form submit right away

    // Validation rules
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (name.length < 3) {
      setError("Name must be at least 3 characters");
      return;
    }
    if (!/^[a-zA-Z0-9]+$/.test(name)) {
      setError("Only letters and numbers are allowed");
      return;
    }

    // Clear errors
    setError("");

    try {
      // Call backend to start game
      const response = await fetch("http://localhost:8080/api/game/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerName: name }),
      });

      if (!response.ok) {
        throw new Error("Failed to start game");
      }

      const game = await response.json();

      // Save game info locally
      localStorage.setItem("gameId", game.gameId);
      localStorage.setItem("playerName", game.playerName);

      // Redirect to game page
      navigate("/game");
    } catch (err) {
      setError("Error starting the game. Please try again.");
      console.error(err);
    }
  };

  return (
    <Box
      className="login-container"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "100vh",
        gap: 2,
      }}
    >
      <Typography variant="h4" color="white" gutterBottom>
        Guessing Game
      </Typography>

      <form onSubmit={handleLogin} style={{ display: "flex", gap: "8px" }}>
        <TextField
          id="outlined-basic"
          label="Enter your name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!error}
          helperText={error}
          sx={{
            input: { color: "white" },
            "& label": { color: "#f5f5f5" },
            "& label.Mui-focused": { color: "#f5f5f5" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#f5f5f5" },
              "&:hover fieldset": { borderColor: "#f5f5f5" },
              "&.Mui-focused fieldset": { borderColor: "#f5f5f5" },
            },
          }}
        />

        <Link to="/game">
          <button className="login-button" onClick={handleLogin} type="submit">
            Login
          </button>
        </Link>
      </form>
    </Box>
  );
}

export default Login;
