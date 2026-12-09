(function () {
  var DURATION = 30;
  var POINTS_PER_ANSWER = 10;
  var BEST_SCORE_KEY = "vaqif-sushi-logic-best";
  var questions = [
    {
      category: "Order ticket",
      prompt: "Make 2 salmon nigiri and 1 cucumber maki.",
      options: [
        "2 salmon nigiri + 1 cucumber maki",
        "1 salmon nigiri + 2 cucumber maki",
        "2 tuna nigiri + 1 cucumber maki"
      ],
      answer: 0
    },
    {
      category: "Kitchen math",
      prompt: "Each roll needs 2 nori sheets. How many sheets for 3 rolls?",
      options: ["5 sheets", "6 sheets", "8 sheets"],
      answer: 1
    },
    {
      category: "Order ticket",
      prompt: "Make 1 avocado roll and 2 tuna nigiri.",
      options: [
        "1 avocado roll + 2 tuna nigiri",
        "2 avocado rolls + 1 tuna nigiri",
        "1 cucumber roll + 2 salmon nigiri"
      ],
      answer: 0
    },
    {
      category: "Logic check",
      prompt: "There are 4 salmon nigiri. Plate them in pairs. How many pairs?",
      options: ["2 pairs", "3 pairs", "4 pairs"],
      answer: 0
    },
    {
      category: "Kitchen math",
      prompt: "A combo has 2 rolls and 3 nigiri. How many items altogether?",
      options: ["4 items", "5 items", "6 items"],
      answer: 1
    },
    {
      category: "Order ticket",
      prompt: "Make 3 cucumber maki and 1 salmon nigiri.",
      options: [
        "3 cucumber maki + 1 salmon nigiri",
        "1 cucumber maki + 3 salmon nigiri",
        "3 avocado maki + 1 tuna nigiri"
      ],
      answer: 0
    }
  ];

  var game = document.querySelector("[data-sushi-game]");
  if (!game) return;

  var timerElement = game.querySelector("[data-game-timer]");
  var scoreElement = game.querySelector("[data-game-score]");
  var bestElement = game.querySelector("[data-game-best]");
  var categoryElement = game.querySelector("[data-game-category]");
  var questionElement = game.querySelector("[data-game-question]");
  var choicesElement = game.querySelector("[data-game-choices]");
  var messageElement = game.querySelector("[data-game-message]");
  var storageMessageElement = game.querySelector("[data-game-storage-message]");
  var startButton = game.querySelector("[data-game-start]");
  var score = 0;
  var bestScore = 0;
  var currentQuestion = null;
  var running = false;
  var endTime = 0;
  var timerId = null;
  var advanceId = null;
  var displayedTime = DURATION;

  function showStorageMessage(message) {
    storageMessageElement.textContent = message;
  }

  function readBestScore() {
    var saved;
    try {
      saved = window.localStorage.getItem(BEST_SCORE_KEY);
    } catch (error) {
      showStorageMessage("Best score storage is unavailable in this browser.");
      return 0;
    }
    if (saved === null) return 0;

    var parsed = Number(saved);
    if (!Number.isInteger(parsed) || parsed < 0) {
      showStorageMessage("The saved best score could not be read; starting from zero.");
      return 0;
    }
    return parsed;
  }

  function updateBestScore(nextScore) {
    bestScore = nextScore;
    bestElement.textContent = String(bestScore);
    try {
      window.localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
      showStorageMessage("Best score is saved in this browser.");
    } catch (error) {
      showStorageMessage("Could not save your best score in this browser.");
    }
  }

  function setTimer(time) {
    if (time === displayedTime) return;
    displayedTime = time;
    timerElement.textContent = String(time);
  }

  function renderQuestion(moveFocus) {
    currentQuestion = questions[Math.floor(Math.random() * questions.length)];
    categoryElement.textContent = currentQuestion.category;
    questionElement.textContent = currentQuestion.prompt;
    choicesElement.replaceChildren();
    choicesElement.hidden = false;

    currentQuestion.options.forEach(function (option, index) {
      var button = document.createElement("button");
      button.className = "sushi-game__choice";
      button.type = "button";
      button.textContent = option;
      button.setAttribute("data-choice-index", String(index));
      button.addEventListener("click", chooseAnswer);
      choicesElement.appendChild(button);
    });

    if (moveFocus) {
      var firstChoice = choicesElement.querySelector("button");
      if (firstChoice) firstChoice.focus();
    }
  }

  function updateTimer() {
    var secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    setTimer(secondsLeft);
    if (secondsLeft === 0) endGame();
  }

  function startGame() {
    window.clearInterval(timerId);
    window.clearTimeout(advanceId);
    score = 0;
    scoreElement.textContent = "0";
    displayedTime = DURATION;
    timerElement.textContent = String(DURATION);
    running = true;
    startButton.textContent = "Restart game";
    messageElement.textContent = "Choose the correct ticket or solve the kitchen logic.";
    endTime = Date.now() + DURATION * 1000;
    renderQuestion(true);
    timerId = window.setInterval(updateTimer, 100);
  }

  function chooseAnswer(event) {
    if (!running) return;

    var selectedButton = event.currentTarget;
    var selectedIndex = Number(selectedButton.getAttribute("data-choice-index"));
    var correctButton = choicesElement.querySelector('[data-choice-index="' + currentQuestion.answer + '"]');

    Array.prototype.forEach.call(choicesElement.querySelectorAll("button"), function (button) {
      button.disabled = true;
    });

    if (selectedIndex === currentQuestion.answer) {
      selectedButton.classList.add("is-correct");
      score += POINTS_PER_ANSWER;
      scoreElement.textContent = String(score);
      messageElement.textContent = "Correct ticket. +" + POINTS_PER_ANSWER + " points.";
      if (score > bestScore) updateBestScore(score);
    } else {
      selectedButton.classList.add("is-wrong");
      if (correctButton) correctButton.classList.add("is-correct");
      messageElement.textContent = "Not quite. The correct answer is: " + currentQuestion.options[currentQuestion.answer] + ".";
    }

    advanceId = window.setTimeout(function () {
      if (running) renderQuestion(true);
    }, 550);
  }

  function endGame() {
    if (!running) return;
    running = false;
    window.clearInterval(timerId);
    window.clearTimeout(advanceId);
    Array.prototype.forEach.call(choicesElement.querySelectorAll("button"), function (button) {
      button.disabled = true;
    });
    startButton.textContent = "Play again";
    messageElement.textContent = "Time. Your score: " + score + " points. Start another round to beat your best.";
    startButton.focus();
  }

  bestScore = readBestScore();
  bestElement.textContent = String(bestScore);
  if (!storageMessageElement.textContent) {
    showStorageMessage("Best score is saved in this browser.");
  }
  startButton.addEventListener("click", startGame);
})();
