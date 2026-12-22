// Load the profile with axios (needs ../auth.js and the axios library loaded first)

async function loadProfile() {
  try {
    const response = await axios.get(API_URL + "/profile", {
      // send the JWT so the server knows who we are
      headers: { Authorization: "Bearer " + getToken() },
    });

    // response.data: { user: { _id, name, email } }
    document.getElementById("name").textContent = response.data.user.name;
    document.getElementById("email").textContent = response.data.user.email;
  } catch (error) {
    if (!error.response) {
      showMessage(NETWORK_ERROR);
    } else if (error.response.status === 401 || error.response.status === 404) {
      // token expired, invalid, or the user no longer exists
      clearAuth();
      window.location.replace("./login.html?expired=1");
    } else {
      showMessage(
        (error.response.data && error.response.data.message) ||
          "Request failed (status " + error.response.status + ")"
      );
    }
  }
}

if (requireAuth()) {
  loadProfile();
}
