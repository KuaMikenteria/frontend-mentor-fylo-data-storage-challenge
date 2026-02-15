const slider = document.getElementById("slider");
const usedValue = document.getElementById("usedValue");
const leftValue = document.getElementById("leftValue");

function updateSlider() {
  const max = slider.max;
  const value = slider.value;
  const percent = (value / max) * 100;

  // update text
  usedValue.textContent = value;
  leftValue.textContent = max - value;

  // gradient fill effect
  slider.style.background = `linear-gradient(
    to right,
    hsl(6, 100%, 80%) 0%,
    hsl(335, 100%, 65%) ${percent}%,
    hsl(229, 57%, 11%) ${percent}%,
    hsl(229, 57%, 11%) 100%
  )`;
}

slider.addEventListener("input", updateSlider);
updateSlider(); // run on load
