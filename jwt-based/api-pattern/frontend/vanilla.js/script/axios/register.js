// Register with axios (needs ../auth.js and the axios library loaded first)

if (requireGuest()) {
  var registerForm = document.getElementById("register");

  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    var formData = new FormData(registerForm);
    var button = registerForm.querySelector("button[type=submit]");
    button.disabled = true;

    try {
      await axios.post(API_URL + "/register", {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      });

      window.location.href = "./login.html?registered=1";
    } catch (error) {
      // axios DOES throw for any status outside 200-299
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
