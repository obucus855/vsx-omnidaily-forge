import { Phase } from "../phases/phases.js";

export interface Turn {
  player:string;
  phase:Phase;
}

export function createTurn(player:string):Turn {
  return {
    player,
    phase:Phase.SETUP
  };
}
