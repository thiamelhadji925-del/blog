const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // empêche la page de se recharger

  const nom = document.getElementById("nom").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  message.textContent = `Merci ${nom} ! ${service} demandée pour le ${date}.`;
  formulaire.reset();
});