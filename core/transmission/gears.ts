export enum Gear {
  IDLE="IDLE",
  CHECK="CHECK",
  EXECUTE="EXECUTE",
  REPORT="REPORT"
}

export function shift(
  gear:Gear
){
  return {
    currentGear:gear,
    engaged:true
  };
}
