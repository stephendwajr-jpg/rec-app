// Generates minimal valid PNG icons for the PWA using pure Node.js (no deps)
import { createWriteStream } from 'fs';
import zlib from 'zlib';

function writePNG(filename, size) {
  // Colors: sage green #4A7C6F background, white "REC" text approximated as a filled circle
  const r = 0x4A, g = 0x7C, b = 0x6F; // sage green

  // Build raw RGBA pixel data
  const pixels = Buffer.alloc(size * size * 4);
  const cx = size / 2, cy = size / 2, radius = size * 0.42;
  const innerR = size * 0.22;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const dx = x - cx, dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const cornerR = size * 0.18; // rounded corner radius

      // Rounded rectangle mask
      const inRect = (
        x >= cornerR && x <= size - cornerR &&
        y >= cornerR && y <= size - cornerR
      ) || (
        x >= 0 && x <= size && y >= cornerR && y <= size - cornerR
      ) || (
        y >= 0 && y <= size && x >= cornerR && x <= size - cornerR
      ) || (
        Math.sqrt((x - cornerR) ** 2 + (y - cornerR) ** 2) <= cornerR ||
        Math.sqrt((x - (size - cornerR)) ** 2 + (y - cornerR) ** 2) <= cornerR ||
        Math.sqrt((x - cornerR) ** 2 + (y - (size - cornerR)) ** 2) <= cornerR ||
        Math.sqrt((x - (size - cornerR)) ** 2 + (y - (size - cornerR)) ** 2) <= cornerR
      );

      if (inRect) {
        // White horizontal bar in center (represents "REC" text placeholder)
        const barH = size * 0.08, barW = size * 0.5;
        const barY1 = cy - size * 0.12, barY2 = cy, barY3 = cy + size * 0.12;
        const barX1 = cx - barW / 2;

        const inBar = (
          (x >= barX1 && x <= barX1 + barW && y >= barY1 - barH/2 && y <= barY1 + barH/2) ||
          (x >= barX1 && x <= barX1 + barW * 0.75 && y >= barY2 - barH/2 && y <= barY2 + barH/2) ||
          (x >= barX1 && x <= barX1 + barW && y >= barY3 - barH/2 && y <= barY3 + barH/2)
        );

        pixels[idx]     = inBar ? 255 : r;
        pixels[idx + 1] = inBar ? 255 : g;
        pixels[idx + 2] = inBar ? 255 : b;
        pixels[idx + 3] = 255;
      } else {
        pixels[idx] = pixels[idx+1] = pixels[idx+2] = pixels[idx+3] = 0;
      }
    }
  }

  // Build PNG file
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  function chunk(type, data) {
    const typeBuf = Buffer.from(type, 'ascii');
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const crcBuf = Buffer.alloc(4);
    let crc = 0xFFFFFFFF;
    for (const b of [...typeBuf, ...data]) {
      crc ^= b;
      for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
    }
    crc ^= 0xFFFFFFFF;
    crcBuf.writeUInt32BE(crc >>> 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA

  // Build filtered scanlines
  const scanlines = [];
  for (let y = 0; y < size; y++) {
    scanlines.push(0); // filter type None
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      scanlines.push(pixels[idx], pixels[idx+1], pixels[idx+2], pixels[idx+3]);
    }
  }
  const compressed = zlib.deflateSync(Buffer.from(scanlines));

  const ws = createWriteStream(filename);
  ws.write(sig);
  ws.write(chunk('IHDR', ihdr));
  ws.write(chunk('IDAT', compressed));
  ws.write(chunk('IEND', Buffer.alloc(0)));
  ws.end();
  console.log(`Generated ${filename} (${size}x${size})`);
}

writePNG('public/icons/icon-192.png', 192);
writePNG('public/icons/icon-512.png', 512);
writePNG('public/favicon.ico', 32);
writePNG('public/apple-touch-icon.png', 180);
