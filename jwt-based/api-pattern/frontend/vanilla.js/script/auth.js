// Shared helpers used by every page: API address, token storage,
// messages, navbar, page guards and logout.
// Load this file before the page's own script.

var API_URL = "http://localhost:5050/api/user";
var TOKEN_KEY = "token";
var USER_KEY = "user";

// ---------- token storage ----------
// The token is kept in localStorage so it survives a page reload.
// Note: any script on the page can read localStorage, so an XSS bug
// could steal the token. An httpOnly cookie avoids that (a later pattern).

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function saveAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch (error) {
    return null;
  }
}

function isLoggedIn() {
  return !!getToken();
}

// ---------- messages ----------

// show a Bootstrap alert in <div id="message">; type: danger | success | info
function showMessage(text, type) {
  var box = document.getElementById("message");
  if (!box) {
    alert(text);
    return;
  }
  box.className = "alert alert-" + (type || "danger");
  box.textContent = text;
}

// shown by every tool when the request never reaches the server
var NETWORK_ERROR = "Cannot reach the server. Is the backend running?";

// login page: show a notice passed through the URL by another page
function showLoginNotice() {
  var params = new URLSearchParams(window.location.search);
  if (params.has("registered")) {
    showMessage("Registration successful. Please log in.", "success");
  } else if (params.has("expired")) {
    showMessage("Your session has expired. Please log in again.", "info");
  }
}

// XHR only: read the "message" field from an error response
function errorMessage(xhr) {
  try {
    var data = JSON.parse(xhr.responseText);
    if (data && data.message) return data.message;
  } catch (error) {}
  return "Request failed (status " + xhr.status + ")";
}

// ---------- page guards ----------

// pages only for logged-in users (profile)
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.replace("./login.html");
    return false;
  }
  return true;
}

// pages only for guests (login, register)
function requireGuest() {
  if (isLoggedIn()) {
    window.location.replace("./profile.html");
    return false;
  }
  return true;
}

// ---------- logout ----------
// JWT is stateless: logging out just means forgetting the token.
function logout() {
  clearAuth();
  window.location.href = "./login.html";
}

// ---------- navbar ----------
// <li data-auth="guest"> shows only when logged out,
// <li data-auth="user"> shows only when logged in.
function updateNavbar() {
  var loggedIn = isLoggedIn();
  var items = document.querySelectorAll("[data-auth]");
  for (var i = 0; i < items.length; i++) {
    var show = items[i].dataset.auth === (loggedIn ? "user" : "guest");
    items[i].classList.toggle("d-none", !show);
  }

  var welcome = document.getElementById("welcome");
  var user = getSavedUser();
  if (welcome) {
    welcome.textContent =
      loggedIn && user
        ? "Welcome back, " + user.name + "!"
        : "Register or log in to see your profile.";
  }
}

updateNavbar();

var logoutLink = document.getElementById("logout");
if (logoutLink) {
  logoutLink.addEventListener("click", function (event) {
    event.preventDefault();
    logout();
  });
}
