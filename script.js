// 1. Animations automatiques à l'arrivée sur le site
document.documentElement.classList.add("js");
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.body.classList.add("loaded");
  });
});

// 2. Bouton hamburger
const toggler = document.querySelector(".navbar-toggler");
const menu = document.querySelector("#navbarSupportedContent");

if (toggler && menu) {
  toggler.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
}

// 3. Liste déroulante "Nos biens"
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

if (dropdownToggle && dropdownMenu) {
  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();
    dropdownMenu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      dropdownMenu.classList.remove("show");
    }
  });
}

// 4. Formulaire de contact (page contact.html)
const form = document.querySelector("#formContact");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const champs = [
      { el: document.querySelector("#nom"), test: (v) => v.length >= 2, msg: "Entrez votre nom." },
      { el: document.querySelector("#email"), test: (v) => /^\S+@\S+\.\S+$/.test(v), msg: "Email invalide." },
      { el: document.querySelector("#message"), test: (v) => v.length >= 10, msg: "Message trop court (10 caractères minimum)." }
    ];

    let valide = true;

    champs.forEach(({ el, test, msg }) => {
      const erreur = el.nextElementSibling;
      if (test(el.value.trim())) {
        el.classList.remove("invalide");
        erreur.textContent = "";
      } else {
        el.classList.add("invalide");
        erreur.textContent = msg;
        valide = false;
      }
    });

    if (valide) {
      document.querySelector("#succes").textContent = "Merci ! Votre message a bien été envoyé.";
      form.reset();
    }
  });
}

// 5. Formulaire "Restez connectés" du footer
const newsletter = document.querySelector(".newslater");

if (newsletter) {
  newsletter.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = newsletter.querySelector("input");
    const bouton = newsletter.querySelector("button");

    bouton.textContent = "Merci !";
    input.value = "";
    setTimeout(() => (bouton.textContent = "Souscrire"), 3000);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});