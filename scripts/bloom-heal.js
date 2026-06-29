import fs from "fs";
import { execSync } from "child_process";

const ROOT = process.cwd();

const log = (msg) =>
  console.log(`[BLOOM] ${new Date().toISOString()} ${msg}`);

// -----------------------------
// SAFE EXECUTION WRAPPER
// -----------------------------
function run(cmd) {
  log(`exec: ${cmd}`);
  return execSync(cmd, { stdio: "inherit" });
}

// -----------------------------
// STRUCTURE EXPECTATION MAP
// -----------------------------
const REQUIRED_DIRS = [
  "apps/cli",
  "bin",
  "core",
  "modules",
  "ai-agent",
  "health",
  "ethereum",
  "omnidaily",
  "scripts",
  "release/attestations",
  "release/manifests"
];

// -----------------------------
// CLEAN RULES (SAFE ONLY)
// -----------------------------
const SAFE_DELETE = [
  "node_modules",
  "dist",
  "tsc",
  "*.log"
];

// -----------------------------
// VERIFY STRUCTURE
// -----------------------------
function ensureStructure() {
  log("Checking structure drift...");

  for (const dir of REQUIRED_DIRS) {
    if (!fs.existsSync(dir)) {
      log(`missing: ${dir} -> creating`);
      fs.mkdirSync(dir, { recursive: true });
    }
  }
}

// -----------------------------
// OID VALIDATION
// -----------------------------
function verifyOID() {
  log("Checking OID covenant...");

  const required = [
    "release/attestations/oath.json",
    "release/attestations/loyalty-contract.json",
    "release/attestations/approval.json"
  ];

  for (const file of required) {
    if (!fs.existsSync(file)) {
      log(`MISSING ATTESTATION: ${file}`);
      return false;
    }
  }

  log("OID attestations present");
  return true;
}

// -----------------------------
// SAFE CLEAN BUILD
// -----------------------------
function cleanBuild() {
  log("Cleaning build artifacts...");

  run("rm -rf dist || true");
  run("rm -rf tsc || true");

  log("Rebuilding TypeScript...");
  run("npm run build");
}

// -----------------------------
// HEALTH CHECK
// -----------------------------
function runHealth() {
  log("Running system validation...");
  run("node scripts/run-all.js");
}

// -----------------------------
// BLOOM REPORT
// -----------------------------
function report(status) {
  console.log("\n========================");
  console.log("VSX AUTO-BLOOM REPORT");
  console.log("========================");
  console.log(`STATUS: ${status ? "STABLE" : "DEGRADED"}`);
  console.log("========================\n");
}

// -----------------------------
// MAIN ENGINE
// -----------------------------
function bloom() {
  log("AUTO-BLOOM START");

  ensureStructure();

  const oid = verifyOID();

  cleanBuild();

  runHealth();

  report(oid);

  log("AUTO-BLOOM COMPLETE");
}

bloom();
