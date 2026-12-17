---
title: 'TinyPNG alternative: compress images free, without uploading them'
description: 'A free TinyPNG alternative that compresses JPG, PNG, WebP and AVIF in your browser: nothing uploaded, up to 50 images at once, 50 MB each.'
competitor: TinyPNG
competitorUrl: https://tinypng.com/
checked: 2026-12-17
sources:
  - label: 'TinyPNG home page (free limits: 20 images at once, 5 MB each)'
    url: https://tinypng.com/
  - label: 'TinyPNG developer API'
    url: https://tinypng.com/developers
tools: [bulk-image-compressor, compress-image, compress-image-to-kb, resize-image]
---

TinyPNG is one of the best-known image compressors, and for good reason: it is simple and the results are good. But
the free web version takes up to 20 images at a time, each up to 5 MB, and every image is uploaded to TinyPNG's
servers to be compressed. TadaFile compresses images in your browser instead, with no upload and higher limits.

## The short answer

- **For compressing photos and graphics by hand:** TadaFile does the same job for free, with no upload, up to 50
  images at a time and 50 MB per image.
- **For compressing images automatically, from a website, a CMS or a build script:** use TinyPNG. It has a developer
  API, and TadaFile doesn't.

## Side by side

| | TinyPNG, free web version | TadaFile |
|---|---|---|
| Price | Free, with paid plans for more | Free |
| Images at a time | Up to 20 | Up to 50 |
| Largest image | 5 MB | 50 MB |
| Where images are compressed | On TinyPNG's servers (uploaded) | In your browser (nothing uploaded) |
| Account | Not needed | Not needed |
| Save as | Depends on the plan; see their site | JPG, PNG, WebP or AVIF |
| Developer API and plugins | Yes | No |

## How TadaFile compresses

- **PNG like TinyPNG:** [Bulk Image Compressor](/bulk-image-compressor) can reduce a PNG to a palette of up to 256
  colours with libimagequant, the technique pngquant and TinyPNG are known for, then recompresses it with OxiPNG.
  Transparency is kept.
- **JPG:** MozJPEG, which makes smaller JPGs than a browser's own encoder at the same quality.
- **WebP and AVIF:** usually much smaller than JPG at the same quality, and supported by every current browser.
- **Your photos' details:** the camera information and GPS location are not copied into the compressed file.

For a single image with a live preview of the size and quality, use [Compress Image](/compress-image). For a form that
needs a file under a fixed size, such as 50 KB, [Compress Image to KB](/compress-image-to-kb) finds the best quality
that fits.

## When TinyPNG is the better choice

- **Automation.** If images should be compressed automatically when they are uploaded to your website or built into
  an app, TinyPNG's API and plugins do that. TadaFile is for compressing by hand.
- **You prefer not to download anything.** TadaFile downloads its compression codecs into your browser the first time
  you use them (a few megabytes), then keeps them.

## How to switch

1. Open [Bulk Image Compressor](/bulk-image-compressor) and add up to 50 images.
2. Choose the format: the same as the original, or WebP or AVIF for smaller files.
3. Set the quality, or leave it at the default, and click **Compress**.
4. Download the images one by one, or all together in a ZIP.
