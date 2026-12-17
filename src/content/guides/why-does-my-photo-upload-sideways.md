---
title: 'Why does my photo upload sideways? How to fix it for good'
description: 'A photo looks right on your phone but sideways when you upload it. Here is why it happens, and how to fix the file so it shows upright everywhere.'
published: 2026-12-25
tools: [rotate-image, image-analyzer, exif-viewer]
---

A photo looks perfect on your phone, but when you upload it to a form, a website or an older app, it shows up
sideways or upside down. Nothing is wrong with the photo. It's a small piece of information inside the file that some
apps don't read.

## Why it happens

Phone cameras save every picture the same way round, whichever way you held the phone. Instead of turning the
picture itself, the camera adds a note to the photo's EXIF data saying how to turn it for viewing, called the
orientation tag.

Your phone, your computer's photo app and most browsers read that note and show the photo upright. But some upload
forms, websites, printers and older programs ignore it, and show the picture the way it was stored: sideways.
Others remove the photo's data for privacy without turning the picture first, which throws the note away and leaves
the photo sideways for good.

<figure>
  <img src="/guides/photo-sideways-before-after.webp" width="830" height="490" loading="lazy" alt="Left: a landscape photo of a fjord shown turned on its side, as it is stored in the file. Right: the same photo upright after Rotate Image, with the caption Upright everywhere, no tag." />
  <figcaption>Left: the photo as the phone stored it, which is what an app that ignores the orientation tag shows. Right: the file from Rotate Image, with the picture itself turned upright and no tag left to misread. Photo: Alexey Topolyanskiy, Unsplash.</figcaption>
</figure>

## The fix: turn the picture itself

The reliable fix is to save a copy in which the pixels themselves are upright, with no orientation tag. Then every
app shows it the same way.

1. Open [Rotate Image](/rotate-image) and add the photo.
2. Look at the preview. If the photo is already upright there, the browser has read the orientation tag: just
   download it. The new file has the picture turned and no tag.
3. If it's still sideways or upside down in the preview, click **Right 90°**, **Left 90°** or **180°** until it's
   upright, then download.

Turning by 90° or 180° moves the pixels without changing them, so the photo keeps its detail. iPhone HEIC photos work
too; they're saved as JPG unless you choose another format.

## Why removing the metadata doesn't fix it

[Remove Image Metadata](/remove-image-metadata) on this site deliberately keeps a JPG's orientation tag, so it
doesn't turn your photos sideways when it removes the location and camera details. For the same reason, it doesn't
fix a photo that already uploads sideways. Use Rotate Image for that.

## Checking a photo before you upload it

[EXIF Viewer](/exif-viewer) lists every field stored in a photo, including the orientation. Any value other than
normal means the picture is stored turned, and sites that ignore the tag will show it sideways or upside down.
[Image Analyzer](/image-analyzer) shows its size and camera data at a glance.

## Stopping it from happening

Most phones have no setting to stop it, because saving photos with an orientation tag is how cameras work. What
helps:

- **Fix photos for important uploads** (applications, ID photos, documents) with Rotate Image first.
- **Check the preview** on the upload page, if it shows one, before you submit.
