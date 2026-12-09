(function () {
  var STORAGE_KEY = "draft-proofed";
  var root = document.querySelector("[data-draft]");
  if (!root) return;

  var prompt = document.querySelector("#draft-prompt");
  var optionsBox = document.querySelector("#draft-options");
  var score = document.querySelector("#draft-score");
  var stamp = document.querySelector("#draft-stamp");
  var reset = document.querySelector("#draft-reset");
  var buttons = Array.prototype.slice.call(root.querySelectorAll(".proof"));
  var active = null;

  function readSolved() {
    try {
      var parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      return new Set();
    }
  }

  function writeSolved(solved) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(solved)));
    } catch (error) {
      /* The draft still updates on screen if storage is blocked. */
    }
  }

  var solved = readSolved();

  function optionsFor(button) {
    return (button.getAttribute("data-options") || "")
      .split("|")
      .map(function (item) {
        return item.trim();
      })
      .filter(Boolean);
  }

  function setPrompt(text) {
    if (prompt) prompt.textContent = text;
  }

  function clearOptions() {
    if (!optionsBox) return;
    while (optionsBox.firstChild) optionsBox.removeChild(optionsBox.firstChild);
  }

  function updateStatus() {
    if (score) score.textContent = solved.size + " of " + buttons.length + " set";
    var done = buttons.length > 0 && solved.size === buttons.length;
    if (stamp) stamp.hidden = !done;
    if (done) {
      active = null;
      clearOptions();
      setPrompt("Five of five. The draft matches the site.");
    }
  }

  function lock(button) {
    button.textContent = button.getAttribute("data-answer") || button.textContent;
    button.disabled = true;
    button.classList.add("is-set");
    button.classList.remove("is-active");
  }

  function onProofClick(event) {
    var button = event.currentTarget;
    if (button.disabled) return;
    if (active && active !== button) active.classList.remove("is-active");
    active = button;
    button.classList.add("is-active");
    renderChoices(button);
  }

  function arm(button) {
    var answer = (button.textContent || "").trim();
    var decoy = (button.getAttribute("data-decoy") || "").trim();
    var id = button.getAttribute("data-proof");
    var options = optionsFor(button);
    button.setAttribute("data-answer", answer);
    button.addEventListener("click", onProofClick);

    if (!id || !decoy || !answer || decoy === answer || options.indexOf(answer) === -1 || options.indexOf(decoy) === -1) {
      lock(button);
      if (id) solved.add(id);
      return;
    }

    if (solved.has(id)) {
      lock(button);
      return;
    }

    button.textContent = decoy;
  }

  function renderChoices(button) {
    clearOptions();
    setPrompt("The draft says “" + button.textContent.trim() + "”. Which reading should stand?");
    optionsFor(button).forEach(function (option) {
      var choice = document.createElement("button");
      choice.type = "button";
      choice.className = "choice";
      choice.textContent = option;
      choice.addEventListener("click", function () {
        choose(button, choice, option);
      });
      optionsBox.appendChild(choice);
    });
  }

  function choose(button, choice, option) {
    var answer = button.getAttribute("data-answer");
    if (option !== answer) {
      choice.classList.add("is-wrong");
      choice.disabled = true;
      setPrompt("That doesn’t match. Try another reading.");
      return;
    }

    var id = button.getAttribute("data-proof");
    solved.add(id);
    writeSolved(solved);
    lock(button);
    active = null;
    clearOptions();
    setPrompt("That matches.");
    updateStatus();
  }

  buttons.forEach(arm);
  updateStatus();
  if (solved.size !== buttons.length) {
    setPrompt("Select an underlined word in the essay.");
  }

  if (reset) {
    reset.addEventListener("click", function () {
      solved = new Set();
      writeSolved(solved);
      active = null;
      clearOptions();
      buttons.forEach(function (button) {
        button.disabled = false;
        button.classList.remove("is-set", "is-active");
        var decoy = button.getAttribute("data-decoy");
        if (decoy) button.textContent = decoy;
      });
      setPrompt("Select an underlined word in the essay.");
      updateStatus();
    });
  }
})();
