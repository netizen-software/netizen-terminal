import "@xterm/xterm/css/xterm.css";
import "./styles/theme-dark.css";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import { WebglAddon } from "@xterm/addon-webgl";
import type { NetizenTerminalApi } from "../shared/ipc-contract";

declare global {
  interface Window {
    netizenTerminal: NetizenTerminalApi;
  }
}

const container = document.querySelector<HTMLElement>("#terminal");

if (container === null) {
  throw new Error("Terminal container not found");
}

const terminal = new Terminal({
  cursorBlink: true,
  cursorStyle: "bar",
  fontFamily: '"DejaVu Sans Mono", "Liberation Mono", monospace',
  fontSize: 14,
  lineHeight: 1.25,
  scrollback: 10000,
  allowProposedApi: true,
  theme: {
    background: "#1e1f22",
    foreground: "#e4e6eb",
    cursor: "#7aa2f7",
    cursorAccent: "#1e1f22",
    selectionBackground: "#46506c",
    black: "#18191c",
    red: "#f7768e",
    green: "#9ece6a",
    yellow: "#e0af68",
    blue: "#7aa2f7",
    magenta: "#bb9af7",
    cyan: "#7dcfff",
    white: "#a9b1d6",
    brightBlack: "#414868",
    brightRed: "#f7768e",
    brightGreen: "#9ece6a",
    brightYellow: "#e0af68",
    brightBlue: "#7aa2f7",
    brightMagenta: "#bb9af7",
    brightCyan: "#7dcfff",
    brightWhite: "#c0caf5",
  },
});

const fitAddon = new FitAddon();
terminal.loadAddon(fitAddon);

try {
  terminal.loadAddon(new WebglAddon());
} catch {
  // Canvas rendering remains available when WebGL is unavailable.
}

terminal.open(container);

const fitTerminal = (): void => {
  fitAddon.fit();
  window.netizenTerminal.resizeTerminal(terminal.cols, terminal.rows);
};

terminal.onData((data) => window.netizenTerminal.writeTerminal(data));
window.netizenTerminal.onTerminalData((data) => terminal.write(data));

window.addEventListener("resize", fitTerminal);

const start = async (): Promise<void> => {
  fitAddon.fit();
  const started = await window.netizenTerminal.startTerminal({
    cols: terminal.cols,
    rows: terminal.rows,
  });

  if (!started) {
    terminal.writeln("\x1b[31mUnable to start a shell session.\x1b[0m");
  }

  terminal.focus();
};

void start();
