#!/usr/bin/env node

import { spawn } from "node:child_process";

const args = process.argv.slice(2);

const child = spawn(
  "yarn",
  ["forge", ...args],
  {
    stdio: "inherit",
    cwd: process.cwd()
  }
);

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
