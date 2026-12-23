import { CONFIG } from "./config.js";
import { castRay, setRayOrigin } from "./raycasting.js";

const textures = ["#", "X", "▓", "▒", "░", "."];

export function render(player) {
  setRayOrigin(
    player.x,
    player.y,
    player.angle
  );

  const output = [];

  for (let y = 0; y < CONFIG.height; y++) {
    let line = "";

    for (let x = 0; x < CONFIG.width; x++) {
      const angle = player.angle +
        (x / CONFIG.width - 0.5) * CONFIG.fov;

      const distance = castRay(angle);

      const wallHeight = Math.floor(
        CONFIG.height / Math.max(0.1, distance)
      );

      const top = Math.floor(
        CONFIG.height / 2 - wallHeight / 2
      );

      const bottom = top + wallHeight;

      if (y >= top && y <= bottom) {
        const shade = Math.min(
          textures.length - 1,
          Math.floor(distance / 2.5)
        );

        line += textures[shade];
      } else if (y < top) {
        line += " ";
      } else {
        line += y > CONFIG.height * 0.8 ? "." : " ";
      }
    }

    output.push(line);
  }

  return output.join("\n");
}
