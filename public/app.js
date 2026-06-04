async function loadPolls() {
  const res = await fetch("/api/polls");
  const polls = await res.json();

  const container = document.getElementById("polls");
  container.innerHTML = "";

  if (!polls || polls.length === 0) {
    container.innerHTML = `
      <div class="empty">
        No polls created yet
      </div>
    `;
    return;
  }

  polls.forEach(poll => {
    const div = document.createElement("div");
    div.className = "poll";

    let html = `<h3>${poll.question}</h3>`;

    poll.options.forEach((opt, index) => {
      html += `
        <button onclick="vote(${poll.id}, ${index})">
          ${opt.text} (${opt.votes})
        </button>
      `;
    });

    div.innerHTML = html;
    container.appendChild(div);
  });
}

/* ---------------- CREATE POLL ---------------- */
async function createPoll() {
  const question = document.getElementById("question").value.trim();
  const optionsInput = document.getElementById("options").value;

  if (!question) {
    alert("Please enter a question");
    return;
  }

  const options = optionsInput
    .split(",")
    .map(o => o.trim())
    .filter(o => o);

  if (options.length < 2) {
    alert("Please enter at least 2 options");
    return;
  }

  await fetch("/api/polls", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, options })
  });

  document.getElementById("question").value = "";
  document.getElementById("options").value = "";

  loadPolls();
}

/* ---------------- VOTE ---------------- */
async function vote(id, optionIndex) {
  const res = await fetch(`/api/polls/${id}/vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ optionIndex })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message);
    return;
  }

  loadPolls();
}

/* Initial load */
loadPolls();
