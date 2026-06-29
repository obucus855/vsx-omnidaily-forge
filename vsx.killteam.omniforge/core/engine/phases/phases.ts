export enum Phase {
  SETUP = "SETUP",
  INITIATIVE = "INITIATIVE",
  MOVEMENT = "MOVEMENT",
  SHOOTING = "SHOOTING",
  FIGHT = "FIGHT",
  END = "END"
}

export function nextPhase(current: Phase): Phase {
  const order = [
    Phase.SETUP,
    Phase.INITIATIVE,
    Phase.MOVEMENT,
    Phase.SHOOTING,
    Phase.FIGHT,
    Phase.END
  ];

  const index = order.indexOf(current);

  return order[
    Math.min(index + 1, order.length - 1)
  ];
}
