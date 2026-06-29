import { plan } from "../planner/planner.js";

export function runAgent(){

  const tasks = [
    {
      id:"forge-check",
      name:"system_validation",
      priority:10
    }
  ];

  return plan(tasks);
}
