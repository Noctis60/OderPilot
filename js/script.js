/* ==========================================================
   OrderPilot — scripts (communs à toutes les pages)
   1. Menu mobile
   2. Formulaires (démonstration et contact)
   ========================================================== */

/* ---------- 1. Menu mobile ---------- */
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    // Ajoute ou retire la classe "nav-open" (le CSS affiche alors le menu)
    const isOpen = menu.classList.toggle("nav-open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu",
    );

    // Icône "menu" quand c'est fermé, icône "croix" quand c'est ouvert
    menuButton.querySelector(".icon-menu").hidden = isOpen;
    menuButton.querySelector(".icon-close").hidden = !isOpen;
  });
}

/* ---------- 2. Formulaires (envoi avec Web3Forms) ---------- */
const form = document.getElementById("form");
const successMessage = document.getElementById("success-message");
const backButton = document.getElementById("back-button");
const formError = document.getElementById("form-error");

// Ce bloc ne s'exécute que sur les pages qui ont un formulaire
if (form && successMessage && backButton && formError) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // empêche le rechargement de la page
    formError.hidden = true; // on cache une éventuelle erreur d'un essai précédent

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true; // évite les doubles clics pendant l'envoi

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();

      if (result.success) {
        // Succès : on cache le formulaire et on affiche la confirmation
        form.hidden = true;
        successMessage.hidden = false;
      } else {
        // Échec : Web3Forms a répondu, mais a refusé l'envoi
        formError.hidden = false;
      }
    } catch (error) {
      // Pas de connexion, ou Web3Forms injoignable
      formError.hidden = false;
    }

    submitButton.disabled = false;
  });

  // "Revenir au formulaire" : on vide les champs et on réaffiche le formulaire
  backButton.addEventListener("click", () => {
    form.reset();
    successMessage.hidden = true;
    form.hidden = false;
  });
}
