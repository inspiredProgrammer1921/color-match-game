// Sliders
const redSlider = document.getElementById('redSlider');
const greenSlider = document.getElementById('greenSlider');
const blueSlider = document.getElementById('blueSlider');

// The number displays next to each slider
const redValue = document.getElementById('redValue');
const greenValue = document.getElementById('greenValue');
const blueValue = document.getElementById('blueValue');

// Displays
const targetColor = document.getElementById('targetColor');
const playerColor = document.getElementById('playerColor');

// Buttons
const checkButton = document.getElementById('checkButton');
const newGameButton = document.getElementById('newGameButton');

const messageDisplay = document.getElementById('messageDisplay');
const scoreDisplay = document.getElementById('scoreDisplay');

let targetR = 0;
let targetG = 0;
let targetB = 0;

let playerR = 0;
let playerG = 0;
let playerB = 0;

let Score = 0;

function generateNewColor() {
    targetR = Math.floor(Math.random() * 256);
    targetG = Math.floor(Math.random() * 256);
    targetB = Math.floor(Math.random() * 256);

    targetColor.style.backgroundColor = `rgb(${targetR}, ${targetG}, ${targetB})`;
}

function updatePlayerColor() {
    playerR = redSlider.value;
    playerG = greenSlider.value;
    playerB = blueSlider.value;

    playerColor.style.backgroundColor = `rgb(${playerR}, ${playerG}, ${playerB})`;

    redValue.textContent = playerR;
    greenValue.textContent = playerG;
    blueValue.textContent = playerB;

}

redSlider.addEventListener('input', updatePlayerColor);
greenSlider.addEventListener('input', updatePlayerColor);
blueSlider.addEventListener('input', updatePlayerColor);

checkButton.addEventListener('click', checkMatch);
newGameButton.addEventListener('click', generateNewColor);

function checkMatch() {
    let redDiff = Math.abs(targetR - playerR);
    let greenDiff = Math.abs(targetG - playerG);
    let blueDiff = Math.abs(targetB - playerB);

    let totalDiff = redDiff + greenDiff + blueDiff;

    if (totalDiff === 0) {
        message.textContent = "PERFECT MATCH! +100 Points!";
    } else if (totalDiff <= 30) {
        message.textContent = "Exellent! +50 Points!";
        Score += 50;
    } else if (totalDiff <= 100) {
        message.textContent = "Good Job! +25 Points!";
        Score += 20;
    } else {
        message.textContent = "Keep Trying!";
    }

    scoreDiv.textContent = `Score: ${Score}`;
}

generateNewColor();