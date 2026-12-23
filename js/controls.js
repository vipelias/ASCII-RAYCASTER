import { move, rotate } from "./player.js";
import { isWall } from "./map.js";
import { CONFIG } from "./config.js";

export function setupControls() {
  document.addEventListener("keydown", event => {
    switch (event.key) {
      case "ArrowUp":
      case "w":
        move(CONFIG.moveSpeed, isWall);
        break;

      case "ArrowDown":
      case "s":
        move(-CONFIG.moveSpeed, isWall);
        break;

      case "ArrowLeft":
      case "a":
        rotate(-CONFIG.turnSpeed);
        break;

      case "ArrowRight":
      case "d":
        rotate(CONFIG.turnSpeed);
        break;
    }
  });

  const bind = (id, action) => {
    document.getElementById(id)
      .addEventListener("click", action);
  };

  bind("moveForward", () =>
    move(CONFIG.moveSpeed, isWall));

  bind("moveBackward", () =>
    move(-CONFIG.moveSpeed, isWall));

  bind("turnLeft", () =>
    rotate(-CONFIG.turnSpeed));

  bind("turnRight", () =>
    rotate(CONFIG.turnSpeed));
}
