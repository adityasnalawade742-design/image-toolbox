---
title: 'How to remove the location from a photo before sharing it'
description: 'Phone photos can contain the exact place they were taken. How to check a photo for its location, remove it without losing quality, and stop it at the source.'
published: 2026-12-29
tools: [remove-image-metadata, image-analyzer, exif-viewer]
---

When location access is on for the camera, every photo you take records where it was taken: the latitude and
longitude, accurate to a few metres. It's hidden in the photo's EXIF data along with the camera model and the date
and time. If you share the original file, anyone who receives it can see the place, for example your home.

## The quick answer

1. Check the photo in [Image Analyzer](/image-analyzer). It shows a warning when the photo contains a GPS location.
2. Remove it with [Remove Image Metadata](/remove-image-metadata) and download the clean copy.
3. Share the clean copy instead of the original.

Both tools work in your browser, so the photo isn't uploaded while you check or clean it.

<figure>
  <img src="/guides/photo-location-before-after.webp" width="844" height="466" loading="lazy" alt="Left: Image Analyzer warns that the photo contains its GPS location, showing camera Apple iPhone 15, the date taken and the coordinates 37.71733, -119.67747. Right: after Remove Image Metadata, it says No camera EXIF data in this file." />
  <figcaption>Before: the photo gives away where and when it was taken, and with which phone. After Remove Image Metadata: none of that is left. Photo: Christian Joudrey, Unsplash; the location was added for this example.</figcaption>
</figure>

## When does a photo keep its location?

It depends on how you send it. Some large social networks remove most of a photo's metadata when you post it. But
these usually send the original file, location and all:

- email attachments;
- messaging apps when you send a photo as a file or document instead of as a photo;
- cloud links, such as a shared Google Drive, Dropbox or OneDrive folder;
- copying photos to a USB stick or another computer;
- marketplace and classifieds listings, where photos are often taken at home.

If you're not sure, removing the location yourself is the safe choice.

## What Remove Image Metadata removes, and what it keeps

It removes the GPS location (latitude, longitude, altitude and when it was recorded), the camera make and model,
lens and settings, the date and time, and author, copyright and comment fields.

It keeps everything that affects how the photo looks. For JPG, PNG and WebP, only the hidden data is cut out of the
file: the picture isn't saved again, so its quality and colours stay exactly the same. It also keeps the colour
profile, and a JPG's orientation so it doesn't turn sideways. iPhone HEIC photos are converted to JPG, which saves
the picture again, so choose a high quality.

## Stopping it at the source

If you never want your photos to record where they were taken:

- **iPhone:** Settings › Privacy & Security › Location Services › Camera, then choose **Never**. When you share from
  the Photos app, you can also tap **Options** at the top of the share sheet and turn off **Location** for that
  share.
- **Android:** in most camera apps, open the camera's settings and turn off the option called **Location tags**,
  **Save location** or similar. The name depends on the phone.

This only affects new photos. Photos you've already taken keep their location until you remove it.

## Checking every field

[EXIF Viewer](/exif-viewer) lists everything stored in a photo, not just the location: the exact camera, lens,
exposure, software, and sometimes the owner's name. Use it to check a photo before you share it somewhere public.
