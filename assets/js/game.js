// =========================================================
// game.js — Number Guessing Game
// Adapted from Class_7dec/game, wrapped in an IIFE so its
// variables do not leak into the rest of the page.
// =========================================================

(function () {
    // Game state
    let randomNumber;
    let maxThreshold;
    let attempts = 0;
    let guessed = [];
    let gameOver = false;

    // References to the HTML elements of the game
    const setupForm = document.getElementById('setup-form');
    const thresholdInput = document.getElementById('max-threshold');
    const setupError = document.getElementById('setup-error');

    const guessSection = document.getElementById('guess-section');
    const thresholdValue = document.getElementById('threshold-value');
    const guessForm = document.getElementById('guess-form');
    const guessInput = document.getElementById('player-guess');
    const submitButton = document.getElementById('submit-guess');
    const guessError = document.getElementById('guess-error');
    const feedback = document.getElementById('feedback');
    const attemptsEl = document.getElementById('attempts');
    const historyEl = document.getElementById('history');
    const playAgainButton = document.getElementById('play-again');

    // Reads an input as a whole number; returns NaN for empty, decimal or non-numeric values.
    function readInteger(input) {
        const text = input.value.trim();
        if (text === '') return NaN;
        const value = Number(text);
        return Number.isInteger(value) ? value : NaN;
    }

    // Validates the maximum, picks the random number and resets the board for a new game
    function startGame(event) {
        event.preventDefault();
        setupError.textContent = '';

        const value = readInteger(thresholdInput);
        if (isNaN(value) || value < 2) {
            setupError.textContent = 'Please enter a whole number of 2 or more.';
            thresholdInput.focus();
            return;
        }

        maxThreshold = value;
        randomNumber = Math.floor(Math.random() * maxThreshold) + 1;
        attempts = 0;
        guessed = [];
        gameOver = false;

        thresholdValue.textContent = maxThreshold;
        guessInput.max = maxThreshold;
        guessInput.value = '';
        guessInput.disabled = false;
        submitButton.disabled = false;
        guessError.textContent = '';
        feedback.textContent = '';
        feedback.className = '';
        attemptsEl.textContent = attempts;
        historyEl.innerHTML = '';
        playAgainButton.classList.add('hidden');

        guessSection.classList.remove('hidden');
        guessInput.focus();
    }

    // Adds a colored pill with the guess to the history list
    function addToHistory(guess, result) {
        const item = document.createElement('li');
        item.textContent = guess;
        item.className = result;
        item.title = result === 'low' ? 'Too low' : result === 'high' ? 'Too high' : 'Correct';
        historyEl.appendChild(item);
    }

    // Validates the guess and tells the player if it is correct, too low or too high
    function submitGuess(event) {
        event.preventDefault();
        if (gameOver) return;
        guessError.textContent = '';

        const playerGuess = readInteger(guessInput);
        if (isNaN(playerGuess) || playerGuess < 1 || playerGuess > maxThreshold) {
            guessError.textContent = `Please enter a whole number between 1 and ${maxThreshold}.`;
            guessInput.select();
            return;
        }

        if (guessed.includes(playerGuess)) {
            guessError.textContent = `You already guessed ${playerGuess}. Try a different number.`;
            guessInput.select();
            return;
        }

        guessed.push(playerGuess);
        attempts++;
        attemptsEl.textContent = attempts;

        if (playerGuess === randomNumber) {
            const word = attempts === 1 ? 'attempt' : 'attempts';
            feedback.textContent = `Congratulations! ${randomNumber} is correct. You got it in ${attempts} ${word}!`;
            feedback.className = 'win';
            addToHistory(playerGuess, 'win');
            endGame();
            return;
        }

        if (playerGuess < randomNumber) {
            feedback.textContent = `${playerGuess} is too low! Try a higher number.`;
            feedback.className = 'low';
            addToHistory(playerGuess, 'low');
        } else {
            feedback.textContent = `${playerGuess} is too high! Try a lower number.`;
            feedback.className = 'high';
            addToHistory(playerGuess, 'high');
        }

        guessInput.value = '';
        guessInput.focus();
    }

    // Locks the input after a win and shows the "Play Again" button
    function endGame() {
        gameOver = true;
        guessInput.disabled = true;
        submitButton.disabled = true;
        playAgainButton.classList.remove('hidden');
        playAgainButton.focus();
    }

    // Hides the game card and returns to the setup form
    function playAgain() {
        guessSection.classList.add('hidden');
        thresholdInput.focus();
        thresholdInput.select();
    }

    // Connect the forms and button to their functions
    setupForm.addEventListener('submit', startGame);
    guessForm.addEventListener('submit', submitGuess);
    playAgainButton.addEventListener('click', playAgain);
})();
