const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// In-memory storage
let polls = [];

/* ---------------- CREATE POLL ---------------- */
app.post("/api/polls", (req, res) => {
  const { question, options } = req.body;

  if (!question || !options || options.length < 2) {
    return res.status(400).json({
      message: "Invalid poll. Need question + at least 2 options."
    });
  }

  const poll = {
    id: Date.now(),
    question,
    options: options.map(opt => ({
      text: opt,
      votes: 0
    }))
  };

  polls.push(poll);

  res.status(201).json(poll);
});

/* ---------------- GET ALL POLLS ---------------- */
app.get("/api/polls", (req, res) => {
  res.json(polls);
});

/* ---------------- VOTE ON POLL ---------------- */
app.post("/api/polls/:id/vote", (req, res) => {
  const poll = polls.find(p => p.id == req.params.id);

  if (!poll) {
    return res.status(404).json({
      message: "Poll not found"
    });
  }

  const index = Number(req.body.optionIndex);

  if (
    isNaN(index) ||
    index < 0 ||
    index >= poll.options.length
  ) {
    return res.status(400).json({
      message: "Invalid option"
    });
  }

  poll.options[index].votes += 1;

  res.json({
    message: "Vote recorded successfully"
  });
});

/* ---------------- GET RESULTS ---------------- */
app.get("/api/polls/:id/results", (req, res) => {
  const poll = polls.find(p => p.id == req.params.id);

  if (!poll) {
    return res.status(404).json({
      message: "Poll not found"
    });
  }

  const totalVotes = poll.options.reduce(
    (sum, opt) => sum + opt.votes,
    0
  );



  const results = poll.options.map(opt => ({
    option: opt.text,
    votes: opt.votes,
    percentage:
      totalVotes === 0
        ? 0
        : ((opt.votes / totalVotes) * 100).toFixed(2)
  }));

  res.json(results);
});

/* ---------------- START SERVER ---------------- */
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
