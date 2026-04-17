const cards = document.querySelectorAll(".flower-card");

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    card.textContent = "Beautiful Daisy " + (index + 1);
  });
});
