// Register with fetch (needs ../auth.js loaded first)

if (requireGuest()) {
  var registerForm = document.getElementById("register");

  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    var formData = new FormData(registerForm);
    var button = registerForm.querySelector("button[type=submit]");
    button.disabled = true;

    try {
      const response = await fetch(API_URL + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const data = await response.json().catch(() => ({}));

      // fetch does NOT throw for 400/500: check response.ok yourself
      if (!response.ok) {
        showMessage(data.message || "Request failed (status " + response.status + ")");
        return;
      }

      window.location.href = "./login.html?registered=1";
    } catch (error) {
      showMessage(NETWORK_ERROR);
    } finally {
      button.disabled = false;
    }
  });
}
