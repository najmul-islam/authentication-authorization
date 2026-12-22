// Load the profile with jQuery (needs ../auth.js and the jQuery library loaded first)

if (requireAuth()) {
  $.ajax({
    url: API_URL + "/profile",
    method: "GET",
    // send the JWT so the server knows who we are
    headers: { Authorization: "Bearer " + getToken() },
  })
    .done(function (data) {
      // data: { user: { _id, name, email } }
      $("#name").text(data.user.name);
      $("#email").text(data.user.email);
    })
    .fail(function (jqXHR) {
      if (jqXHR.status === 401 || jqXHR.status === 404) {
        // token expired, invalid, or the user no longer exists
        clearAuth();
        window.location.replace("./login.html?expired=1");
      } else if (jqXHR.status === 0) {
        showMessage(NETWORK_ERROR);
      } else {
        showMessage(
          (jqXHR.responseJSON && jqXHR.responseJSON.message) ||
            "Request failed (status " + jqXHR.status + ")"
        );
      }
    });
}
