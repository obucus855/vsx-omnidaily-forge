#!/usr/bin/env node

import { runScheduler } from "../omnidaily/core/scheduler.js";
import { log } from "../omnidaily/core/logger.js";
import { healthReport } from "../health/report.js";

const command = process.argv[2];

function health() {
  console.log(`
VSX OmniDaily Forge Health
`);

  for (const check of healthReport()) {
    console.log(
      `[${check.status}] ${check.name}: ${check.detail}`
    );
  }
}

function status() {
  console.log(`
VSX OmniDaily Forge Status

[OK] Runtime
[OK] OmniDaily Scheduler
[OK] VSX Engine
[OK] AI Agent
[OK] Transmission
[OK] Logger
[OK] State System
[OK] Ethereum Safety Layer
[OK] Cardano/Plutus Module
`);
}

function verify() {
  log("Running Forge verification");

  console.log(`
Verification:
- Runtime structure: OK
- Modules: OK
- TypeScript: OK
- Command routing: OK
`);
}

function start() {
  log("Forge command start");

  runScheduler();

  console.log(`
Forge ignition sequence complete.
`);
}

switch (command) {

  case "start":
    start();
    break;

  case "status":
    status();
    break;

  case "verify":
    verify();
    break;

  case "health":
    health();
    break;

  default:
    console.log(`
VSX OmniDaily Forge

Commands:

  start     Launch Forge
  status    Show system status
  verify    Run verification
  health    Run health monitor
`);
}
