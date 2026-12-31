
let userScore = 0;
let computerScore = 0;

// Computer randomly selects an option
function computerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Display emoji for each choice
function getEmoji(choice) {

    if (choice === "rock") {
        return "✊";
    }
    else if (choice === "paper") {
        return "✋";
    }
    else {
        return "✌️";
    }
}

// Main game function
function playGame(userChoice) {

    let computer = computerChoice();

    // Display choices
    document.getElementById("user-choice").innerText =
        getEmoji(userChoice);

    document.getElementById("computer-choice").innerText =
        getEmoji(computer);

    // Add animation
    let choices = document.querySelectorAll(".choice");

    choices.forEach(function(choice) {

        choice.classList.remove("animate");

        void choice.offsetWidth;

        choice.classList.add("animate");

    });

    let result = "";

    // Check winner
    if (userChoice === computer) {

        result = "It's a Draw! 🤝";

    }

    else if (
        (userChoice === "rock" && computer === "scissors") ||
        (userChoice === "paper" && computer === "rock") ||
        (userChoice === "scissors" && computer === "paper")
    ) {

        result = "You Win! 🏆";
        userScore++;

    }

    else {

        result = "Computer Wins! 🤖";
        computerScore++;

    }

    // Update result
    document.getElementById("result").innerText = result;

    // Update scores
    document.getElementById("user-score").innerText = userScore;

    document.getElementById("computer-score").innerText =
        computerScore;
}

// Restart game
function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").innerText = 0;

    document.getElementById("computer-score").innerText = 0;

    document.getElementById("user-choice").innerText = "❔";

    document.getElementById("computer-choice").innerText = "❔";

    document.getElementById("result").innerText = "Make Your Move!";

}
