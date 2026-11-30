(function () {
  "use strict";
  document.documentElement.className += " js";
  var BP = 900;
  var toggle = document.getElementById("navtoggle");
  var menu = document.getElementById("mobmenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "✕" : "☰";
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > BP && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }
  var qs = document.querySelectorAll(".faq-q");
  for (var i = 0; i < qs.length; i++) {
    qs[i].addEventListener("click", function () {
      var btn = this;
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
    });
  }
})();
