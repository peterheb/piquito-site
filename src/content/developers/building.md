---
title: Building from source
description: Build the Piquito app and piquito-cli from source on macOS, Windows and Linux.
order: 5
---

The app's source is [github.com/peterheb/pktito](https://github.com/peterheb/pktito). It carries a copy of libpktito in `vendor/pktito`, so one clone builds everything.

## What you need

- Rust, and the Tauri CLI:

  ```sh
  cargo install tauri-cli --version "^2" --locked
  ```

- A C compiler:
  - **macOS**: Xcode's command line tools.
  - **Windows**: [llvm-mingw](https://github.com/mstorsjo/llvm-mingw)'s clang, with rustup's `stable-x86_64-pc-windows-gnullvm` toolchain.
  - **Linux**: gcc or clang.

## macOS

```sh
cargo tauri dev             # run it
cargo tauri build           # the disk image
```

`piquito-cli` is built with the app and bundled beside it.

## Windows

Windows builds on Windows, x64 and Arm64 both with llvm-mingw's clang: rustup's `stable-x86_64-pc-windows-gnullvm` toolchain, with the `x86_64-pc-windows-gnullvm` target for x64 and `aarch64-pc-windows-gnullvm` for Arm64, cross-compiled on x64 Windows, and llvm-mingw's `bin` folder on the PATH. Everything is linked statically, so each program needs only Windows' own DLLs and its architecture's `WebView2Loader.dll`.

`scripts/build-windows.ps1` makes the setup programs from a fresh clone. tauri-bundler adds `WebView2Loader.dll` only for targets ending in `-gnu`, so the script copies it in first; without it, the installed app doesn't start.

```powershell
scripts\build-windows.ps1 -Arch x64
scripts\build-windows.ps1 -Arch arm64
```

## Linux

```sh
cargo tauri build --bundles deb   # the .deb
```

The .deb depends on ffmpeg and recommends xdg-utils, for opening links and folders.

## Formatting

`scripts/fmt.sh` runs prettier, cargo fmt, swift-format, ruff and ktfmt over the whole project, each at its defaults. Before a commit:

```sh
scripts/fmt.sh --check
```

`scripts/fmt.sh` alone formats what `--check` finds due.

## libpktito

`scripts/vendor-pktito.sh` copies the library's sources into `vendor/pktito`, and `vendor/pktito/VENDORED` names the commit. To build the library on its own, see [libpktito](/developers/library).
