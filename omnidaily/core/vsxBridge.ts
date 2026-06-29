import {
  createGameState,
  validateState,
  resolveAttack,
  Phase
} from "../../vsx.killteam.omniforge/core/engine/index.js";

export function runVSXCycle() {
  const state = createGameState();

  const valid = validateState(state);

  if (!valid) {
    throw new Error("Invalid VSX game state");
  }

  const attack = resolveAttack(4);

  return {
    phase: Phase.SETUP,
    state,
    attack
  };
}
