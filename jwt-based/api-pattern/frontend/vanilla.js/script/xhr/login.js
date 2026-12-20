// Login with XMLHttpRequest (needs ../auth.js loaded first)

if (requireGuest()) {
  var loginForm = document.getElementById("login");

  // messages passed from other pages through the URL
  var params = new URLSearchParams(window.location.search);
  if (params.has("registered")) {
    showMessage("Registration successful. Please log in.", "success");
  } else if (params.has("expired")) {
    showMessage("Your session has expired. Please log in again.", "info");
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var formData = new FormData(loginForm);
    var loginData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    var button = loginForm.querySelector("button[type=submit]");
    button.disabled = true;

    var xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL + "/login", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      button.disabled = false;

      if (xhr.status === 200) {
        // response: { message, user: { _id, name, email }, token }
        var response = JSON.parse(xhr.responseText);
        saveAuth(response.token, response.user);
        window.location.href = "./profile.html";
      } else {
        showMessage(errorMessage(xhr));
      }
    };

    xhr.onerror = function () {
      button.disabled = false;
      showMessage("Cannot reach the server. Is the backend running?");
    };

    xhr.send(JSON.stringify(loginData));
  });
}
