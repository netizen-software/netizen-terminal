export const IPC_CHANNELS = {
  terminalStart: "terminal:start",
  terminalInput: "terminal:input",
  terminalResize: "terminal:resize",
  terminalData: "terminal:data",
  terminalExit: "terminal:exit",
  rendererReady: "renderer:ready",
} as const;

export interface TerminalStartOptions {
  cols: number;
  rows: number;
}

export interface NetizenTerminalApi {
  startTerminal: (options: TerminalStartOptions) => Promise<boolean>;
  writeTerminal: (data: string) => void;
  resizeTerminal: (cols: number, rows: number) => void;
  onTerminalData: (callback: (data: string) => void) => () => void;
  onTerminalExit: (callback: (exitCode: number) => void) => () => void;
}
