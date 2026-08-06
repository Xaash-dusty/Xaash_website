const footballTeam = {
  team: "Sodolove",
  year: 2020,
  headCoach: "Antonio Capochol",
  players: [
    {
      name: "Ivan Obramov",
      position: "forward",
      isCaptain: false,
    },
    {
      name: "Alexandr Portnoy",
      position: "midfielder",
      isCaptain: false,
    },
    {
      name: "Lev Stanislavski",
      position: "defender",
      isCaptain: false,
    },
    {
      name: "Favorito Bulitto",
      position: "goalkeeper",
      isCaptain: false,
    },
    {
      name: "Some No Name",
      position: "forward",
      isCaptain: true,
    },
  ],
};
const headCoachEl = document.getElementById("head-coach");
const teamEl = document.getElementById("team");
const yearEl = document.getElementById("year");
headCoachEl.textContent = footballTeam.headCoach;
teamEl.textContent = footballTeam.team;
yearEl.textContent = footballTeam.year;

const playerCardEl = document.getElementById("player-cards");
const selectPosition = document.getElementById("players");

function displayCards(selectCardsGroup) {
  playerCardEl.innerHTML = footballTeam.players
    .filter(
      ({ position }) =>
        position == selectCardsGroup || selectCardsGroup === "all",
    )
    .map(
      ({ name, position, isCaptain }) =>
        `<div class="player-card"><h2>${isCaptain ? "(Captain) " : ""}${name}</h2><p>Position: ${position}</p></div>`,
    )
    .join("");
}

selectPosition.addEventListener("change", (e) => {
  displayCards(e.target.value);
});

displayCards("all");
