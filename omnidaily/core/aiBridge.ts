import { log } from "./logger.js";
import { runAgent } from "../../ai-agent/core/agent.js";

export function runAI(){

  log("AI planner started");

  const decisions = runAgent();

  log(
    `AI decisions: ${JSON.stringify(decisions)}`
  );

  return decisions;
}
