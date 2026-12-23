(function () {
  // Beim Livegang: Web3Forms-Access-Key eintragen, dann wird die Anfrage per E-Mail zugestellt.
  var WEB3FORMS_KEY = "";
  var form = document.getElementById("anfrage");
  if (!form) return;
  var status = document.getElementById("f-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var mail = form.elements.email.value.trim();
    if (!name || !mail || mail.indexOf("@") < 1) { status.textContent = "Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an."; return; }
    if (!form.elements.datenschutz.checked) { status.textContent = "Bitte bestätigen Sie den Hinweis zum Datenschutz."; return; }
    if (!WEB3FORMS_KEY) { status.textContent = "Entwurf: Das Formular wird beim Livegang angebunden. Bis dahin erreichen Sie uns per Telefon oder E-Mail."; return; }
    var data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", "Neue Anfrage über zaubereulen.de");
    status.textContent = "Wird gesendet …";
    fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
      .then(function (r) { return r.json(); })
      .then(function (j) { status.textContent = j.success ? "Danke! Wir melden uns so schnell wie möglich bei Ihnen." : "Das hat nicht geklappt. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail."; if (j.success) form.reset(); })
      .catch(function () { status.textContent = "Das hat nicht geklappt. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail."; });
  });
})();
