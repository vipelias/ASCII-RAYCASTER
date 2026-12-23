import { player } from "./player.js";
import { render } from "./renderer.js";
import { setupControls } from "./controls.js";

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const screen = document.getElementById("screen");

let running = false;

function update() {
  if (!running) return;

  screen.textContent = render(player);

  document.getElementById("position").textContent =
    `POS: ${player.x.toFixed(1)}, ${player.y.toFixed(1)}`;

  document.getElementById("direction").textContent =
    `ÁNGULO: ${player.angle.toFixed(2)}`;

  requestAnimationFrame(() => {
    setTimeout(update, 50);
  });
}

document.getElementById("startButton")
  .addEventListener("click", () => {
    menu.hidden = true;
    game.hidden = false;

    if (!running) {
      running = true;
      setupControls();
      update();
    }
  });

document.getElementById("exitButton")
  .addEventListener("click", () => {
    running = false;
    game.hidden = true;
    menu.hidden = false;
  });
