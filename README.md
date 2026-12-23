![Vela Desk — Your desktop, by voice or text](docs/social.png)

# Vela Desk

## Download

**Vela Desk 0.9.11 · testing preview** · Maintained by Vishwanath Tanmai

| Platform            | Direct download                                                                                                                                       | Installation                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Windows x64         | [**Download Windows Setup.exe**](https://github.com/VishwanathTanmai/vela-desk/releases/download/v0.9.11-preview.1/VelaDesk-0.9.11-win-x64-Setup.exe) | Open the installer for your account.                          |
| Linux x64           | [**Download Linux AppImage**](https://github.com/VishwanathTanmai/vela-desk/releases/download/v0.9.11-preview.1/VelaDesk-0.9.11-linux-x64.AppImage)   | Mark the file executable in Properties, then open it.         |
| Linux x64 · archive | [**Download Linux tar.gz**](https://github.com/VishwanathTanmai/vela-desk/releases/download/v0.9.11-preview.1/VelaDesk-0.9.11-linux-x64.tar.gz)       | Extract the archive and run the bundled `opensky` executable. |

**Security notice.** Windows has no Authenticode publisher signature. Your system may warn or block installation. Keep protections enabled. Screen, microphone and accessibility prompts are expected when using those features.

[SHA-256 checksums](https://github.com/VishwanathTanmai/vela-desk/releases/download/v0.9.11-preview.1/SHA256SUMS.txt) · [Signed verification bundle](https://github.com/VishwanathTanmai/vela-desk/releases/download/v0.9.11-preview.1/VelaDesk.sigstore.json) · [Build history](https://github.com/VishwanathTanmai/vela-desk/actions/workflows/desktop.yml)

The repository signs an integrity statement covering the downloads. It identifies the GitHub workflow that checked the files. It does not establish operating-system publisher trust. To verify a download with the GitHub CLI, replace `FILE` with its path.

```sh
gh attestation verify FILE --repo VishwanathTanmai/vela-desk --predicate-type https://github.com/VishwanathTanmai/vela-desk/preview-integrity/v1
```

Open your Downloads folder, find a button by number, or talk through a task while looking at the same screen as your AI. Vela Desk puts a command bar over the app you’re using. You can start with typed commands and connect a model later.

## Browser reader

[Download Vela Desk Reader for Chrome or Edge](https://raw.githubusercontent.com/VishwanathTanmai/vela-desk/main/browser/VelaDesk-Reader.zip) · [Review the source](browser/)

This optional browser edition reads selected text or the main article in a separate tab. Search text, adjust its size or use an installed local speech voice. It does not control the desktop or run the desktop AI assistant.

Extract the ZIP. On devices that allow unpacked extensions, open `chrome://extensions` or `edge://extensions`, enable Developer mode and choose **Load unpacked**. Select the folder containing `manifest.json`. Use the toolbar icon on a normal webpage. Managed devices may require administrator approval.

## Quick start

1. Open Vela Desk. Press **Control + Space** or choose **Ask Vela Desk** from the menu bar or system tray.
2. Type `open downloads`. The folder should open without an API key.
3. With a window in focus, try `show numbers` on Windows or Linux with X11. Find the label beside a control, type a command such as `click 2`, then check the preview before approving.
4. Choose **Stop** to interrupt a task. Where global shortcuts are available, **Esc** also stops the current task.

Microphone access is for voice input. Linux support depends on your desktop session. See the [Linux setup guide](docs/linux.md) for X11 and Wayland differences.

## Choose how to work

| If you want to…                        | Start here                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Repeat a routine without an AI account | [Save a sequence of local commands](docs/commands.md#save-and-replay-a-workflow).                                                    |
| Use a model on your own machine        | [Configure Ollama and local transcription](docs/local.md).                                                                           |
| Talk through what’s on screen          | Open **Settings → Your AI**, choose a supported provider and enable live conversation. Review [provider costs](docs/costs.md) first. |
| Fill a form one field at a time        | Try the [private browser](docs/browser.md) with a sample page before using personal data.                                            |

**Before sharing your screen**, close sensitive windows. Live cloud sessions can send audio and screen content to your provider until stopped. Check the target and the proposed action before approving a click, message or file change.

[Security and data handling](SECURITY.md) · [Draft terms, privacy and cookie policies](app/legal.html) · [Command-line usage](docs/cli.md)

## Development

Use Node.js 24, npm and Git. Run these commands in a terminal on the desktop you’re testing.

```sh
git clone https://github.com/VishwanathTanmai/vela-desk.git
cd vela-desk
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

The first launch downloads Electron. Run `npm run check` for formatting and automated tests. Run `npm run smoke` in a graphical desktop session to exercise the app window.

### Build installers

Build on the target operating system. Windows builds need CMake and Visual Studio C++ Build Tools to compile native helpers. Allow network access for the pinned sources and model files.

| Host        | Command              |
| ----------- | -------------------- |
| Windows x64 | `npm run dist:win`   |
| Linux x64   | `npm run dist:linux` |

Look in `dist/` for the finished packages. Maintainers can also select **Run workflow** in [Vela Desk installers](.github/workflows/desktop.yml) on GitHub Actions.

## Credits and license

Vela Desk is an independent fork of [Opensky](https://github.com/saadkamal/opensky) by Saad Kamal and contributors. The original copyright notice and permissions are in the [MIT license](LICENSE).
