const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {
  menuToggle.hidden = false;
  menu.classList.add("is-enhanced");

  const closeMenu = () => {
    menu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu",
    );
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.matchMedia("(min-width: 641px)").addEventListener("change", closeMenu);
}

const preview = document.querySelector(".preview-dialog");

if (preview && typeof preview.showModal === "function") {
  const frame = preview.querySelector(".preview-frame");
  const title = preview.querySelector("#preview-title");
  const externalLink = preview.querySelector(".preview-external");
  let trigger = null;
  let observedDocument = null;
  let frameMonitor = null;

  const closeOnEscape = (event) => {
    if (event.key === "Escape" && preview.open) {
      event.preventDefault();
      preview.close();
    }
  };
  const attachFrameKeyboard = () => {
    if (!preview.open) return;
    // The deployed demos share the portfolio's origin.
    // A cross-origin demo can still be closed with the visible button.
    try {
      const frameDocument = frame.contentDocument;
      if (frameDocument && frameDocument !== observedDocument) {
        frameDocument.addEventListener("keydown", closeOnEscape);
        observedDocument = frameDocument;
      }
    } catch {
      // The browser keeps unrelated sites isolated.
    }
  };
  frame.addEventListener("load", attachFrameKeyboard);
  frame.addEventListener("pointerenter", attachFrameKeyboard);
  window.addEventListener("blur", attachFrameKeyboard);

  document.querySelectorAll("[data-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      // Preserve the usual browser shortcuts for opening links.
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.dataset.project;
      frame.title = "Démonstration : " + link.dataset.project;
      externalLink.href = link.href;
      frame.src = link.href;
      preview.showModal();
      frameMonitor = window.setInterval(attachFrameKeyboard, 100);
      attachFrameKeyboard();
      document.body.classList.add("preview-open");
    });
  });

  preview
    .querySelector(".preview-close")
    .addEventListener("click", () => preview.close());
  preview.addEventListener("click", (event) => {
    if (event.target === preview) preview.close();
  });
  preview.addEventListener("close", () => {
    window.clearInterval(frameMonitor);
    frameMonitor = null;
    observedDocument = null;
    frame.removeAttribute("src");
    document.body.classList.remove("preview-open");
    trigger?.focus({ preventScroll: true });
  });
}

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");

if (copyButton && copyStatus && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("colasadrienpro@gmail.com");
      copyStatus.textContent = "Adresse email copiée.";
    } catch {
      copyStatus.textContent =
        "Sélectionnez l’adresse ci-dessus pour la copier.";
    }
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = [
    ...contactForm.querySelectorAll("input[required], textarea[required]"),
  ];
  const status = contactForm.querySelector(".form-status");
  const submitButton = contactForm.querySelector(".submit-button");
  const submitLabel = contactForm.querySelector(".submit-label");
  const unavailable = contactForm.querySelector(".form-unavailable");
  const endpoint = contactForm.getAttribute("action").trim();
  const isConfigured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+\/?$/i.test(
    endpoint,
  );
  let isSending = false;

  // Keep the form inactive until the owner's Formspree URL is configured.
  submitButton.disabled = !isConfigured;
  unavailable.hidden = isConfigured;

  const showStatus = (message, state) => {
    status.textContent = message;
    status.dataset.state = state;
  };

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
      field.removeAttribute("aria-invalid");
      showStatus("", "");
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSending) return;
    if (!isConfigured) {
      showStatus(
        "Le formulaire est momentanément indisponible. Contactez-moi à colasadrienpro@gmail.com.",
        "error",
      );
      return;
    }

    fields.forEach((field) => {
      field.setCustomValidity(
        field.value.trim() ? "" : "Merci de renseigner ce champ.",
      );
      field.removeAttribute("aria-invalid");
    });
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    fields.forEach((field) => data.set(field.name, field.value.trim()));
    data.set("name", data.get("prenom") + " " + data.get("nom"));

    isSending = true;
    submitButton.disabled = true;
    fields.forEach((field) => {
      field.disabled = true;
    });
    submitLabel.textContent = "Envoi en cours…";
    contactForm.setAttribute("aria-busy", "true");
    showStatus("Envoi de votre message en cours…", "");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        credentials: "omit",
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok === true && !result?.errors?.length) {
        contactForm.reset();
        showStatus(
          "Merci ! Votre message a bien été transmis. Je vous répondrai par email.",
          "success",
        );
      } else {
        const messages = {
          400: "Vérifiez les informations du formulaire puis réessayez. Votre message est conservé.",
          422: "Vérifiez les informations du formulaire puis réessayez. Votre message est conservé.",
          429: "Trop de tentatives. Patientez quelques instants avant de réessayer. Votre message est conservé.",
        };
        showStatus(
          messages[response.status] ||
            "Le service d’envoi est momentanément indisponible. Votre message est conservé ; réessayez plus tard ou contactez-moi à colasadrienpro@gmail.com.",
          "error",
        );
        if (Array.isArray(result?.errors)) {
          result.errors.forEach((error) => {
            const field = fields.find((input) => input.name === error.field);
            if (field) {
              field.setAttribute("aria-invalid", "true");
              field.setCustomValidity("Vérifiez les informations de ce champ.");
            }
          });
        }
      }
    } catch (error) {
      showStatus(
        error.name === "AbortError"
          ? "L’envoi n’a pas pu être confirmé à temps. Votre message est conservé. Réessayez plus tard ou contactez-moi à colasadrienpro@gmail.com."
          : "L’envoi n’a pas pu être confirmé. Vérifiez votre connexion puis réessayez. Votre message est conservé.",
        "error",
      );
    } finally {
      window.clearTimeout(timeout);
      isSending = false;
      fields.forEach((field) => {
        field.disabled = false;
      });
      submitButton.disabled = false;
      submitLabel.textContent = "Envoyer le message";
      contactForm.removeAttribute("aria-busy");
      status.focus({ preventScroll: true });
    }
  });
}
