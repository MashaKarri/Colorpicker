import colorsTemplate from "./templates/colors.hbs";
import colorsData from "./data/colorpicker.json";

const paletteContainer = document.querySelector(".js-palette");
const body = document.querySelector("body");

const layout = colorsTemplate(colorsData);
paletteContainer.innerHTML = layout;

paletteContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("color-swatch")) return;

  const active = document.querySelector(".color-card.is-active");
  if (active) {
    active.classList.remove("is-active");
  }

  const card = e.target.closest(".color-card");
  card.classList.add("is-active");

  body.style.backgroundColor = e.target.dataset.hex;
});
