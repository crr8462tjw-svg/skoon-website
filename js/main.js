(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var main = document.querySelector("main");
  var footer = document.querySelector(".site-footer");

  function setOpen(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
    if (main) main.inert = open;
    if (footer) footer.inert = open;
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && toggle.getAttribute("aria-expanded") === "true") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        document.body.classList.remove("nav-open");
        if (main) main.inert = false;
        if (footer) footer.inert = false;
      }
    });
  }

  document.querySelectorAll("[data-whatsapp-placeholder]").forEach(function (button) {
    button.addEventListener("click", function () {
      var note = document.getElementById(button.getAttribute("aria-describedby"));
      if (note) {
        note.hidden = false;
        note.focus();
      }
    });
  });

  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var status = document.getElementById("form-status");

  function cleanLine(value) {
    return String(value || "").replace(/[\r\n]+/g, " ").trim();
  }

  function showError(id, message) {
    var field = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    if (!field) return;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (error) {
        error.hidden = false;
        error.textContent = message;
      }
    } else {
      field.removeAttribute("aria-invalid");
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var data = new FormData(form);
    var name = cleanLine(data.get("name"));
    var email = cleanLine(data.get("email"));
    var phone = cleanLine(data.get("phone"));
    var business = cleanLine(data.get("business"));
    var message = String(data.get("message") || "").trim();
    var consent = form.elements.consent.checked;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var valid = true;

    showError("name", name ? "" : "Enter your name.");
    showError("email", emailOk ? "" : "Enter a valid email address.");
    showError("business", business ? "" : "Choose the type of business.");
    showError("message", message ? "" : "Tell us a little about the business.");
    showError("consent", consent ? "" : "Confirm that we may reply to this enquiry.");

    if (!name || !emailOk || !business || !message || !consent) valid = false;
    if (!valid) {
      var firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var body = [
      "Enquiry via skoonai.co.za",
      "",
      "Name: " + name,
      "Email: " + email,
      "Phone: " + (phone || "Not given"),
      "Business: " + business,
      "",
      message
    ].join("\r\n");

    var href =
      "mailto:hello@skoonai.co.za?subject=" +
      encodeURIComponent("Skoon enquiry — " + business) +
      "&body=" +
      encodeURIComponent(body);

    if (status) {
      status.hidden = false;
      status.textContent =
        "Your email app should open with this enquiry addressed to hello@skoonai.co.za. If it does not, send the same details directly to that address.";
    }

    window.location.href = href;
  });
})();
