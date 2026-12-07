import type { NetizenTerminalApi } from "../shared/ipc-contract";

declare global {
  interface Window {
    netizenTerminal: NetizenTerminalApi;
  }
}

export {};
