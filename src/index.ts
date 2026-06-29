import { log } from "../omnidaily/core/logger.js";
import { runScheduler } from "../omnidaily/core/scheduler.js";

log("VSX OmniDaily Forge boot");

runScheduler();

log("Forge heartbeat complete");
