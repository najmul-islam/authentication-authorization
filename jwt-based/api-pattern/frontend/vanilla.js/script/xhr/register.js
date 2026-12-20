// Register with XMLHttpRequest (needs ../auth.js loaded first)

if (requireGuest()) {
  var registerForm = document.getElementById("register");

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var formData = new FormData(registerForm);
    var data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    var button = registerForm.querySelector("button[type=submit]");
    button.disabled = true;

    var xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL + "/register", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
      button.disabled = false;

      if (xhr.status === 201) {
        window.location.href = "./login.html?registered=1";
      } else {
        showMessage(errorMessage(xhr));
      }
    };

    xhr.onerror = function () {
      button.disabled = false;
      showMessage("Cannot reach the server. Is the backend running?");
    };

    xhr.send(JSON.stringify(data));
  });
}
