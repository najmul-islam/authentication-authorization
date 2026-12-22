// Register with jQuery (needs ../auth.js and the jQuery library loaded first)

// message from a failed $.ajax call
function jqueryError(jqXHR) {
  if (jqXHR.status === 0) return NETWORK_ERROR; // the server never replied
  return (
    (jqXHR.responseJSON && jqXHR.responseJSON.message) ||
    "Request failed (status " + jqXHR.status + ")"
  );
}

if (requireGuest()) {
  $("#register").on("submit", function (event) {
    event.preventDefault();

    var $button = $(this).find("button[type=submit]").prop("disabled", true);

    $.ajax({
      url: API_URL + "/register",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify({
        name: $("#name").val(),
        email: $("#email").val(),
        password: $("#password").val(),
      }),
    })
      .done(function () {
        window.location.href = "./login.html?registered=1";
      })
      .fail(function (jqXHR) {
        showMessage(jqueryError(jqXHR));
      })
      .always(function () {
        $button.prop("disabled", false);
      });
  });
}
