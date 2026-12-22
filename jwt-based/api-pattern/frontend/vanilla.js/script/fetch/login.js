// Login with fetch (needs ../auth.js loaded first)

if (requireGuest()) {
  var loginForm = document.getElementById("login");

  showLoginNotice();

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    var formData = new FormData(loginForm);
    var button = loginForm.querySelector("button[type=submit]");
    button.disabled = true;

    try {
      const response = await fetch(API_URL + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const data = await response.json().catch(() => ({}));

      // fetch does NOT throw for 400/401/500: check response.ok yourself
      if (!response.ok) {
        showMessage(data.message || "Request failed (status " + response.status + ")");
        return;
      }

      // data: { message, user: { _id, name, email }, token }
      saveAuth(data.token, data.user);
      window.location.href = "./profile.html";
    } catch (error) {
      // fetch throws only when the request could not be sent at all
      showMessage(NETWORK_ERROR);
    } finally {
      button.disabled = false;
    }
  });
}
