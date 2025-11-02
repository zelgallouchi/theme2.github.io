document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const confirmation = document.getElementById("confirmation");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // empêche le rechargement de la page

    // on cache le formulaire
    form.style.display = "none";

    // on affiche le message de confirmation
    confirmation.style.display = "block";
  });
});
