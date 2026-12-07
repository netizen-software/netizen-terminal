import { contextBridge, ipcRenderer } from "electron";
import type { IpcRendererEvent } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-contract";
import type {
  NetizenTerminalApi,
  TerminalStartOptions,
} from "../shared/ipc-contract";

const subscribe = <T>(
  channel: string,
  callback: (value: T) => void,
): (() => void) => {
  const listener = (_event: IpcRendererEvent, value: T): void =>
    callback(value);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
};

const api: NetizenTerminalApi = {
  startTerminal: (options: TerminalStartOptions) =>
    ipcRenderer.invoke(IPC_CHANNELS.terminalStart, options) as Promise<boolean>,
  writeTerminal: (data) => ipcRenderer.send(IPC_CHANNELS.terminalInput, data),
  resizeTerminal: (cols, rows) =>
    ipcRenderer.send(IPC_CHANNELS.terminalResize, cols, rows),
  onTerminalData: (callback) =>
    subscribe<string>(IPC_CHANNELS.terminalData, callback),
  onTerminalExit: (callback) =>
    subscribe<number>(IPC_CHANNELS.terminalExit, callback),
};

contextBridge.exposeInMainWorld("netizenTerminal", api);
