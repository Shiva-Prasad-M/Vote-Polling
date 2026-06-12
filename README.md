# Voting Poll App

🚀 Live Demo: https://vote-polling-7u7c.onrender.com

This is a simple app where users can create questions, vote on options, and see results instantly.

I built this project to understand how frontend and backend communicate using REST APIs. The data is stored in memory, so it resets when the server restarts.

## Features

- Create polls with multiple options
- Vote on polls
- View live vote counts and percentages
- Basic input validation

## Tech Stack

- Node.js
- Express.js
- HTML
- CSS
- JavaScript

## How it Works

- Poll data is stored in server memory
- Frontend communicates with backend using Fetch API
- Votes are updated instantly and results are recalculated
- Data resets when the server restarts

## API Routes

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /api/polls | Create a poll |
| GET | /api/polls | Get all polls |
| POST | /api/polls/:id/vote | Vote on a poll |
| GET | /api/polls/:id/results | Get poll results |

## Run Locally

```bash
npm install
node server.js
```

Then open:

```text
http://localhost:3000
```

## Live Demo

https://vote-polling-7u7c.onrender.com
