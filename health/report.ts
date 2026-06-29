import { runtimeCheck } from "./runtimeCheck.js";
import { dependencyCheck } from "./dependencyCheck.js";
import { stateCheck } from "./stateCheck.js";
import { transmissionCheck } from "./transmissionCheck.js";

export function healthReport(){

  return [
    runtimeCheck(),
    dependencyCheck(),
    stateCheck(),
    transmissionCheck()
  ];
}
