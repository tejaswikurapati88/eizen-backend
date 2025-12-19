const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// -------------------------------
// In-memory leaderboard data
// -------------------------------
let leaderboard = [
  { id: 1, name: "Arjun", score: 1200, rank: 1 },
  { id: 2, name: "Tejaswi", score: 1100, rank: 2 },
  { id: 3, name: "Ravi", score: 900, rank: 3 },
  { id: 4, name: "Sita", score: 950, rank: 4 },
];

// -------------------------------
// API: Get Leaderboard
// -------------------------------
app.get("/api/leaderboard", (req, res) => {
  res.status(200).json(leaderboard);
});

// -------------------------------
// API: Update User Score (optional)
// -------------------------------
app.post("/api/update-score", (req, res) => {
  const { id, score } = req.body;

  const user = leaderboard.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Update score
  user.score = score;

  // Recalculate rankings immediately
  leaderboard = leaderboard
    .sort((a, b) => b.score - a.score)
    .map((user, index) => ({
      ...user,
      rank: index + 1,
    }));

  res.json({
    message: "Score updated and rankings recalculated",
    leaderboard,
  });
});


// -------------------------------
// AUTO RANKING UPDATE (Every 10 secs)
// -------------------------------
setInterval(() => {
  leaderboard = leaderboard.map((user) => ({
    ...user,
    score: user.score + Math.floor(Math.random() * 100),
  }));

  leaderboard = leaderboard
    .sort((a, b) => b.score - a.score)
    .map((user, index) => ({
      ...user,
      rank: index + 1,
    }));

  console.log("UPDATED AT:", new Date().toLocaleTimeString());
  console.table(leaderboard);
}, 10 * 1000); // 🔥 10 seconds for testing


// -------------------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
