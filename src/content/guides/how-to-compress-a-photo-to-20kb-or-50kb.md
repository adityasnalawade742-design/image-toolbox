---
title: 'How to compress a photo to 20 KB or 50 KB for an online form'
description: 'Make a photo or signature small enough for an application form, under 20 KB, 50 KB or any limit, without it turning blurry. Free, nothing is uploaded.'
published: 2026-12-11
tools: [compress-image-to-kb, passport-photo-maker, signature-extractor, crop-image, change-image-dpi]
---

Exam, job and government application forms often only accept a photo under a fixed size, such as 20 KB or 50 KB, and
a signature under 10 or 20 KB. A photo from a phone is usually 2 to 5 MB, a hundred times too big. Here's how to make it
fit and still look good.

## The quick answer

1. Read the form's rules: the **maximum file size**, the **width and height** in pixels or millimetres, and the
   **format** (almost always JPG).
2. Open [Compress Image to KB](/compress-image-to-kb) and add the photo.
3. Choose the size limit, for example **50 KB**.
4. Under Dimensions, choose the size the form asks for: **Passport photo**, **Square 2 × 2 in**, or **Custom size**
   with the exact pixels.
5. Download the JPG. It's always under the limit, because the tool measures the real file before you save it.

It's free, and the photo never leaves your device, which matters for ID photos and signatures.

## Set the dimensions first

The biggest mistake is squeezing a full-size phone photo into a few kilobytes. A 12-megapixel photo has around
twelve million pixels; to fit it in 50 KB, the quality has to drop so far that faces turn blotchy. A form photo
doesn't need that many pixels. A passport-size photo of 413 × 531 pixels (35 × 45 mm at 300 dpi) has about fifty times
fewer, so it can keep much more quality in the same 50 KB.

So if the form gives a width and height, set them, and if it doesn't, choose Passport photo or a size close to it.
With **Keep size**, the tool lowers the quality first and only reduces the dimensions when it has to. In our test, a
12-megapixel portrait stayed at full size under 50 KB, at a very low quality, and had to shrink to 1954 × 2606
pixels to get under 20 KB.

## What 50, 20 and 10 KB look like

<figure>
  <img src="/guides/compress-photo-50-20-10-kb.webp" width="760" height="609" loading="lazy" alt="The same portrait at passport size, 413 by 531 pixels, saved under three limits: 38.0 KB for a 50 KB limit, 18.3 KB for 20 KB and 9.6 KB for 10 KB, with close-ups of the face below each. The 50 and 20 KB versions look almost the same; the 10 KB version is softer in the hair and skin." />
  <figcaption>One phone photo, compressed to fit three limits at passport size. At 20 KB it still looks clean; at 10 KB the hair and skin start to soften. Under a 50 KB limit the file only needed 38 KB, because the tool doesn't use more than the best quality needs. Photo: Roksolana Zasiadko, Unsplash.</figcaption>
</figure>

At passport dimensions, 20 KB or more is usually plenty for a face. Below about 15 KB, fine detail goes first: hair,
eyelashes, texture in clothes. If the form allows a range, such as 20 to 50 KB, aim for the upper end.

## Signatures

For a signature, a photo of a signature on paper usually works badly: grey paper, a shadow from the phone, and a lot
of empty space around the ink. Before compressing:

1. Sign on plain white paper with a dark pen, and take the photo in good light, straight from above.
2. Clean it up with [Signature Extractor](/signature-extractor). It removes the paper colour and shadows and crops
   away the empty space.
3. Compress it with [Compress Image to KB](/compress-image-to-kb), using Custom size if the form gives exact
   dimensions for the signature.

A clean signature on white compresses very well: 10 KB is usually plenty.

## If the form still rejects the file

- **"File size too large" although the file looks small enough.** Forms count kilobytes in two ways: some as 1,024
  bytes, like Windows, others as 1,000. A file Windows shows as 49.5 KB is 50,688 bytes: under a limit of
  50 × 1,024 bytes, but over one of 50,000.
  Compress Image to KB counts 1 KB as 1,000 bytes, so its files are under the limit either way. With other tools,
  choose a slightly lower limit, such as 48 KB for 50 KB.
- **"File size too small".** Some forms also set a minimum, such as 20 KB. Choose a limit just under the maximum, and
  the tool will keep as much quality as fits, which usually lands above the minimum.
- **Wrong dimensions.** Set the exact width and height with Custom size. The photo is cropped from the centre to fill
  it; to choose the crop yourself, use [Crop Image](/crop-image) first.
- **Wrong DPI.** A few forms check the dpi value written in the file, such as 200 or 300 dpi. Set it with
  [Change Image DPI](/change-image-dpi) after compressing; it changes only that value, not the pixels or the quality.
- **Wrong format.** Choose JPG. WebP files are smaller, but many forms don't accept them, and almost none accept PNG
  or HEIC for photos.

## Making a passport-style photo from scratch

If you need a photo with a plain background, the head at the right size and the right proportions, start with
[Passport Photo Maker](/passport-photo-maker), then compress the result to the form's limit.
