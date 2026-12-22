// Login with jQuery (needs ../auth.js and the jQuery library loaded first)

// message from a failed $.ajax call
function jqueryError(jqXHR) {
  if (jqXHR.status === 0) return NETWORK_ERROR; // the server never replied
  return (
    (jqXHR.responseJSON && jqXHR.responseJSON.message) ||
    "Request failed (status " + jqXHR.status + ")"
  );
}

if (requireGuest()) {
  showLoginNotice();

  $("#login").on("submit", function (event) {
    event.preventDefault();

    var $button = $(this).find("button[type=submit]").prop("disabled", true);

    $.ajax({
      url: API_URL + "/login",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify({
        email: $("#email").val(),
        password: $("#password").val(),
      }),
    })
      .done(function (data) {
        // data: { message, user: { _id, name, email }, token }
        saveAuth(data.token, data.user);
        window.location.href = "./profile.html";
      })
      .fail(function (jqXHR) {
        showMessage(jqueryError(jqXHR));
      })
      .always(function () {
        $button.prop("disabled", false);
      });
  });
}
