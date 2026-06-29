import { log } from "./logger.js";
import { executeVSXCycle } from "../jobs/vsxCycle.js";
import { runAI } from "./aiBridge.js";

export function runScheduler() {

  log("OmniDaily scheduler started");

  runAI();

  executeVSXCycle();

  log("OmniDaily scheduler finished");
}
