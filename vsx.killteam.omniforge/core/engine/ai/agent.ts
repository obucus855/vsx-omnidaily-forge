export interface Decision {
  action:string;
  confidence:number;
}

export function decide():Decision {
  return {
    action:"WAIT",
    confidence:0
  };
}
