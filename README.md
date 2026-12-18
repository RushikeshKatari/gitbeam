# GitBeam

Send a file between screens using four QR codes. The encoder turns your file into a looping GIF. The decoder recovers it with a camera or from the GIF itself.

## [↑ Open Encoder](https://rushikeshkatari.github.io/gitbeam/encoder/)  ·  [↓ Open Decoder](https://rushikeshkatari.github.io/gitbeam/decoder/)

1. Open each tool once while connected and wait for **Offline ready**. Keep both tabs open. You can now disconnect.
2. Choose a small file in the encoder. Expand the grid for scanning, or download the GIF to share it later.
3. Start the decoder camera and center the entire square. Keep it steady until the checksum matches, then save your file. If progress stalls, try slower playback or enlarge the grid.

**Try it on one device** — Download the sample GIF from the encoder, switch to Decoder and select **Open a GIF**.

## Developers

Install the browser package directly from this repository with Git and npm.

```sh
npm install github:RushikeshKatari/gitbeam#v0.1.0
```

Use a browser bundler such as Vite. This example runs on HTTPS or localhost.

```js
import { encode, decode } from '@rushikeshkatari/gitbeam'

const file = new File(['Hello from GitBeam'], 'hello.txt')
const gif = await encode(file, { fps: 5 })
const recovered = await decode(gif)
console.log(recovered.name, await recovered.text())
```

For a plain HTML page, download [gitbeam.js](docs/gitbeam.js) alongside your application, then import from `./gitbeam.js` in a module script. Include the [license](LICENSE) and [third-party notices](THIRD_PARTY.txt) with your app.

| Browser API | Result |
| --- | --- |
| `encode(file, { fps, onProgress })` | Promise of a GIF Blob. Defaults to 5 fps, supports integers 1–10. |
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

- GitBeam v2 accepts 1 byte through 1 MiB, with filenames up to 66 UTF-8 bytes. Start small. Large GIFs take longer to generate and scan.
- The tools process files locally. The GIF contains the file and filename in recoverable form. Anyone who sees it can copy it. There is no encryption.
- The SHA-256 check detects corruption. The sender supplies the digest, so only open files from sources you trust.
- Offline access depends on browser storage. Clearing site data requires another online visit.
- The [original Snake demo](https://github.com/RushikeshKatari/snakegame#offline-transfer) uses a different format. Use its [dedicated scanner](https://rushikeshkatari.github.io/snakegame/) for that GIF.

### License

Personal and commercial app integration is permitted with credit. Standalone resale and rebranding are prohibited. See the [GitBeam Developer License](LICENSE) for the complete conditions. This repository contains the packaged browser library and web tools.
