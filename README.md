# GitBeam

Send a file between screens using a 5 × 5 grid of 25 QR codes or a compact 2 × 2 grid. The encoder turns your file into a looping GIF. The decoder recovers it with a camera or from the GIF itself.

## [↑ Open Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/)  ·  [▶ Open Player](https://rushikeshkatari.github.io/gitbeam/player/)  ·  [↓ Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)

## How to use this repository

You can use the hosted tools without installing anything. [Try the two-part sample](https://rushikeshkatari.github.io/gitbeam/player/#url=https%3A%2F%2Fgithub.com%2FRushikeshKatari%2Fgitbeam%2Fblob%2Fmain%2Fdocs%2Fsample%2Ftransfer.json) on a computer, select **Load and play**, then open [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) on a phone and scan the grid.

| What you want to do | Where to start |
| --- | --- |
| Turn a file into QR codes | [Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/) exports one GIF up to 1 MiB or streams files up to 128 MiB live. |
| Publish a release in your README | Use the [CLI](#generate-readme-assets) for repeatable builds and multipart GIFs up to 128 MiB of input. |
| Play an existing transfer | Paste the public GitBeam file link into [Player](https://rushikeshkatari.github.io/gitbeam/player/). |
| Recover a file | [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) scans a screen or opens a complete single GIF. |
| Integrate GitBeam into your app | Install the [browser library](#browser-library) from GitHub. |

## Add GitBeam to every project README

**Please keep a direct link to the encoded file in the README of every project that uses GitBeam.** Readers can copy that link into Player if the playback shortcut fails. Update both links together whenever you publish a new release.

1. Commit the transfer assets to a public repository. For a single GIF, copy its GitHub file URL. For a multipart release, copy the URL of `transfer.json` and keep all numbered GIFs beside it. Use the encoded file link even if you also provide the original APK or ZIP.
2. Paste the URL into [Player](https://rushikeshkatari.github.io/gitbeam/player/), choose **Load and play**, then **Copy README link**. This gives you the **Start transfer** shortcut. Keep the original file URL separately.
3. Copy the example below into your project's `README.md`. Replace the sample filename, size, checksum and first two links with your own. Keep the Decoder and credit links. Test the file URL and shortcut while signed out.

### Copyable README example

```md
<!-- gitbeam:start -->
## Download with GitBeam

**hello.txt** · 19,040 bytes

SHA-256 `ff6090e968a4f6334c8e56d40f17c3f2cf4872ed3d324e6c5da66e0db6b6bd5f`

[GitBeam file](https://github.com/RushikeshKatari/gitbeam/blob/main/docs/sample/transfer.json) ·
[▶ Start transfer](https://rushikeshkatari.github.io/gitbeam/player/#url=https%3A%2F%2Fgithub.com%2FRushikeshKatari%2Fgitbeam%2Fblob%2Fmain%2Fdocs%2Fsample%2Ftransfer.json) ·
[Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)

Open Start transfer on a computer and select Load and play.
If needed, paste the GitBeam file link into [Player](https://rushikeshkatari.github.io/gitbeam/player/).
On your phone, open Decoder, allow camera access and scan the full grid.
Wait for both devices to be ready before disconnecting. Save the verified file.

[Powered by GitBeam by Rushikesh Katari](https://github.com/RushikeshKatari/gitbeam)
<!-- gitbeam:end -->
```

<a id="developer-prompt"></a>

## Developer prompts

Open the project you want to distribute in your coding assistant. Copy the prompt for your task. For a new release, start with [Encoder](#encoder-prompt), then use [Player](#player-prompt) to check the links and [Decoder](#decoder-prompt) to test recovery.

### Encoder prompt

```text
Prepare this project's public release for GitBeam. Identify the intended
release artifact using the documented build. Ask if the file or permission
to distribute it is unclear. Never encode secrets, signing keys or private
builds. Anyone with the GIFs can recover their contents.

Check that the file is 1 byte to 128 MiB and its filename is at most 66
UTF-8 bytes. With Node.js 22+, Git and npm, substitute real paths and run
the following command once for the whole file in a new versioned folder.

npx --yes --package=github:RushikeshKatari/gitbeam#v0.4.0 gitbeam "<release-file>" "<new-output-directory>"

Verify the original size and SHA-256 against transfer.json and verify
each GIF checksum. Keep the numbered GIFs and manifest together. Check
the generated size before publishing. Large transfers can exceed hosting limits.

In this project's README.md, add or update only the GitBeam section.
Keep a visible GitBeam file link to the public GIF for a single file or
transfer.json for multiple parts. Also include a prefilled Player link,
the Decoder link, release name, size, SHA-256 and GitBeam credit.
Build the Player link by appending encodeURIComponent(fileURL) to
https://rushikeshkatari.github.io/gitbeam/player/#url=
Use https://rushikeshkatari.github.io/gitbeam/decoder/ for receiving.
Follow the example at https://github.com/RushikeshKatari/gitbeam#copyable-readme-example
Use the actual repository, ref and paths. Preserve unrelated work.
Show the diff and publish only if authorized. Report any unverified links.
```

### Player prompt

```text
Set up GitBeam Player for this project's release. Find the published
GitBeam GIF or, for a multipart transfer, transfer.json beside its GIFs.
Use a public GitHub file URL, preferably pinned to the release commit.
Never use a private URL, credentials, the original binary or a guessed URL.

Keep a visible [GitBeam file](FILE_URL) link in this project's README.md.
Add [▶ Start transfer](https://rushikeshkatari.github.io/gitbeam/player/#url=ENCODED_URL)
beside it. Replace FILE_URL with the actual link and ENCODED_URL with
encodeURIComponent(FILE_URL). Encode the URL once. Include
[Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) and
[Powered by GitBeam by Rushikesh Katari](https://github.com/RushikeshKatari/gitbeam).

Preserve the rest of the README. Check the direct link while signed out.
Open the shortcut, choose Load and play and verify the expected grid appears.
For multipart transfers, confirm that the player switches parts offline
after loading. If assets are unpublished, report what still needs publishing.
Only commit or push if authorized.
```

### Decoder prompt

```text
Check that someone can receive this project's GitBeam release. Read the
README and confirm it keeps the public GitBeam file link (complete GIF
or transfer.json), matching Player shortcut and this Decoder link:
https://rushikeshkatari.github.io/gitbeam/decoder/

Add any missing receiving instructions without removing those links.
Tell readers to open Player on the sender, choose Load and play, open
Decoder on the phone and wait for offline readiness before disconnecting.
Allow camera access, scan the entire grid in one session, then save the
verified file. A complete single GIF can also be opened directly in Decoder.
For multiple GIFs, use Player and keep the same camera session.

Test recovery where possible. Compare the recovered file's byte count
and SHA-256 with the original release. Report which tests used a physical
camera, simulated frames or a GIF import, and what remains untested.
Preserve unrelated README content. Only publish changes if authorized.
```

## QR Player

[Open GitBeam Player](https://rushikeshkatari.github.io/gitbeam/player/) and paste a public GitHub file link. Choose **Load and play** or **Try a sample**. Expand the grid and scan it with the [decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) on your phone.

- **Single GIF** — Paste its GitHub file page or raw URL. You can also open a local GitBeam GIF.
- **Multiple GIFs** — Paste the link to `transfer.json`, the GitHub transfer directory, or a numbered part beside its manifest. The player verifies each listed GIF, plays the parts in order and repeats automatically. Prefer the manifest link so missing parts are reported.
- **Share** — Click **Copy README link** for a Markdown button or **Copy player link** for a prefilled player. Recipients choose **Load and play**. A commit-pinned link keeps the transfer tied to a specific release.
- **Offline** — Wait for the transfer to show **Offline ready** before disconnecting. Switch between Encoder, Player and Decoder in the same browser tab to restore your transfer, speed and frame. GIFs, including locally opened ones, are cached on the device when storage is available. Use **Clear transfer** to remove the active transfer and its cached parts.

The player accepts public `github.com` repository links, `raw.githubusercontent.com` and `*.github.io` URLs. Private files, release asset links and authentication tokens are unsupported. The source must already contain GitBeam QR data. For an ordinary app file, use the [encoder](https://rushikeshkatari.github.io/gitbeam/encoder/).

## Send and receive a file

1. Open each tool once while connected and wait for **Offline ready**. Keep both tabs open. You can now disconnect for a live transfer.
2. Choose a file. Use **5 × 5** for a large display or **2 × 2** for smaller screens. Select **Live** to start sending without building a GIF. Files above 1 MiB switch to Live automatically.
3. Select **Expand preview** and use the size slider to fit the screen. Keep the sender tab in front.
4. Start the decoder camera and align the grid with the green guide. The decoder detects both layouts. Keep it steady until the checksum matches, then save your file. If progress stalls, try slower playback or enlarge the grid.

**Try it on one device** — Download the sample GIF from the encoder, switch to Decoder and select **Open a GIF**.

## Large transfers and resume

For a 100 MB file, choose **Live** on the encoder and use the **5 × 5** grid. You do not need to split the file. At 5 fps a full loop takes about 58 minutes for 100,000,000 bytes. Actual transfer time varies. Keep both screens awake, use power if possible, and try a small file first.

- **Sender** — Pause and resume, drag the slider or enter a frame number. After a reload, select the same file and grid in the same browser to resume. The estimate refers to one loop. The sender cannot see the receiver's progress.
- **Receiver** — Pause the camera whenever needed. The decoder saves one scan in IndexedDB and restores it on return. If packets are missing, replay from the first incomplete frame shown on the decoder. Keep the same grid. The time estimate is based on new packets received.
- **Privacy** — File data stays in this browser until you choose **Start over** or clear site data. Save your verified download first. Private browsing, storage limits and browser cleanup can interrupt resume. Use one decoder tab and allow extra free storage on both devices.
- **Compatibility** — Update both pages online before using the new large-file format. Files up to 10 MiB retain the previous wire format. Larger transfers require v0.4.0 or later. The original Snake scanner remains separate.
- **Hosting** — A 100 MB release can produce more than a gigabyte of GIFs. Prefer live transfer when both screens are available. Check storage and hosting limits before uploading a large generated directory.

## Developers

### Generate README assets

Use Node.js 22 or newer with Git and npm. Replace the sample paths with your **public** release file and a new directory. The command writes local files and never pushes to GitHub.

```sh
npx --yes --package=github:RushikeshKatari/gitbeam#v0.4.0 gitbeam "build/app.apk" "docs/gitbeam/v1"
```

The generator writes a 5 × 5 transfer at 5 fps, up to 96 frames per GIF. You get numbered GIFs, a `transfer.json` with SHA-256 checksums, and a standalone `index.html` player. The file limit is 128 MiB. The optional third argument sets the maximum frames per GIF from 1 through 96.

- **One GIF** — Keep the [three README links](#copyable-readme-example). You can also embed `![Scan this GitBeam grid](docs/gitbeam/v1/part-001.gif)` directly in your root README.
- **Multiple GIFs** — Commit the GIFs and `transfer.json` together. Paste the public manifest URL in [GitBeam Player](https://rushikeshkatari.github.io/gitbeam/player/), then use **Copy README link**. You do not need to set up Pages in your own repository.
- **Self-hosted alternative** — Host the generated `index.html` beside its parts on an HTTPS static site. A GitHub file preview cannot run it.

The self-hosted player saves verified GIFs in the sender browser cache and checks all parts before showing **Offline ready**. Keep it open and scan with the [decoder](https://rushikeshkatari.github.io/gitbeam/decoder/). The player loops through parts automatically. Hold a part to repeat it. Large releases can produce much larger GIFs in total, so check repository size and available browser storage before publishing. Use **Clear cached GIFs** to remove the stored copies.

### Browser library

Install the browser package directly from this repository with Git and npm.

```sh
npm install github:RushikeshKatari/gitbeam#v0.4.0
```

Use a browser bundler such as Vite. This example runs on HTTPS or localhost.

```js
import { encode, decode } from '@rushikeshkatari/gitbeam'

const file = new File(['Hello from GitBeam'], 'hello.txt')
const gif = await encode(file, { grid: 5, fps: 5 })
const recovered = await decode(gif)
console.log(recovered.name, await recovered.text())
```

For a plain HTML page, download [gitbeam.js](docs/gitbeam.js) alongside your application, then import from `./gitbeam.js` in a module script. Include the [license](LICENSE) and [third-party notices](THIRD_PARTY.txt) with your app.

| Browser API | Result |
| --- | --- |
| `encode(file, { grid, fps, onProgress })` | Promise of a GIF Blob. Choose grid 2 (library default) or 5 (website default). Speed is 1–10 fps, default 5. |
| `frames(file, { grid: 5 })` | Async iterable for one live loop. Each frame has pixels (0 white, 1 black), width, frame number and count. |
| `decode(gif, { onProgress })` | Promise of the recovered File. Both progress callbacks receive a fraction from 0 to 1. |
| `new Receiver()` | One receiver per camera transfer. Call `receiver.scan(video)` on video frames while the camera is playing. |
| `receiver.complete` | Once true, call `await receiver.finish()` to check SHA-256 and get the File. |

### Limits and privacy

- Live display supports 1 byte through 128 MiB. Single GIF export in the browser supports 1 byte through 1 MiB. The CLI splits larger transfers into multiple GIFs. Use either mode with filenames up to 66 UTF-8 bytes. Start small. Large GIFs take longer to generate and scan.
- The grid is 950 × 950 pixels at 5 × 5 and 380 × 380 at 2 × 2. The screen slider scales the preview only. Actual throughput varies with encoding speed, camera resolution and focus. Live mode hashes in 1 MiB slices and generates frames on demand.
- The tools process files locally. The GIF contains the file and filename in recoverable form. Anyone who sees it can copy it. There is no encryption.
- The SHA-256 check detects corruption. The sender supplies the digest, so only open files from sources you trust.
- Offline access depends on browser storage. Clearing site data requires another online visit.
- The [original Snake demo](https://github.com/RushikeshKatari/snakegame#offline-transfer) uses a different format. Use its [dedicated scanner](https://rushikeshkatari.github.io/snakegame/) for that GIF.

### License

Personal and commercial app integration is permitted with credit. Standalone resale and rebranding are prohibited. See the [GitBeam Developer License](LICENSE) for the complete conditions. This repository contains the packaged browser library and web tools.
