export interface UnitState {
  id: string;
  name: string;
  wounds: number;
  active: boolean;
}

export interface GameState {
  round: number;
  activePlayer: string;
  units: UnitState[];
}

export function createGameState(): GameState {
  return {
    round: 1,
    activePlayer: "player1",
    units: []
  };
}
