/* ==========================================================
   OrderPilot — scripts (communs à toutes les pages)
   1. Menu mobile
   2. Formulaires (démonstration et contact)
   ========================================================== */


/* ---------- 1. Menu mobile ---------- */
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    // Ajoute ou retire la classe "nav-open" (le CSS affiche alors le menu)
    const isOpen = menu.classList.toggle('nav-open');

    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');

    // Icône "menu" quand c'est fermé, icône "croix" quand c'est ouvert
    menuButton.querySelector('.icon-menu').hidden = isOpen;
    menuButton.querySelector('.icon-close').hidden = !isOpen;
  });
}


/* ---------- 2. Formulaires ---------- */
const form = document.getElementById('form');
const successMessage = document.getElementById('success-message');
const backButton = document.getElementById('back-button');

if (form && successMessage && backButton) {
  // À l'envoi : on n'envoie rien (maquette), on affiche juste le message de confirmation
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.hidden = true;
    successMessage.hidden = false;
  });

  // "Revenir au formulaire" : on vide les champs et on réaffiche le formulaire
  backButton.addEventListener('click', () => {
    form.reset();
    successMessage.hidden = true;
    form.hidden = false;
  });
}
