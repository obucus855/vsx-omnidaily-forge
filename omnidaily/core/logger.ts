import fs from "node:fs";
import path from "node:path";

const logDir = path.resolve("omnidaily/logs");

fs.mkdirSync(logDir, { recursive: true });

export function log(message: string) {
  const line = `[${new Date().toISOString()}] ${message}`;
  console.log(line);

  fs.appendFileSync(
    path.join(logDir, "runtime.log"),
    line + "\n"
  );
}
