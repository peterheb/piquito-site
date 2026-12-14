---
title: Building from source
description: The Piquito app and piquito-cli build from github.com/peterheb/piquito.
order: 6
---

The Piquito app and `piquito-cli` build from [github.com/peterheb/piquito](https://github.com/peterheb/piquito). The repository includes a vendored copy of `libpiquito` in `vendor/piquito`, so one clone builds everything.

```sh
git clone https://github.com/peterheb/piquito && cd piquito
cargo install tauri-cli --version "^2" --locked
cargo tauri dev               # run it
```

## Requirements

| System  | Needs                                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| All     | Rust and the Tauri CLI (above)                                                                                                           |
| macOS   | Xcode command line tools                                                                                                                 |
| Windows | [llvm-mingw](https://github.com/mstorsjo/llvm-mingw)'s `clang` (`bin` on PATH) and rustup's `stable-x86_64-pc-windows-gnullvm` toolchain |
| Linux   | `gcc` or `clang`                                                                                                                         |

## macOS

```sh
cargo tauri build             # builds the .dmg
```

`piquito-cli` is built and bundled inside the app automatically.

## Windows

`scripts/build-windows.ps1` builds both x64 and Arm64 installers from a fresh clone. Arm64 is cross-compiled on x64 Windows using `aarch64-pc-windows-gnullvm` (x64 uses `x86_64-pc-windows-gnullvm`).

```powershell
scripts\build-windows.ps1 -Arch x64
scripts\build-windows.ps1 -Arch arm64
```

Everything is linked statically, so the binary depends only on standard Windows DLLs and its architecture's `WebView2Loader.dll`. Because `tauri-bundler` only bundles that DLL for `-gnu` targets, the build script copies it in manually (without it, the installed app won't start).

## Linux

```sh
cargo tauri build --bundles deb   # builds the .deb
```

The `.deb` package depends on `ffmpeg` and recommends `xdg-utils` (for opening links and folders).

## Before committing

```sh
scripts/fmt.sh --check
```

This runs `prettier`, `cargo fmt`, `swift-format`, `ruff`, and `ktfmt` across the repo. Run `scripts/fmt.sh` without flags to format everything automatically.

## Updating libpiquito

`scripts/vendor-piquito.sh` copies `libpiquito`'s sources into `vendor/piquito` and records the commit in `vendor/piquito/VENDORED`. To build the library standalone, see [libpiquito](/developers/library).
