export const player = {
  x: 2.5,
  y: 2.5,
  angle: 0,
  health: 100
};

export function rotate(amount) {
  player.angle += amount;
}

export function move(distance, isWall) {
  const nx = player.x +
    Math.cos(player.angle) * distance;

  const ny = player.y +
    Math.sin(player.angle) * distance;

  if (!isWall(nx, player.y)) player.x = nx;
  if (!isWall(player.x, ny)) player.y = ny;
}
