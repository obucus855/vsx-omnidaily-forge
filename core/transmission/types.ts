export interface ForgeMessage {
  source:string;
  target:string;
  action:string;
  payload:unknown;
  timestamp:string;
}

export interface TransmissionResult {
  delivered:boolean;
  message:ForgeMessage;
}
