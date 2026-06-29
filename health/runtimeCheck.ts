export interface CheckResult {
  name:string;
  status:"OK"|"FAIL";
  detail:string;
}

export function runtimeCheck():CheckResult {

  return {
    name:"Node Runtime",
    status:"OK",
    detail:process.version
  };
}
