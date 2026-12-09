(function () {
  var root = document.querySelector("[data-career-quest]");
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-quest-tab]"));
  var panels = Array.prototype.slice.call(root.querySelectorAll("[data-quest-panel]"));
  var cards = Array.prototype.slice.call(root.querySelectorAll("[data-quest-card]"));
  var progress = root.querySelector("#quest-progress");
  var progressLabel = root.querySelector("#quest-progress-label");
  var resetButton = root.querySelector("#quest-reset");
  var questionCount = root.querySelector("#quiz-count");
  var questionTitle = root.querySelector("#quiz-question");
  var optionsBox = root.querySelector("#quiz-options");
  var feedback = root.querySelector("#quiz-feedback");
  var nextButton = root.querySelector("#quiz-next");
  var badge = root.querySelector("#quest-badge");

  var questions = [
    {
      prompt: "Where did Vaqif begin his school years?",
      options: ["School No. 308 in Yasamal", "ADA University", "Technical-Humanitarian Lyceum"],
      answer: 0,
      hint: "Look for the first stop in the School Path stage."
    },
    {
      prompt: "Which medal did Vaqif earn at the 2022 RFM tournament?",
      options: ["Gold in mathematics", "Bronze in physics", "Silver in informatics"],
      answer: 1,
      hint: "It was a physics medal, earned in 7th grade."
    },
    {
      prompt: "What were Vaqif's government university entrance/state exam scores?",
      options: [
        "265 points in 9th grade and 270 points in 11th grade",
        "270 points in 9th grade and 265 points in 11th grade",
        "265 points in both grades"
      ],
      answer: 0,
      hint: "He earned 265 points in 9th grade and 270 points in 11th grade."
    },
    {
      prompt: "Which option matches Vaqif's IELTS overall and section scores?",
      options: [
        "Overall 7.0; Listening 7.5, Reading 6.5, Writing 6.5, Speaking 6.5",
        "Overall 7.0; Listening 6.5, Reading 7.5, Writing 6.5, Speaking 6.5",
        "Overall 6.5; Listening 7.5, Reading 6.5, Writing 6.5, Speaking 6.5"
      ],
      answer: 0,
      hint: "The overall score is 7.0, with Listening at 7.5 and each other section at 6.5."
    }
  ];

  var totalXp = cards.reduce(function (sum, card) {
    return sum + (Number(card.getAttribute("data-xp")) || 0);
  }, 0);
  var earnedXp = 0;
  var questionIndex = 0;
  var questionAnswered = false;
  var quizComplete = false;

  function activateTab(tab, moveFocus) {
    var stage = tab.getAttribute("data-quest-tab");
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.setAttribute("tabindex", selected ? "0" : "-1");
      item.classList.toggle("is-active", selected);
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-quest-panel") !== stage;
    });
    if (moveFocus) tab.focus();
  }

  function updateProgress() {
    if (progress) progress.value = earnedXp;
    if (progressLabel) progressLabel.textContent = earnedXp + " / " + totalXp + " XP";
  }

  function clearOptions() {
    while (optionsBox.firstChild) optionsBox.removeChild(optionsBox.firstChild);
  }

  function renderQuestion() {
    var question = questions[questionIndex];
    questionAnswered = false;
    questionCount.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
    questionTitle.textContent = question.prompt;
    feedback.textContent = "Choose an answer.";
    feedback.removeAttribute("data-result");
    nextButton.hidden = true;
    clearOptions();

    question.options.forEach(function (option, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = option;
      button.addEventListener("click", function () {
        answerQuestion(button, index);
      });
      optionsBox.appendChild(button);
    });
  }

  function finishQuiz() {
    quizComplete = true;
    questionCount.textContent = "Checkpoint complete";
    feedback.textContent = "Every answer checks out. You completed all four fact checks.";
    feedback.setAttribute("data-result", "correct");
    nextButton.hidden = true;
    badge.hidden = false;
  }

  function answerQuestion(button, selectedIndex) {
    if (questionAnswered || quizComplete) return;

    var question = questions[questionIndex];
    if (selectedIndex !== question.answer) {
      button.disabled = true;
      button.classList.add("is-wrong");
      feedback.textContent = "Not quite. " + question.hint;
      feedback.setAttribute("data-result", "wrong");
      return;
    }

    questionAnswered = true;
    Array.prototype.forEach.call(optionsBox.querySelectorAll("button"), function (option) {
      option.disabled = true;
    });
    button.classList.add("is-correct");
    feedback.textContent = "Correct. " + question.hint;
    feedback.setAttribute("data-result", "correct");

    if (questionIndex === questions.length - 1) {
      finishQuiz();
    } else {
      nextButton.hidden = false;
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab, false);
    });
    tab.addEventListener("keydown", function (event) {
      var nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  cards.forEach(function (card) {
    card.addEventListener("toggle", function () {
      if (!card.open || card.getAttribute("data-awarded") === "true") return;
      card.setAttribute("data-awarded", "true");
      earnedXp += Number(card.getAttribute("data-xp")) || 0;
      updateProgress();
    });
  });

  nextButton.addEventListener("click", function () {
    if (!questionAnswered || quizComplete) return;
    questionIndex += 1;
    renderQuestion();
    questionTitle.focus();
  });

  resetButton.addEventListener("click", function () {
    cards.forEach(function (card) {
      card.open = false;
      card.removeAttribute("data-awarded");
    });
    earnedXp = 0;
    updateProgress();
    activateTab(tabs[0], false);
    questionIndex = 0;
    questionAnswered = false;
    quizComplete = false;
    badge.hidden = true;
    renderQuestion();
  });

  updateProgress();
  renderQuestion();
})();
