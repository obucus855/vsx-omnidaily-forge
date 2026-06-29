export interface Rule {
  id: number;
  name: string;
  enabled: boolean;
}

export const rules: Rule[] = [
  { id: 1, name: "base_resolution", enabled: true },
  { id: 2, name: "combat_checks", enabled: true },
  { id: 3, name: "dice_validation", enabled: true },
  { id: 4, name: "target_lock_inhibition", enabled: false }
];

export function isRuleEnabled(id: number): boolean {
  return rules.find(r => r.id === id)?.enabled ?? false;
}
