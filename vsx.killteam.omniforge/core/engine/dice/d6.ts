export function rollD6(random = Math.random): number {
  return Math.floor(random() * 6) + 1;
}

export function rollDice(count: number): number[] {
  return Array.from(
    { length: count },
    () => rollD6()
  );
}
