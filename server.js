const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let polls = [];

// Create Poll
app.post("/api/polls", (req, res) => {
  const { question, options } = req.body;

  if (!question || !options || options.length < 2) {
    return res.status(400).json({
      message: "Invalid poll"
    });
  }

  const poll = {
    id: Date.now(),
    question,
    options: options.map(option => ({
      text: option,
      votes: 0
    }))
  };

  polls.push(poll);

  res.status(201).json(poll);
});

// Get All Polls
app.get("/api/polls", (req, res) => {
  res.json(polls);
});

// Vote
app.post("/api/polls/:id/vote", (req, res) => {
  const poll = polls.find(
    p => p.id == req.params.id
  );

  if (!poll) {
    return res.status(404).json({
      message: "Poll not found"
    });
  }

  const { optionIndex } = req.body;

  if (
    optionIndex < 0 ||
    optionIndex >= poll.options.length
  ) {
    return res.status(400).json({
      message: "Invalid option"
    });
  }

  poll.options[optionIndex].votes++;

  res.json({
    message: "Vote recorded"
  });
});

// Results
app.get("/api/polls/:id/results", (req, res) => {
  const poll = polls.find(
    p => p.id == req.params.id
  );

  if (!poll) {
    return res.status(404).json({
      message: "Poll not found"
    });
  }

  const totalVotes = poll.options.reduce(
    (sum, option) => sum + option.votes,
    0
  );

  const results = poll.options.map(option => ({
    option: option.text,
    votes: option.votes,
    percentage:
      totalVotes === 0
        ? 0
        : (
            (option.votes / totalVotes) *
            100
          ).toFixed(2)
  }));

  res.json(results);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

