# Netizen Terminal

Netizen Terminal is a minimal terminal emulator for Linux built with TypeScript,
Electron, xterm.js, and a native pseudo-terminal.

<img width="502" alt="Screenshot From 2026-12-07 12-53-28" src="https://github.com/user-attachments/assets/dedee142-592f-4133-bafe-827e9ec8eabe" />


## Features

- Open a single shell session in a focused terminal window.
- Use true-color terminal output with ANSI and VT escape sequence support.
- Resize the terminal automatically with the application window.
- Use a compact material-dark interface on GNOME/Wayland Linux desktops.

## Requirements

- **Arch Linux:** `base-devel`, `git`, `nodejs`, `npm`, `fuse2`.
- **Ubuntu:** `build-essential`, `git`, `nodejs`, `npm`, `libfuse2`.
- **Fedora:** `gcc-c++`, `make`, `git`, `nodejs`, `npm`, `fuse`, `fuse-libs`.

## Building

```sh
npm install && npm run build
```

## Running

```sh
./build/Netizen-Terminal-0.1.0.AppImage
```
