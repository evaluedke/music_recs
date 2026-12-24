// SNOWFALL for the Christmas playlist.
// makeSnow(element, count) lets snowflakes fall inside an element.
// Change the numbers below to adjust size and speed.

function makeSnow(element, count) {
  // Respect people who turned off animations in their system settings
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.className = "snow";
  if (element === document.body) layer.classList.add("snow-page");

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 10 + Math.random() * 14 + "px";          // 10–24 px
    flake.style.opacity = 0.6 + Math.random() * 0.4;
    flake.style.animationDuration = 7 + Math.random() * 8 + "s";    // 7–15 s per fall
    flake.style.animationDelay = -Math.random() * 15 + "s";         // already falling when the page opens
    layer.appendChild(flake);
  }

  element.appendChild(layer);
}
