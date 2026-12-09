(function () {
  var filters = Array.prototype.slice.call(document.querySelectorAll("[data-project-filter]"));
  var projects = Array.prototype.slice.call(document.querySelectorAll(".project-card[data-category]"));
  var status = document.querySelector("#project-filter-status");

  if (!filters.length || !projects.length) return;

  function applyFilter(filter) {
    var category = filter.getAttribute("data-project-filter");
    var visibleCount = 0;

    filters.forEach(function (button) {
      var selected = button === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    projects.forEach(function (project) {
      var visible = category === "all" || project.getAttribute("data-category") === category;
      project.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (status) {
      status.textContent = category === "all"
        ? "Showing all " + visibleCount + " projects."
        : "Showing " + visibleCount + (visibleCount === 1 ? " project." : " projects.");
    }
  }

  filters.forEach(function (filter) {
    filter.addEventListener("click", function () {
      applyFilter(filter);
    });
  });
})();
