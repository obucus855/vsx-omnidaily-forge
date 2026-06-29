import { rollD6 } from "../dice/d6.js";
import { isRuleEnabled } from "../rules/ruleRegistry.js";

export interface AttackResult {
  roll: number;
  hit: boolean;
  rule4_applied: boolean;
}

export function resolveAttack(skill: number): AttackResult {
  const roll = rollD6();

  const rule4 = isRuleEnabled(4);

  const blockedByRule4 = rule4 && roll === 4;

  return {
    roll,
    rule4_applied: rule4,
    hit: !blockedByRule4 && roll >= skill
  };
}
