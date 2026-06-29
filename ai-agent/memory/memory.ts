import fs from "node:fs";

const file="ai-agent/memory/state.json";

export function saveMemory(data:unknown){
  fs.writeFileSync(
    file,
    JSON.stringify(data,null,2)
  );
}

export function loadMemory(){
  if(!fs.existsSync(file)){
    return {};
  }

  return JSON.parse(
    fs.readFileSync(file,"utf8")
  );
}
