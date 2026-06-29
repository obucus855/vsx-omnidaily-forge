import fs from "node:fs";

export function dependencyCheck(){

  const exists = fs.existsSync("package.json");

  return {
    name:"Dependencies",
    status: exists ? "OK" : "FAIL",
    detail: exists
      ? "package.json detected"
      : "package.json missing"
  };
}
