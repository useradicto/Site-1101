(function () {
  var TALLY_KEY = "vaqif-mma-champions";
  var fighters = [
    {
      name: "Demetrious Johnson",
      division: "Flyweight",
      style: "Fast, fluid transitions · 2010s–2020s",
      photo: "assets/images/fighters/demetrious-johnson.jpg",
      credit: "Kelly Bailey",
      source: "https://commons.wikimedia.org/wiki/File:Demetrious_Johnson.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    },
    {
      name: "Brandon Moreno",
      division: "Flyweight",
      style: "Boxing and scrambles · 2010s–2020s",
      photo: "assets/images/fighters/brandon-moreno.jpg",
      credit: "DiarioMMA",
      source: "https://commons.wikimedia.org/wiki/File:Brandon_Moreno_February_2021.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      name: "Dominick Cruz",
      division: "Bantamweight",
      style: "Footwork and volume · 2010s",
      photo: "assets/images/fighters/dominick-cruz.png",
      credit: "James K. McCann",
      source: "https://commons.wikimedia.org/wiki/File:Dom_Cruz.png",
      license: "Public domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Dom_Cruz.png"
    },
    {
      name: "Merab Dvalishvili",
      division: "Bantamweight",
      style: "Relentless wrestling pace · 2020s",
      photo: "assets/images/fighters/merab-dvalishvili.png",
      credit: "Onlyfans",
      source: "https://commons.wikimedia.org/wiki/File:Merab_Dvalishvili_2022.png",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
    },
    {
      name: "José Aldo",
      division: "Featherweight",
      style: "Explosive counters and leg kicks · 2000s–2020s",
      photo: "assets/images/fighters/jose-aldo.jpg",
      credit: "Andrius Petrucenia; crop by UCinternational",
      source: "https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Aldo,_UFC_189_World_Tour_London.jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/"
    },
    {
      name: "Alexander Volkanovski",
      division: "Featherweight",
      style: "Pressure boxing and adaptable game plans · 2010s–2020s",
      photo: "assets/images/fighters/alexander-volkanovski.jpg",
      credit: "Paokara777",
      source: "https://commons.wikimedia.org/wiki/File:Alex_Volkanovski.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      name: "Khabib Nurmagomedov",
      division: "Lightweight",
      style: "Chain wrestling and top control · 2010s",
      photo: "assets/images/fighters/khabib-nurmagomedov.png",
      credit: "BattleBeetle",
      source: "https://commons.wikimedia.org/wiki/File:Khabib_Nurmagomedov_2.png",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
    },
    {
      name: "Charles Oliveira",
      division: "Lightweight",
      style: "Submission threats and aggressive striking · 2010s–2020s",
      photo: "assets/images/fighters/charles-oliveira.jpg",
      credit: "Renan Silva",
      source: "https://commons.wikimedia.org/wiki/File:Charles_Oliveira_UFC.jpg",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      name: "B.J. Penn",
      division: "Lightweight",
      style: "Jiu-jitsu and boxing · 2000s–2010s",
      photo: "assets/images/fighters/bj-penn.jpg",
      credit: "Vanessa M. Forloine / Hickam Air Force Base Public Affairs",
      source: "https://commons.wikimedia.org/wiki/File:B.J._Penn_cropped.jpg",
      license: "Public domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:B.J._Penn_cropped.jpg"
    },
    {
      name: "Georges St-Pierre",
      division: "Welterweight",
      style: "Wrestling-led, well-rounded game · 2000s–2010s",
      photo: "assets/images/fighters/georges-st-pierre.jpg",
      credit: "Bad intentionz",
      source: "https://commons.wikimedia.org/wiki/File:Georges_St-Pierre.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    {
      name: "Kamaru Usman",
      division: "Welterweight",
      style: "Wrestling base and pressure · 2010s–2020s",
      photo: "assets/images/fighters/kamaru-usman.png",
      credit: "MMAnytt",
      source: "https://commons.wikimedia.org/wiki/File:KamaruUsmanPress2018.png",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    {
      name: "Anderson Silva",
      division: "Middleweight",
      style: "Counter-striking and movement · 2000s–2010s",
      photo: "assets/images/fighters/anderson-silva.jpg",
      credit: "Ninjasp",
      source: "https://commons.wikimedia.org/wiki/File:Anderson_Silva.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    {
      name: "Israel Adesanya",
      division: "Middleweight",
      style: "Kickboxing and counter-striking · 2010s–2020s",
      photo: "assets/images/fighters/israel-adesanya.jpg",
      credit: "Ewornod",
      source: "https://commons.wikimedia.org/wiki/File:Israel_Adesanya_2014.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      name: "Jon Jones",
      division: "Light Heavyweight",
      style: "Range management and diverse attacks · 2000s–2020s",
      photo: "assets/images/fighters/jon-jones.jpg",
      credit: "ericdwheeler",
      source: "https://commons.wikimedia.org/wiki/File:Jon_Bones_Jones.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    },
    {
      name: "Daniel Cormier",
      division: "Light Heavyweight",
      style: "Olympic wrestling and pocket boxing · 2000s–2020s",
      photo: "assets/images/fighters/daniel-cormier.png",
      credit: "9 Seconds",
      source: "https://commons.wikimedia.org/wiki/File:Daniel_Cormier.png",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
    },
    {
      name: "Fedor Emelianenko",
      division: "Heavyweight",
      style: "Sambo, fast hands, and transitions · 2000s–2010s",
      photo: "assets/images/fighters/fedor-emelianenko.jpg",
      credit: "Dmitry Rozhkov",
      source: "https://commons.wikimedia.org/wiki/File:Fedor_Emelianenko_2012.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    {
      name: "Stipe Miocic",
      division: "Heavyweight",
      style: "Boxing and wrestling · 2010s–2020s",
      photo: "assets/images/fighters/stipe-miocic.jpg",
      credit: "Erik Drost",
      source: "https://commons.wikimedia.org/wiki/File:Stipe_Miocic_(48086547846)_(cropped).jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    }
  ];

  var game = document.querySelector("[data-mma-game]");
  if (!game) return;

  var filterButtons = Array.prototype.slice.call(game.querySelectorAll("[data-mma-division]"));
  var activeDivisionElement = game.querySelector("[data-mma-active-division]");
  var tallyElement = game.querySelector("[data-mma-tally]");
  var storageNoteElement = game.querySelector("[data-mma-storage-note]");
  var roundsElement = game.querySelector("[data-mma-rounds]");
  var roundElement = game.querySelector("[data-mma-round]");
  var matchCountElement = game.querySelector("[data-mma-match-count]");
  var divisionLabelElement = game.querySelector("[data-mma-division-label]");
  var arenaElement = game.querySelector("[data-mma-arena]");
  var messageElement = game.querySelector("[data-mma-message]");
  var playAgainButton = game.querySelector("[data-mma-play-again]");
  var switchDivisionButton = game.querySelector("[data-mma-switch]");
  var storageWarning = "";
  var championCount = readChampionCount();
  var state = {
    division: "all",
    rounds: [],
    roundIndex: 0,
    roundName: "",
    matchups: [],
    matchIndex: 0,
    roundWinners: [],
    byeWinners: [],
    completed: false
  };

  function readChampionCount() {
    try {
      var saved = window.localStorage.getItem(TALLY_KEY);
      if (saved === null) return 0;
      var parsed = Number(saved);
      if (!Number.isSafeInteger(parsed) || parsed < 0) {
        storageWarning = "Saved champion tally was invalid; starting from zero.";
        return 0;
      }
      return parsed;
    } catch (error) {
      storageWarning = "This browser does not allow access to local storage, so the champion tally cannot be saved.";
      return 0;
    }
  }

  function updateTally() {
    tallyElement.textContent = "Champions crowned in this browser: " + championCount;
  }

  function saveChampion() {
    championCount += 1;
    updateTally();
    try {
      window.localStorage.setItem(TALLY_KEY, String(championCount));
      storageNoteElement.textContent = "Champion tally saves in this browser only.";
    } catch (error) {
      storageNoteElement.textContent = "Could not save the champion tally in this browser.";
    }
  }

  function shuffle(items) {
    var shuffled = items.slice();
    for (var index = shuffled.length - 1; index > 0; index -= 1) {
      var swapIndex = Math.floor(Math.random() * (index + 1));
      var item = shuffled[index];
      shuffled[index] = shuffled[swapIndex];
      shuffled[swapIndex] = item;
    }
    return shuffled;
  }

  function isPowerOfTwo(value) {
    return value > 0 && (value & (value - 1)) === 0;
  }

  function lowerPowerOfTwo(value) {
    var power = 1;
    while (power * 2 < value) power *= 2;
    return power;
  }

  function getRoundNames(participantCount) {
    var names = [];
    var remaining = participantCount;
    while (remaining > 2) {
      if (!isPowerOfTwo(remaining)) {
        names.push("Play-in");
        remaining = lowerPowerOfTwo(remaining);
      } else {
        names.push(roundNameForCount(remaining));
        remaining /= 2;
      }
    }
    names.push("Final");
    return names;
  }

  function roundNameForCount(participantCount) {
    if (participantCount === 16) return "Round of 16";
    if (participantCount === 8) return "Quarterfinals";
    if (participantCount === 4) return "Semifinals";
    return "Round of " + participantCount;
  }

  function renderRoundProgress() {
    roundsElement.replaceChildren();
    state.rounds.forEach(function (name, index) {
      var item = document.createElement("li");
      item.textContent = name;
      if (state.completed || index < state.roundIndex) {
        item.classList.add("is-complete");
      } else if (index === state.roundIndex) {
        item.classList.add("is-current");
        item.setAttribute("aria-current", "step");
      }
      roundsElement.appendChild(item);
    });
  }

  function createLink(href, label) {
    var link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    var hiddenText = document.createElement("span");
    hiddenText.className = "visually-hidden";
    hiddenText.textContent = " (opens in a new tab)";
    link.appendChild(hiddenText);
    return link;
  }

  function createFighterCard(fighter, side, isChampion) {
    var card = document.createElement("article");
    card.className = "mma-fighter";

    var portrait = document.createElement("div");
    portrait.className = "mma-fighter__portrait";
    var image = document.createElement("img");
    image.className = "mma-fighter__image";
    image.src = fighter.photo;
    image.alt = fighter.name + " portrait";
    image.loading = "lazy";
    image.addEventListener("error", function () {
      image.classList.add("is-unavailable");
    });
    var fallback = document.createElement("span");
    fallback.className = "mma-fighter__fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = fighter.name.split(/\s+/).map(function (part) {
      return part.charAt(0);
    }).join("").slice(0, 2);
    portrait.appendChild(image);
    portrait.appendChild(fallback);

    var body = document.createElement("div");
    body.className = "mma-fighter__body";
    var division = document.createElement("span");
    division.className = "mma-fighter__division";
    division.textContent = fighter.division;

    var name = document.createElement("h3");
    name.className = "mma-fighter__name";
    name.textContent = fighter.name;
    var style = document.createElement("p");
    style.className = "mma-fighter__style";
    style.textContent = fighter.style;
    var credit = document.createElement("p");
    credit.className = "mma-fighter__credit";
    credit.appendChild(document.createTextNode("Photo: "));
    credit.appendChild(createLink(fighter.source, fighter.credit));
    credit.appendChild(document.createTextNode(" · "));
    credit.appendChild(createLink(fighter.licenseUrl, fighter.license));

    body.appendChild(division);
    body.appendChild(name);
    body.appendChild(style);
    body.appendChild(credit);

    if (!isChampion) {
      var pickButton = document.createElement("button");
      pickButton.className = "mma-fighter__pick";
      pickButton.type = "button";
      pickButton.textContent = "Pick Fighter";
      pickButton.setAttribute("data-mma-pick", side);
      pickButton.setAttribute("aria-label", "Pick " + fighter.name + " to advance");
      pickButton.addEventListener("click", function () {
        chooseFighter(side, true);
      });
      body.appendChild(pickButton);
    }

    card.appendChild(portrait);
    card.appendChild(body);
    return card;
  }

  function currentMatchup() {
    return state.matchups[state.matchIndex];
  }

  function renderMatch(focusSide) {
    var matchup = currentMatchup();
    if (!matchup) return;

    state.roundName = state.rounds[state.roundIndex];
    activeDivisionElement.textContent = state.division === "all" ? "All Weight Classes" : state.division;
    divisionLabelElement.textContent = activeDivisionElement.textContent;
    roundElement.textContent = state.roundName;
    matchCountElement.textContent = "Match " + (state.matchIndex + 1) + " of " + state.matchups.length;
    arenaElement.classList.remove("mma-arena--champion");
    arenaElement.replaceChildren(
      createFighterCard(matchup[0], "left", false),
      createVersusLabel(),
      createFighterCard(matchup[1], "right", false)
    );
    messageElement.classList.remove("is-champion");
    messageElement.textContent = "Pick the fighter you want to advance.";
    playAgainButton.hidden = true;
    switchDivisionButton.hidden = true;
    renderRoundProgress();

    if (focusSide) {
      var focusButton = arenaElement.querySelector('[data-mma-pick="' + focusSide + '"]');
      if (focusButton) focusButton.focus();
    }
  }

  function createVersusLabel() {
    var versus = document.createElement("span");
    versus.className = "mma-versus";
    versus.setAttribute("aria-hidden", "true");
    versus.textContent = "VS";
    return versus;
  }

  function setupRound(participants, focusSide) {
    var shuffled = shuffle(participants);
    var targetSize = lowerPowerOfTwo(shuffled.length);
    var matchCount = isPowerOfTwo(shuffled.length) ? shuffled.length / 2 : shuffled.length - targetSize;
    var pairedCount = matchCount * 2;

    state.matchups = [];
    for (var index = 0; index < pairedCount; index += 2) {
      state.matchups.push([shuffled[index], shuffled[index + 1]]);
    }
    state.byeWinners = shuffled.slice(pairedCount);
    state.roundWinners = [];
    state.matchIndex = 0;
    renderMatch(focusSide);
  }

  function startDivision(division, focusSide) {
    state.division = division;
    state.roundIndex = 0;
    state.completed = false;
    var entrants = fighters.filter(function (fighter) {
      return division === "all" || fighter.division === division;
    });
    state.rounds = getRoundNames(entrants.length);
    setupRound(entrants, focusSide);
  }

  function advanceRound(focusSide, lastWinner) {
    var advancingFighters = shuffle(state.byeWinners.concat(state.roundWinners));
    if (advancingFighters.length === 1) {
      crownChampion(advancingFighters[0]);
      return;
    }
    state.roundIndex += 1;
    setupRound(advancingFighters, focusSide);
    messageElement.textContent = lastWinner.name + " advances to " + state.roundName + ".";
  }

  function chooseFighter(side, focusNext) {
    if (state.completed) return;
    var matchup = currentMatchup();
    if (!matchup) return;

    var winner = matchup[side === "left" ? 0 : 1];
    state.roundWinners.push(winner);
    state.matchIndex += 1;
    if (state.matchIndex < state.matchups.length) {
      renderMatch(focusNext ? side : null);
      messageElement.textContent = winner.name + " advances. Choose the next winner.";
      return;
    }
    advanceRound(focusNext ? side : null, winner);
  }

  function crownChampion(champion) {
    state.completed = true;
    saveChampion();
    activeDivisionElement.textContent = state.division === "all" ? "All Weight Classes" : state.division;
    divisionLabelElement.textContent = activeDivisionElement.textContent;
    roundElement.textContent = "Champion";
    matchCountElement.textContent = "Tournament complete";
    roundsElement.replaceChildren();
    state.rounds.forEach(function (name) {
      var item = document.createElement("li");
      item.className = "is-complete";
      item.textContent = name;
      roundsElement.appendChild(item);
    });
    arenaElement.classList.add("mma-arena--champion");
    arenaElement.replaceChildren(createFighterCard(champion, "champion", true));
    messageElement.classList.add("is-champion");
    messageElement.textContent = champion.name + " is your champion.";
    playAgainButton.hidden = false;
    switchDivisionButton.hidden = false;
    playAgainButton.focus();
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (filter) {
        var selected = filter === button;
        filter.classList.toggle("is-active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      startDivision(button.getAttribute("data-mma-division"), null);
    });
  });

  playAgainButton.addEventListener("click", function () {
    startDivision(state.division, "left");
  });

  switchDivisionButton.addEventListener("click", function () {
    var selectedFilter = game.querySelector('[data-mma-division="' + state.division + '"]');
    if (selectedFilter) selectedFilter.focus();
    messageElement.classList.remove("is-champion");
    messageElement.textContent = "Choose a division above to start a new bracket.";
  });

  game.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || state.completed) return;
    if (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
    if (event.target.closest("[data-mma-division]")) return;

    if (event.key === "1" || event.key === "ArrowLeft") {
      event.preventDefault();
      chooseFighter("left", true);
    } else if (event.key === "2" || event.key === "ArrowRight") {
      event.preventDefault();
      chooseFighter("right", true);
    }
  });

  updateTally();
  if (storageWarning) storageNoteElement.textContent = storageWarning;
  startDivision("all", null);
})();
