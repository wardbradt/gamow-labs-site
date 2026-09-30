// Backend is a Google Apps Script Web App that adds the submitter to the
// newsletter@gamowlabs.com Google Group. See scripts/newsletter-apps-script.js.
var NEWSLETTER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwSSgEF_1f9vw7zSzciooKg8dA9-jIE9JEK137cUHK9gDk3S1J4rFZAbk4D3sBIF5inLQ/exec';

(function () {
  var form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (NEWSLETTER_ENDPOINT.indexOf('PASTE_') === 0) {
      alert('Newsletter signup is not wired up yet.');
      return;
    }

    var email = form.email.value;

    // mode: 'no-cors' means the response is opaque either way — awaiting it
    // buys no real confirmation, just a wait. Update the UI immediately and
    // let the request finish in the background.
    fetch(NEWSLETTER_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'email=' + encodeURIComponent(email)
    }).catch(function () {
      // Genuine send failure (offline, blocked, etc). Nothing to roll back
      // to since the success message is already showing — safe to ignore.
    });

    form.innerHTML = '<p class="newsletter-success">Thanks — you’re on the list.</p>';
  });
})();
