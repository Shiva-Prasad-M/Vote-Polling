async function createPoll() {
  const question =
    document.getElementById("question").value;

  const options = [
    document.getElementById("option1").value,
    document.getElementById("option2").value,
    document.getElementById("option3").value
  ].filter(Boolean);

  await fetch("/api/polls", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      question,
      options
    })
  });

  loadPolls();
}

async function vote(id, optionIndex) {
  await fetch(`/api/polls/${id}/vote`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      optionIndex
    })
  });

  loadPolls();
}

async function loadPolls() {
  const response =
    await fetch("/api/polls");

  const polls =
    await response.json();

  const container =
    document.getElementById("polls");

  container.innerHTML = "";
container.innerHTML = "";

if (polls.length === 0) {
  container.innerHTML = `
    <div style="
      padding: 20px;
      background: #1e293b;
      border-radius: 10px;
      color: #94a3b8;
      width: 300px;
      margin: 20px auto;
    ">
      No polls created yet
    </div>
  `;
  return;
}
  polls.forEach(poll => {

    const totalVotes =
      poll.options.reduce(
        (sum, option) =>
          sum + option.votes,
        0
      );

    let html =
      `<div class="poll">
        <h3>${poll.question}</h3>`;

    poll.options.forEach(
      (option, index) => {

        const percentage =
          totalVotes === 0
            ? 0
            : (
                option.votes /
                totalVotes *
                100
              ).toFixed(2);

        html += `
          <p>
            ${option.text}
            -
            ${option.votes} votes
            -
            ${percentage}%
          </p>

          <button
            onclick="vote(${poll.id}, ${index})">
            Vote
          </button>
        `;
      }
    );

    html += "</div>";

    container.innerHTML += html;
  });
}

loadPolls();
