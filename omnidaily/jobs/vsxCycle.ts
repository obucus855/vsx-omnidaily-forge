import { log } from "../core/logger.js";
import { runVSXCycle } from "../core/vsxBridge.js";

export function executeVSXCycle() {
  log("Starting VSX engine cycle");

  const result = runVSXCycle();

  log(
    `VSX cycle complete: ${JSON.stringify(result.attack)}`
  );

  return result;
}
