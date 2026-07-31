const choices = ['rock', 'paper', 'scissors'];
const playerChoice = document.getElementById('player-choice');
const computerChoice = document.getElementById('computer-choice');
const result = document.getElementById('result');
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');

let playerScore = 0;
let computerScore = 0;

function updateScore() {
    playerScoreElement.textContent = `${playerScore}`;
    computerScoreElement.textContent = `${computerScore}`;
}

function determineWinner(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return "It's a tie!";
    }

    if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === 'paper' && computerSelection === 'rock') ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        playerScore++;
        return 'You win!';
    }

    computerScore++;
    return 'You lose!';
}

function playGame(playerSelection) {
    const normalizedPlayerSelection = playerSelection.toLowerCase();
    const computerSelection = choices[Math.floor(Math.random() * choices.length)];
    const message = determineWinner(normalizedPlayerSelection, computerSelection);

    playerChoice.textContent = `Player Choice: ${normalizedPlayerSelection}`;
    computerChoice.textContent = `Computer Choice: ${computerSelection}`;
    result.textContent = message;

    if (message === 'You win!') {
        result.className = 'result win';
        result.style.color = '#22c55e';
        result.style.backgroundColor = 'rgba(34, 197, 94, 0.18)';
    } else if (message === 'You lose!') {
        result.className = 'result lose';
        result.style.color = '#ef4444';
        result.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
    } else {
        result.className = 'result tie';
        result.style.color = '#fef08a';
        result.style.backgroundColor = 'rgba(250, 204, 21, 0.16)';
    }

    updateScore();
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerChoice.textContent = '';
    computerChoice.textContent = '';
    result.textContent = '';
    result.className = 'result';
    result.style.color = '#fef08a';
    result.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
    updateScore();
}
