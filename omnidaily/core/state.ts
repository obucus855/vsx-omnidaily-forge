import fs from "node:fs";

const file = "omnidaily/state/state.json";

export function loadState() {
  if (!fs.existsSync(file)) {
    return {
      active: true,
      lastRun: null
    };
  }

  return JSON.parse(fs.readFileSync(file,"utf8"));
}

export function saveState(state:any) {
  fs.writeFileSync(
    file,
    JSON.stringify(state,null,2)
  );
}
