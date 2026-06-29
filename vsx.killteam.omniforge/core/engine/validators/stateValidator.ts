import type { GameState } from "../state/gameState.js";

export function validateState(state: GameState): boolean {
  if (state.round < 1) return false;

  if (!state.activePlayer) return false;

  return true;
}
