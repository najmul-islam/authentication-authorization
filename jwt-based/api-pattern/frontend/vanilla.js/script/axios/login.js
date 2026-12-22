// Login with axios (needs ../auth.js and the axios library loaded first)

if (requireGuest()) {
  var loginForm = document.getElementById("login");

  showLoginNotice();

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    var formData = new FormData(loginForm);
    var button = loginForm.querySelector("button[type=submit]");
    button.disabled = true;

    try {
      // axios turns the object into JSON and sets Content-Type for you
      const response = await axios.post(API_URL + "/login", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      // response.data: { message, user: { _id, name, email }, token }
      saveAuth(response.data.token, response.data.user);
      window.location.href = "./profile.html";
    } catch (error) {
      // axios DOES throw for any status outside 200-299;
      // error.response is the server's answer, missing if it never replied
      if (error.response) {
        showMessage(
          (error.response.data && error.response.data.message) ||
            "Request failed (status " + error.response.status + ")"
        );
      } else {
        showMessage(NETWORK_ERROR);
      }
    } finally {
      button.disabled = false;
    }
  });
}
