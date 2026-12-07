import { app, BrowserWindow, ipcMain } from "electron";
import * as pty from "node-pty";
import { IPC_CHANNELS } from "../shared/ipc-contract";
import type { TerminalStartOptions } from "../shared/ipc-contract";

let terminal: pty.IPty | undefined;

export const registerTerminalIpc = (): void => {
  ipcMain.handle(
    IPC_CHANNELS.terminalStart,
    (event, options: TerminalStartOptions): boolean => {
      if (terminal !== undefined) {
        return true;
      }

      const shell = process.env.SHELL || "/bin/bash";

      try {
        terminal = pty.spawn(shell, [], {
          name: "xterm-256color",
          cols: options.cols,
          rows: options.rows,
          cwd: app.getPath("home"),
          env: {
            ...process.env,
            TERM: "xterm-256color",
            COLORTERM: "truecolor",
          } as Record<string, string>,
        });

        terminal.onData((data) =>
          event.sender.send(IPC_CHANNELS.terminalData, data),
        );
        terminal.onExit(({ exitCode }) => {
          terminal = undefined;
          event.sender.send(IPC_CHANNELS.terminalExit, exitCode);
          app.quit();
        });

        return true;
      } catch {
        terminal = undefined;
        return false;
      }
    },
  );

  ipcMain.on(IPC_CHANNELS.terminalInput, (_event, data: string) => {
    terminal?.write(data);
  });

  ipcMain.on(
    IPC_CHANNELS.terminalResize,
    (_event, cols: number, rows: number) => {
      if (terminal !== undefined && cols > 0 && rows > 0) {
        terminal.resize(cols, rows);
      }
    },
  );
};

export const stopTerminal = (): void => {
  if (terminal !== undefined) {
    terminal.kill();
    terminal = undefined;
  }
};

export const getMainWindow = (): BrowserWindow | undefined =>
  BrowserWindow.getAllWindows()[0];
