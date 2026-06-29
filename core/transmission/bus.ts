import type {
  ForgeMessage,
  TransmissionResult
} from "./types.js";

export function transmit(
  message:ForgeMessage
):TransmissionResult {

  return {
    delivered:true,
    message
  };
}
