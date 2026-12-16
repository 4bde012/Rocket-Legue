export function tickBoostPads(pads, position, deltaSeconds, boost, options = {}) {
  const radius = options.radius ?? 2.4;
  const amount = options.amount ?? 35;
  const cooldown = options.cooldown ?? 8;
  const dt = Math.max(0, Math.min(deltaSeconds, 0.1));
  let nextBoost = Math.max(0, Math.min(100, boost));
  const collected = [];

  for (let index = 0; index < pads.length; index += 1) {
    const pad = pads[index];
    pad.cooldown = Math.max(0, (pad.cooldown ?? 0) - dt);
    if (pad.cooldown > 0) continue;
    const distance = Math.hypot(position.x - pad.x, position.z - pad.z);
    if (distance <= radius && nextBoost < 100) {
      nextBoost = Math.min(100, nextBoost + amount);
      pad.cooldown = cooldown;
      collected.push(index);
    }
  }

  return { boost: nextBoost, collected };
}
