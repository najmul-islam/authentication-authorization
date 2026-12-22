// Loads this page's request code with the chosen tool, so the same page
// can be tried with XMLHttpRequest, fetch, axios or jQuery.
//
// The page names itself with <body data-page="login">, and this file loads
// script/<tool>/<page>.js (plus the library first, for axios and jQuery).
// The tool comes from ?tool=... in the URL, else the last choice, else xhr.
//
// In your own project you would skip this file and write one
// <script src="./script/fetch/login.js"></script> directly.
// Load after auth.js.

(function () {
  var TOOLS = {
    xhr: { label: "XMLHttpRequest" },
    fetch: { label: "fetch" },
    axios: {
      label: "axios",
      lib: "https://cdn.jsdelivr.net/npm/axios@1.7.9/dist/axios.min.js",
    },
    jquery: {
      label: "jQuery",
      lib: "https://code.jquery.com/jquery-3.7.1.min.js",
    },
  };

  var params = new URLSearchParams(window.location.search);
  var tool = params.get("tool") || localStorage.getItem("tool") || "xhr";
  if (!TOOLS[tool]) tool = "xhr";
  localStorage.setItem("tool", tool);

  // navbar <select id="tool">: switching reloads the page with the new tool
  var select = document.getElementById("tool");
  if (select) {
    select.value = tool;
    select.addEventListener("change", function () {
      localStorage.setItem("tool", select.value);
      var url = new URL(window.location.href);
      url.searchParams.delete("tool");
      window.location.href = url.toString();
    });
  }

  var page = document.body.dataset.page;
  if (!page) return; // e.g. the home page has no requests

  var pageScript = "./script/" + tool + "/" + page + ".js";

  // tell the reader which file is running
  var info = document.getElementById("tool-info");
  if (info) {
    info.textContent =
      "Requests on this page use " + TOOLS[tool].label + ": " + pageScript.slice(2);
  }

  function load(src, next) {
    var script = document.createElement("script");
    script.src = src;
    script.onload = next || null;
    script.onerror = function () {
      showMessage("Could not load " + src);
    };
    document.body.appendChild(script);
  }

  // Submit buttons start disabled in the HTML: a click before the page
  // script is ready would make the browser send the form by itself.
  // Enable them once the script has loaded.
  function ready() {
    var buttons = document.querySelectorAll("form button[type=submit]");
    for (var i = 0; i < buttons.length; i++) buttons[i].disabled = false;
    document.body.dataset.ready = "true";
  }

  if (TOOLS[tool].lib) {
    load(TOOLS[tool].lib, function () {
      load(pageScript, ready);
    });
  } else {
    load(pageScript, ready);
  }
})();
