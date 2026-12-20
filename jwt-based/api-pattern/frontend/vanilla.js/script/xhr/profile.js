// Load the profile with XMLHttpRequest (needs ../auth.js loaded first)

if (requireAuth()) {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL + "/profile", true);

  // send the JWT so the server knows who we are
  xhr.setRequestHeader("Authorization", "Bearer " + getToken());

  xhr.onload = function () {
    if (xhr.status === 200) {
      // response: { user: { _id, name, email } }
      var user = JSON.parse(xhr.responseText).user;
      document.getElementById("name").textContent = user.name;
      document.getElementById("email").textContent = user.email;
    } else if (xhr.status === 401 || xhr.status === 404) {
      // token expired, invalid, or the user no longer exists
      clearAuth();
      window.location.replace("./login.html?expired=1");
    } else {
      showMessage(errorMessage(xhr));
    }
  };

  xhr.onerror = function () {
    showMessage("Cannot reach the server. Is the backend running?");
  };

  xhr.send();
}
