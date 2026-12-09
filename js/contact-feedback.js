(function () {
  var STORAGE_KEY = "vaqif-portfolio-feedback";
  var form = document.querySelector("[data-feedback-form]");
  var entriesContainer = document.querySelector("[data-feedback-entries]");
  var emptyMessage = document.querySelector("[data-feedback-empty]");
  var feedbackStatus = document.querySelector("[data-feedback-status]");

  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard copy was not permitted.");
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach(function (button) {
      button.addEventListener("click", function () {
        var card = button.closest(".contact-card");
        var status = card && card.querySelector("[data-copy-status]");
        var email = button.getAttribute("data-copy-email");
        var copy;

        if (navigator.clipboard && window.isSecureContext) {
          copy = navigator.clipboard.writeText(email).catch(function () {
            legacyCopy(email);
          });
        } else {
          copy = Promise.resolve().then(function () {
            legacyCopy(email);
          });
        }

        copy.then(function () {
          if (status) status.textContent = "Email copied to clipboard.";
        }).catch(function () {
          if (status) status.textContent = "Copy failed. You can select the email address and copy it manually.";
        });
      });
    });
  }

  function isValidEntry(entry) {
    return entry &&
      typeof entry.name === "string" &&
      (typeof entry.message === "string" || typeof entry.comment === "string") &&
      (entry.topic === undefined || typeof entry.topic === "string") &&
      (entry.rating === null || (Number.isInteger(entry.rating) && entry.rating >= 1 && entry.rating <= 5)) &&
      typeof entry.date === "string" &&
      Number.isFinite(Date.parse(entry.date));
  }

  function readEntries() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      throw new Error("Browser storage is unavailable.");
    }

    if (!raw) return [];

    var entries;
    try {
      entries = JSON.parse(raw);
    } catch (error) {
      throw new Error("The saved feedback data could not be read.");
    }
    if (!Array.isArray(entries) || !entries.every(isValidEntry)) {
      throw new Error("The saved feedback data has an unexpected format.");
    }
    return entries;
  }

  function renderEntries(entries) {
    entriesContainer.replaceChildren();
    emptyMessage.hidden = entries.length > 0;

    entries.slice().reverse().forEach(function (entry) {
      var article = document.createElement("article");
      article.className = "feedback-entry";

      var heading = document.createElement("div");
      heading.className = "feedback-entry__heading";

      var name = document.createElement("strong");
      name.textContent = entry.name;
      heading.appendChild(name);

      if (entry.topic) {
        var topic = document.createElement("span");
        topic.className = "badge";
        topic.textContent = entry.topic;
        heading.appendChild(topic);
      }

      if (entry.rating !== null) {
        var rating = document.createElement("span");
        rating.className = "badge";
        rating.textContent = entry.rating + " / 5";
        heading.appendChild(rating);
      }

      var date = document.createElement("time");
      date.className = "feedback-entry__date";
      date.dateTime = entry.date;
      date.textContent = new Date(entry.date).toLocaleDateString();
      heading.appendChild(date);

      var comment = document.createElement("p");
      comment.className = "feedback-entry__comment";
      comment.textContent = typeof entry.message === "string" ? entry.message : entry.comment;

      article.append(heading, comment);
      entriesContainer.appendChild(article);
    });
  }

  function setFeedbackStatus(message) {
    feedbackStatus.textContent = message;
  }

  function initFeedback() {
    if (!form || !entriesContainer || !emptyMessage || !feedbackStatus) return;

    try {
      renderEntries(readEntries());
    } catch (error) {
      setFeedbackStatus(error.message + " Feedback cannot be loaded or updated.");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var topic = String(data.get("topic") || "").trim();
      var message = String(data.get("message") || "").trim();
      var ratingValue = String(data.get("rating") || "");
      var rating = ratingValue ? Number(ratingValue) : null;

      if (!name || !message || (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5))) {
        setFeedbackStatus("Please enter a name and message, and choose a valid rating.");
        return;
      }

      try {
        var entries = readEntries();
        entries.push({
          name: name,
          topic: topic,
          message: message,
          rating: rating,
          date: new Date().toISOString()
        });
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        renderEntries(entries);
        form.reset();
        setFeedbackStatus("Feedback saved in this browser.");
      } catch (error) {
        setFeedbackStatus(error.message + " Your feedback was not saved.");
      }
    });
  }

  initCopyButtons();
  initFeedback();
})();
