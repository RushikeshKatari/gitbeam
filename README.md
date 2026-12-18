# GitBeam

Send a file between screens using a 5 × 5 grid of 25 QR codes or a compact 2 × 2 grid. The encoder turns your file into a looping GIF. The decoder recovers it with a camera or from the GIF itself.

## [↑ Open Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/)  ·  [▶ Open Player](https://rushikeshkatari.github.io/gitbeam/player/)  ·  [↓ Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)

## Developer prompt

Copy the block below using the copy button in its top-right corner. Paste it into your coding assistant with your app repository open.

```text
Add a GitBeam offline download section to this repository's README.

1. Find the intended public release artifact or use the project's documented release build. If the release or distribution rights are unclear, ask me. Use only a file intended for public distribution. Never include signing keys, credentials, private builds or source folders. GitBeam GIFs reveal the complete file. Stop if it exceeds 128 MiB or the filename exceeds 66 UTF-8 bytes.

2. With Node.js 22+ and npm, run this command, replacing both path placeholders with the actual paths. Choose a fresh versioned output directory inside the repository, preferably under its existing static site root.

npx --yes --package=github:RushikeshKatari/gitbeam#v0.4.0 gitbeam "<release-file>" "<new-output-directory>"

3. Check the output size and repository limits before publishing. A 100 MB app can generate over a gigabyte of GIFs. Compare the original file's SHA-256 and byte count with transfer.json. Verify each listed GIF's hash and keep its filename unchanged. All parts share one transfer. Never encode file slices separately.

4. Add or replace only the block between <!-- gitbeam:start --> and <!-- gitbeam:end --> in README.md. Preserve everything else. Include the release name, size, SHA-256, and [Open GitBeam Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/). Use paths relative to README.md.
- One GIF: embed it directly using ![Scan this GitBeam grid](path/to/part-001.gif).
- Multiple GIFs: keep transfer.json and all numbered parts together. For a public repository, form the manifest URL from the real repository, ref and path, then use [Start Transfer](https://rushikeshkatari.github.io/gitbeam/player/#url=ENCODED_URL) with ENCODED_URL replaced by encodeURIComponent(manifestURL). The reader selects Load and play. No separate hosting is necessary. Never embed credentials or invent a live URL. For a private repository, ask before any publication.
- Explain that users should load the sender and decoder online, wait for offline readiness, then scan the full grid with the same decoder session until verified. For manual parts, open each in order and revisit any missed parts. Include [Powered by GitBeam by Rushikesh Katari](https://github.com/RushikeshKatari/gitbeam).

5. Preview the README, verify the links and test recovery against the original SHA-256 where possible. Report any untested steps. Review the diff. Commit and push only the intended README and transfer assets if I have authorized publishing to this repository. Otherwise show me the changes first. Ask before enabling new hosting or changing visibility.
```

[Open the prompt in GitBeam](https://rushikeshkatari.github.io/gitbeam/encoder/#prompt) · [Use the command line](#developers)

## QR Player

[Open GitBeam Player](https://rushikeshkatari.github.io/gitbeam/player/) and paste a public GitHub file link. Choose **Load and play** or **Try a sample**. Expand the grid and scan it with the [decoder](https://rushikeshkatari.github.io/gitbeam/decoder/) on your phone.

- **Single GIF** — Paste its GitHub file page or raw URL. You can also open a local GitBeam GIF.
- **Multiple GIFs** — Paste the link to `transfer.json`, the GitHub transfer directory, or a numbered part beside its manifest. The player verifies each listed GIF, plays the parts in order and repeats automatically. Prefer the manifest link so missing parts are reported.
- **Share** — Click **Copy README link** for a Markdown button or **Copy player link** for a prefilled player. Recipients choose **Load and play**. A commit-pinned link keeps the transfer tied to a specific release.
- **Offline** — Wait for the transfer to show **Offline ready** before disconnecting. Switch between Encoder, Player and Decoder in the same browser tab to restore your transfer, speed and frame. GIFs, including locally opened ones, are cached on the device when storage is available. Use **Clear transfer** to remove the active transfer and its cached parts.

The player accepts public `github.com` repository links, `raw.githubusercontent.com` and `*.github.io` URLs. Private files, release asset links and authentication tokens are unsupported. The source must already contain GitBeam QR data. For an ordinary app file, use the [encoder](https://rushikeshkatari.github.io/gitbeam/encoder/).

[Try the two-part sample](https://rushikeshkatari.github.io/gitbeam/player/#url=https%3A%2F%2Fgithub.com%2FRushikeshKatari%2Fgitbeam%2Fblob%2Fmain%2Fdocs%2Fsample%2Ftransfer.json)

## Send and receive a file

1. Open each tool once while connected and wait for **Offline ready**. Keep both tabs open. You can now disconnect.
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

- **One GIF** — Embed `![Scan this GitBeam grid](docs/gitbeam/v1/part-001.gif)` directly in your root README.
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

### Add a transfer to your README

Commit the downloaded GIF to your project, then add the following Markdown using its actual path.

```md
[Open GitBeam Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)
![GitBeam transfer](assets/example.gitbeam.gif)
```

### Limits and privacy

- Live display supports 1 byte through 128 MiB. Single GIF export in the browser supports 1 byte through 1 MiB. The CLI splits larger transfers into multiple GIFs. Use either mode with filenames up to 66 UTF-8 bytes. Start small. Large GIFs take longer to generate and scan.
- The grid is 950 × 950 pixels at 5 × 5 and 380 × 380 at 2 × 2. The screen slider scales the preview only. Actual throughput varies with encoding speed, camera resolution and focus. Live mode hashes in 1 MiB slices and generates frames on demand.
- The tools process files locally. The GIF contains the file and filename in recoverable form. Anyone who sees it can copy it. There is no encryption.
- The SHA-256 check detects corruption. The sender supplies the digest, so only open files from sources you trust.
- Offline access depends on browser storage. Clearing site data requires another online visit.
- The [original Snake demo](https://github.com/RushikeshKatari/snakegame#offline-transfer) uses a different format. Use its [dedicated scanner](https://rushikeshkatari.github.io/snakegame/) for that GIF.

### License

Personal and commercial app integration is permitted with credit. Standalone resale and rebranding are prohibited. See the [GitBeam Developer License](LICENSE) for the complete conditions. This repository contains the packaged browser library and web tools.
