import { CONFIG } from "./config.js";
import { WORLD } from "./map.js";

export function castRay(angle) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);

  let distance = 0;
  const step = 0.025;

  while (distance < CONFIG.maxDepth) {
    distance += step;

    const x = playerX + dx * distance;
    const y = playerY + dy * distance;

    const row = WORLD[Math.floor(y)];

    if (!row || row[Math.floor(x)] !== ".") {
      return distance * Math.cos(
        angle - playerAngle
      );
    }
  }

  return CONFIG.maxDepth;
}

let playerX = 2.5;
let playerY = 2.5;
let playerAngle = 0;

export function setRayOrigin(x, y, angle) {
  playerX = x;
  playerY = y;
  playerAngle = angle;
}
