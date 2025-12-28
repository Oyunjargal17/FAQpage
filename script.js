const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const btnPlus = card.querySelector(".btnPlus");
  const btnMinus = card.querySelector(".btnMinus");
  const text = card.querySelector(".text");

  btnPlus.addEventListener("click", () => {
    btnPlus.classList.add("hidden");
    btnMinus.classList.add("show");
    text.classList.add("show");
  });

  btnMinus.addEventListener("click", () => {
    btnMinus.classList.remove("show");
    btnPlus.classList.remove("hidden");
    text.classList.remove("show");
  });
});
