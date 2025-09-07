const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const userChoiceImg = document.getElementById("user-choice-img");
const startGameBtn = document.querySelector(".start-game");
const computerChoiceImg = document.getElementById("computer-choice-img");

if (!localStorage.getItem("userChoice")) {
  startGameBtn.style.display = "none";
}

if (localStorage.getItem("userChoice") === "rock") {
  rockBtn.classList.add("selected");
} else if (localStorage.getItem("userChoice") === "paper") {
  paperBtn.classList.add("selected");
} else if (localStorage.getItem("userChoice") === "scissors") {
  scissorsBtn.classList.add("selected");
}

rockBtn.addEventListener("click", () => {
  localStorage.setItem("userChoice", "rock");
  startGameBtn.style.display = "block";
  rockBtn.classList.add("selected");
  paperBtn.classList.remove("selected");
  scissorsBtn.classList.remove("selected");
});

paperBtn.addEventListener("click", () => {
  localStorage.setItem("userChoice", "paper");
  startGameBtn.style.display = "block";
  paperBtn.classList.add("selected");
  rockBtn.classList.remove("selected");
  scissorsBtn.classList.remove("selected");
});

scissorsBtn.addEventListener("click", () => {
  localStorage.setItem("userChoice", "scissors");
  startGameBtn.style.display = "block";
  scissorsBtn.classList.add("selected");
  rockBtn.classList.remove("selected");
  paperBtn.classList.remove("selected");
});

startGameBtn.addEventListener("click", () => {
  console.log("Start game clicked");
  userChoiceImg.src = "./assets/rock.svg";
  computerChoiceImg.src = "./assets/rock-com.svg";
  userChoiceImg.setAttribute("class", "user-starting");
  computerChoiceImg.setAttribute("class", "computer-starting");

  setTimeout(() => {
    userChoiceImg.classList.remove("user-starting");
    computerChoiceImg.classList.remove("computer-starting");
    userChoiceImg.src = `./assets/${localStorage.getItem("userChoice")}.svg`;
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    computerChoiceImg.src = `./assets/${computerChoice}-com.svg`;
  }, 2300);
});
