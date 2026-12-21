# GitBeam

[Protect a file](https://rushikeshkatari.github.io/gitbeam/protect.html) · [Try the FileManager download](https://github.com/RushikeshKatari/FileManager#download-filemanager-for-android)

## Interview demo

[Print the two A4 sheets](https://rushikeshkatari.github.io/gitbeam/demo/Interview-QR.pdf) · [All demo links](https://rushikeshkatari.github.io/gitbeam/demo/)

1. Open [Quick transfer](https://rushikeshkatari.github.io/gitbeam/demo/#quick) and choose **Load parts**. Decoder reads the manifest, checks the GIFs, rebuilds hello.txt and compares its SHA-256 digest with the manifest. Choose **Save file**. Use a trusted independent digest to verify an unfamiliar source.
2. Try the [encrypted example](https://rushikeshkatari.github.io/gitbeam/demo/#protected) with the public demo phrase `GitBeam-Demo1`. A wrong phrase leaves the message locked. Retry without fetching the GIF again. The [test repository](https://github.com/RushikeshKatari/test) has an eight-part video.
3. Display the [original Snake animation](https://github.com/RushikeshKatari/snakegame#offline-transfer) on a laptop. On a phone use its [dedicated scanner](https://rushikeshkatari.github.io/snakegame/). Aim at all four changing codes. Repeated frames let the scanner collect missing data.
4. Try the [FileManager browser demo](https://rushikeshkatari.github.io/gitbeam/filemanager/). Select DEMO-ATTENDER or scan the matching role on sheet two. Windows and macOS use the same Node.js ZIP. Android uses the APK. Both downloads are unencrypted.

## Optional password protection

Encrypt a file in Protect, then select the downloaded `.gblock` file in Encoder. Follow the Decoder link and select **Load parts**. Once verified, GitBeam checks the recovered bytes for its GBLOCK01 envelope. Protected transfers prompt for the passphrase locally. Select **Unlock file** and then **Save file**. A wrong phrase can be retried without loading the GIFs again. You can also save the encrypted file and open it in Protect later. Ordinary transfers go directly to **Save file**. The Player displays frames and never needs your passphrase. Share the passphrase separately. Filenames remain visible. Keep the protected filename within 66 UTF-8 bytes. The tool uses AES-256-GCM and PBKDF2-SHA-256 with a random salt and nonce. Ordinary QR transfers are unencrypted.

Run `node protect.test.mjs` for the encryption checks. With Node 24+ and `npm install`, use `node verify.mjs DIRECTORY TRUSTED_SHA256 OUTPUT_PATH` to verify single-QR GIF parts and recover a file without overwriting an existing one. Use a digest from a trusted source.

Save one QR per GIF frame. Player can show 1, 4, 9, 16 or 25 codes at once from the same file. The encoder turns your file into a looping GIF. The decoder recovers it with a camera or from the GIF itself.

## [↑ Open Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/)  ·  [▶ Open Player](https://rushikeshkatari.github.io/gitbeam/player/)  ·  [↓ Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)

## How to use this repository

You can use the hosted tools without installing anything. [Try the two-part sample](https://rushikeshkatari.github.io/gitbeam/player/#url=https%3A%2F%2Fgithub.com%2FRushikeshKatari%2Fgitbeam%2Fblob%2Fmain%2Fdocs%2Fsample%2Ftransfer.json) on a computer, select **Load and play**, then open [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) on a phone and scan the grid.

| What you want to do | Where to start |
| --- | --- |
| Turn a file into QR codes | [Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/) exports one GIF up to 1 MiB or streams files up to 128 MiB live. |
| Publish a release in your README | Use the [CLI](#generate-readme-assets) for repeatable builds and multipart GIFs up to 128 MiB of input. |
| Play an existing transfer | Paste the public GitBeam file link into [Player](https://rushikeshkatari.github.io/gitbeam/player/). |
| Recover a file | [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) scans a screen or opens one or more GIFs. |
| Integrate GitBeam into your app | Install the [browser library](#browser-library) from GitHub. |

[Encoder prompt](#encoder-prompt) · [How to use Player](#how-to-use-player) · [How to use Decoder](#how-to-use-decoder)

## Where files go

Keep **encoded assets only** in the project’s `gitbeam/` folder. Decoder saves the recovered file directly with its original filename.

- **Browser Encoder** — Choose a **Display grid** from 1 × 1 to 5 × 5. The saved GIF always contains one code per frame. Choose **Save gitbeam.zip** and extract it to get `gitbeam/<filename>.gitbeam.gif`. Choose **GIF only** for a single download. Link to the extracted GIF in your README. Extract the GIF before opening it in Player or Decoder.
- **Command line** — Omit the output directory to create `gitbeam/`. For multiple releases, pass a fresh path such as `gitbeam/v1`. Existing directories are protected from overwrites.
- **Live mode** — Frames appear on screen without creating files.

```text
gitbeam/
├── index.html
├── transfer.json
├── part-001.gif
└── part-002.gif    (if needed)
```

## Add GitBeam to every project README

1. Publish the encoded assets together. For multiple GIFs, use the public GitHub URL of `transfer.json` as `fileURL`. For one GIF, use its public GIF URL.
2. For multipart transfers, put **Recover without a camera** next to **GitBeam file (transfer.json)**. Link the latter directly to the manifest. Build the Decoder shortcut by appending `encodeURIComponent(fileURL)` to `https://rushikeshkatari.github.io/gitbeam/decoder/#url=`. For one GIF, link directly to the GIF and use the [plain Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) with **Open GIFs**.
3. For either format, append `encodeURIComponent(fileURL)` to `https://rushikeshkatari.github.io/gitbeam/player/#url=` for **Start transfer**. Alternatively, load the transfer in [Player](https://rushikeshkatari.github.io/gitbeam/player/) and select **Copy README link**. For multipart transfers, paste the copied Markdown in place of the example’s Decoder, manifest and Player shortcuts. For a single GIF, the button copies only the Player shortcut.
4. Replace the sample filename, release name, size, SHA-256 and release links below. Keep the GitBeam credit and test the links while signed out.

### Copyable README example

```md
<!-- gitbeam:start -->
## Download with GitBeam

**hello.txt** · sample · 19,040 bytes

SHA-256 `ff6090e968a4f6334c8e56d40f17c3f2cf4872ed3d324e6c5da66e0db6b6bd5f`

**[Recover hello.txt without a camera](https://rushikeshkatari.github.io/gitbeam/decoder/#url=https%3A%2F%2Fgithub.com%2FRushikeshKatari%2Fgitbeam%2Fblob%2Fmain%2Fdocs%2Fsample%2Ftransfer.json)** ·
[GitBeam file (transfer.json)](https://github.com/RushikeshKatari/gitbeam/blob/main/docs/sample/transfer.json)

Select **Load parts** in Decoder. Keep the tab open while Decoder downloads
and processes the GIFs automatically. When you see **SHA-256 matched**,
select **Save file**.

### Optional camera transfer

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

## Encoder prompt

Copy this prompt into your coding assistant with your release project open. If you already have an encoded file, skip to [Player](#how-to-use-player) or [Decoder](#how-to-use-decoder).

```text
Prepare this project's public release for GitBeam. Identify the intended
release artifact using the documented build. Ask if the file or permission
to distribute it is unclear. Never encode secrets, signing keys or private
builds. Anyone with the GIFs can recover their contents.

Check that the file is 1 byte to 128 MiB and its filename is at most 66
UTF-8 bytes. With Node.js 22+, Git and npm, substitute real paths and run
the command once. Store all encoded assets under gitbeam/<version>/ in
the project root. Replace <version> with a new release name. Keep the
original file outside gitbeam/. Decoder must save the original directly.

npx --yes --package=github:RushikeshKatari/gitbeam#v0.6.1 gitbeam "<release-file>" "gitbeam/<version>"

Verify the original size and SHA-256 against transfer.json and verify
each GIF checksum. Keep the numbered GIFs and manifest together. Check
the generated size before publishing. Large transfers can exceed hosting limits.

In this project's README.md, add or update only the GitBeam section.
Include the release name, filename, size, SHA-256 and GitBeam credit.

If transfer.json lists more than one GIF, automatically include both
links below in the README for every multipart release. Set fileURL to
the public transfer.json URL for this release. Generate the links
yourself without asking the user to copy them from Player.
1. Put a prefilled "Recover without a camera" Decoder link first.
2. Beside it, link "GitBeam file (transfer.json)" directly to fileURL.
Build the Decoder link by appending encodeURIComponent(fileURL) to
https://rushikeshkatari.github.io/gitbeam/decoder/#url=
Tell readers to select Load parts, keep the tab open as Decoder advances
automatically, then select Save file after SHA-256 matched.

For one GIF, set fileURL to the public GIF URL. Include a visible
"GitBeam file" link directly to it. Tell readers to download the GIF
and choose Open GIFs in the plain Decoder.

For both formats, include optional camera transfer links. Build the
Player link by appending encodeURIComponent(fileURL) to
https://rushikeshkatari.github.io/gitbeam/player/#url=
Use https://rushikeshkatari.github.io/gitbeam/decoder/ for camera scanning.
Follow the example at https://github.com/RushikeshKatari/gitbeam#copyable-readme-example
Use the actual repository, ref and paths. Preserve unrelated work.
Show the diff and publish only if authorized. Report any unverified links.
```

<a id="qr-player"></a>

## How to use Player

1. On the sending screen, open the project's **Start transfer** link. Alternatively, copy its **GitBeam file** URL into [Player](https://rushikeshkatari.github.io/gitbeam/player/).
2. Choose **Load and play**. For a single GIF you can also choose **Open local GIF**. For multiple GIFs, load the public `transfer.json` link so Player can verify the parts and switch between them automatically.
3. To share a public transfer, select **Copy README link**. For multiple GIFs, Player automatically includes the prefilled Decoder, the direct `transfer.json` link and the Player shortcut in one line of Markdown. **Copy player link** always copies just the Player URL.
4. Choose **Playback grid** from 1 × 1 through 5 × 5. Smaller grids give the camera larger codes. Switch anytime without regenerating the GIF. Older 2 × 2 and 5 × 5 GitBeam GIFs can also switch grids. Use the selector beside the expand button even in full screen. Select **Expand preview** and adjust the size until the whole grid fits on screen. Keep the tab in front. Wait for **Offline ready** on both devices before disconnecting.
5. Use the timeline to replay missed frames. Slow playback to **0.5×** if the phone struggles to scan. Use **Clear transfer** when finished to remove the active transfer's cached GIFs.

Player accepts public GitHub file links, raw GitHub URLs and GitHub Pages links. Private files, access tokens and release asset links are unsupported. Use [Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/) first for an ordinary APK, ZIP or other file.

## How to use Decoder

1. Open [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) on the receiving phone. Tap **Start camera** and allow camera access.
2. Align the entire grid with the green guide. Leave **Camera grid** on **Auto** or match the grid in Player. Keep the same session open while Player changes parts.
3. If progress stalls, slow down playback or try a smaller grid. To take a break, pause the camera and resume in the same browser.
4. Wait for **SHA-256 matched**, then select **Save file** to download the original directly. Check the source before opening the recovered file. Select **Start over** to clear the saved scan after saving.

**Using one device?** Open [Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) and choose either method.

- **Open GIFs** accepts a single GIF or multiple numbered parts together. You can also drop files or add more parts later. Include the local `transfer.json` to check individual GIF hashes and see which part is missing. A local manifest alone cannot grant access to neighboring files.
- **Load parts** takes a public GitHub or GitHub Pages `transfer.json` link. Decoder downloads and checks one GIF at a time, then advances automatically. If a download fails, select **Load parts** again to retry.

Keep this tab open. File import progress lasts until you reload or choose **Start over**. Once the original SHA-256 matches, select **Save file**. Only open files from trusted sources.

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
npx --yes --package=github:RushikeshKatari/gitbeam#v0.6.1 gitbeam "build/app.apk" "gitbeam/v1"
```

The generator writes one QR per frame at 5 fps, up to 2,400 frames per GIF. You get numbered GIFs, a `transfer.json` with SHA-256 checksums, and a standalone `index.html` player. The file limit is 128 MiB. The optional third argument sets the maximum frames per GIF from 1 through 2,400. Direct GIF embeds and the standalone HTML show one code at a time. Link to GitBeam Player for adjustable grids.

- **One GIF** — Link to the GIF, the prefilled Player and the plain Decoder. You can also embed `![Scan this GitBeam grid](gitbeam/v1/part-001.gif)` directly in your root README.
- **Multiple GIFs** — Commit the GIFs and `transfer.json` together. Use the [multipart README example](#copyable-readme-example) to include both the prefilled Decoder and the direct manifest link alongside the optional camera instructions. You do not need GitHub Pages in your own repository.
- **Self-hosted alternative** — Host the generated `index.html` beside its parts on an HTTPS static site. A GitHub file preview cannot run it.

The self-hosted player saves verified GIFs in the sender browser cache and checks all parts before showing **Offline ready**. Keep it open and scan with the [decoder](https://rushikeshkatari.github.io/gitbeam/decoder/). The player loops through parts automatically. Hold a part to repeat it. Large releases can produce much larger GIFs in total, so check repository size and available browser storage before publishing. Use **Clear cached GIFs** to remove the stored copies.

### Browser library

Install the browser package directly from this repository with Git and npm.

```sh
npm install github:RushikeshKatari/gitbeam#v0.6.1
```

Use a browser bundler such as Vite. This example runs on HTTPS or localhost.

```js
import { encode, decode } from '@rushikeshkatari/gitbeam'

const file = new File(['Hello from GitBeam'], 'hello.txt')
const gif = await encode(file, { grid: 1, fps: 5 })
const recovered = await decode(gif)
console.log(recovered.name, await recovered.text())
```

For a plain HTML page, download [gitbeam.js](docs/gitbeam.js) alongside your application, then import from `./gitbeam.js` in a module script. Include the [license](LICENSE) and [third-party notices](THIRD_PARTY.txt) with your app.

| Browser API | Result |
| --- | --- |
| `encode(file, { grid, fps, onProgress })` | Promise of a GIF Blob. Use grid 1 (default) for flexible playback or 2 and 5 for legacy storage layouts. Speed is 1–10 fps, default 5. |
| `frames(file, { grid: 5 })` | Async iterable for one live loop. Each frame has pixels (0 white, 1 black), width, frame number and count. |
| `decode(gif, { onProgress })` | Promise of the recovered File. Both progress callbacks receive a fraction from 0 to 1. |
| `new Receiver()` | One receiver per camera transfer. Call `receiver.scan(video)` on video frames while the camera is playing. |
| `receiver.complete` | Once true, call `await receiver.finish()` to check SHA-256 and get the File. |

### Limits and privacy

- Live display supports 1 byte through 128 MiB. Single GIF export in the browser supports 1 byte through 1 MiB. The CLI splits larger transfers into multiple GIFs. Use either mode with filenames up to 66 UTF-8 bytes. Start small. Large GIFs take longer to generate and scan.
- Each saved QR is 190 × 190 pixels. The grid is 950 × 950 pixels at 5 × 5 and 380 × 380 at 2 × 2. The screen slider scales the preview only. Actual throughput varies with encoding speed, camera resolution and focus. Live mode hashes in 1 MiB slices and generates frames on demand.
- The tools process files locally. The GIF contains the file and filename in recoverable form. Anyone who sees it can copy it. For private files, use the optional protection step before encoding.
- The SHA-256 check detects corruption. The sender supplies the digest, so only open files from sources you trust.
- Offline access depends on browser storage. Clearing site data requires another online visit.
- The [original Snake demo](https://github.com/RushikeshKatari/snakegame#offline-transfer) uses a different format. Use its [dedicated scanner](https://rushikeshkatari.github.io/snakegame/) for that GIF.

### License

Personal and commercial app integration is permitted with credit. Standalone resale and rebranding are prohibited. See the [GitBeam Developer License](LICENSE) for the complete conditions. This repository contains the packaged browser library and web tools.
