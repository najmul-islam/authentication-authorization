// Load the profile with fetch (needs ../auth.js loaded first)

async function loadProfile() {
  try {
    const response = await fetch(API_URL + "/profile", {
      // send the JWT so the server knows who we are
      headers: { Authorization: "Bearer " + getToken() },
    });
    const data = await response.json().catch(() => ({}));

    if (response.status === 401 || response.status === 404) {
      // token expired, invalid, or the user no longer exists
      clearAuth();
      window.location.replace("./login.html?expired=1");
      return;
    }
    if (!response.ok) {
      showMessage(data.message || "Request failed (status " + response.status + ")");
      return;
    }

    // data: { user: { _id, name, email } }
    document.getElementById("name").textContent = data.user.name;
    document.getElementById("email").textContent = data.user.email;
  } catch (error) {
    showMessage(NETWORK_ERROR);
  }
}

if (requireAuth()) {
  loadProfile();
}
