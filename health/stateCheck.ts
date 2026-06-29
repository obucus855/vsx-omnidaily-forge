import fs from "node:fs";

export function stateCheck(){

  const file =
    "omnidaily/state/state.json";

  return {
    name:"OmniDaily State",
    status: fs.existsSync(file)
      ? "OK"
      : "FAIL",
    detail: fs.existsSync(file)
      ? "state available"
      : "state not initialized"
  };
}
