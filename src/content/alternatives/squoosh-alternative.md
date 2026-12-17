---
title: 'Squoosh alternative: compress many images at once, in your browser'
description: 'Squoosh compresses one image at a time. TadaFile also compresses in your browser, with no upload, but takes up to 50 images at once.'
competitor: Squoosh
competitorUrl: https://squoosh.app/
checked: 2026-12-17
sources:
  - label: 'Squoosh'
    url: https://squoosh.app/
  - label: 'Squoosh source code on GitHub'
    url: https://github.com/GoogleChromeLabs/squoosh
tools: [bulk-image-compressor, compress-image, bulk-image-resizer, convert-image]
---

Squoosh, made by Google Chrome Labs, is an excellent image compressor: free, open source, and it compresses in your
browser without uploading anything. Its codecs are the same family TadaFile uses (MozJPEG, OxiPNG, WebP and AVIF in
WebAssembly). The main difference is that Squoosh works on one image at a time.

## The short answer

- **To fine-tune one image:** Squoosh is hard to beat, with every codec setting and a side-by-side comparison slider.
- **To compress, resize or convert many images:** TadaFile takes up to 50 at once and gives you a ZIP, also without
  uploading them.

## Side by side

| | Squoosh | TadaFile |
|---|---|---|
| Price | Free, open source | Free, open source (AGPL-3.0) |
| Where images are compressed | In your browser | In your browser |
| Images at a time | One | Up to 50 (Bulk Image Compressor) |
| Codecs | MozJPEG, OxiPNG, WebP, AVIF and more | MozJPEG, OxiPNG, WebP, AVIF |
| Advanced codec settings | Many | Quality and format |
| Side-by-side comparison | Yes, with a slider | Before and after size, with a preview |
| Other tools | Compress and resize | 177 tools for images and PDFs |

## When Squoosh is the better choice

- **One important image**, such as a hero image for a website, where you want to try codec settings and compare
  every detail.
- **Settings TadaFile doesn't show**, such as chroma subsampling or a specific resize algorithm.

## What TadaFile adds

- **Batches:** [Bulk Image Compressor](/bulk-image-compressor) and [Bulk Image Resizer](/bulk-image-resizer) take up
  to 50 images, 50 MB each, and download them in one ZIP.
- **PNG with fewer colours:** Bulk Image Compressor can reduce PNGs to a palette of up to 256 colours, like pngquant,
  for much smaller files with transparency kept.
- **Everything around the image:** cropping, background removal, iPhone HEIC and camera RAW conversion, and PDF tools
  on the same site.

## How to switch

Open [Bulk Image Compressor](/bulk-image-compressor), add your images, choose the format and quality, and download
them all in a ZIP. For a single image with a live preview, use [Compress Image](/compress-image).
