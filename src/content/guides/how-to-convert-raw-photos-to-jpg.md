---
title: 'How to convert RAW photos to JPG (CR2, NEF, ARW, DNG)'
description: 'Turn camera RAW files into JPGs that open anywhere, for free: in the browser, on Windows or Mac, or in a RAW editor. Full size, many at once.'
published: 2026-12-08
tools: [raw-to-jpg, batch-rename-files, compress-image, resize-image]
---

A RAW file is the unprocessed data from a camera's sensor. It keeps the most detail and gives the most room for
editing, but phones, websites, email and most apps can't open it, and each file is 20 to 50 MB. To share or print the
photos, you need JPGs.

## The quick answer

| You want to | Use |
|---|---|
| Convert RAW files to JPG on any computer or phone, without installing anything | [RAW to JPG](/raw-to-jpg) in the browser |
| Just look at RAW files on Windows | The free Raw Image Extension and the Photos app |
| Look at or export RAW files on a Mac | Photos or Preview, which read most cameras' RAW files |
| Adjust exposure, white balance or colours first | A RAW editor: darktable or RawTherapee (free), or Lightroom |
| Never have to convert again | Set the camera to save RAW + JPG |

## Which files are RAW?

Every camera maker has its own RAW format, so you can tell them by the file ending:

| Camera | RAW file ending |
|---|---|
| Canon | .CR2, .CR3 (and .CRW on old models) |
| Nikon | .NEF, .NRW |
| Sony | .ARW |
| Fujifilm | .RAF |
| Olympus, OM System | .ORF |
| Panasonic | .RW2 |
| Pentax | .PEF, .DNG |
| Leica, Ricoh, some phones in pro mode | .DNG |

## Convert RAW to JPG in the browser

[RAW to JPG](/raw-to-jpg) develops RAW files with LibRaw, the same open-source decoder many photo apps use. It runs on
your own device, so the photos are never uploaded, and it's free without an account.

1. Open [RAW to JPG](/raw-to-jpg) and add your RAW files, up to 50 at a time.
2. Leave the quality at 92%, close to a camera's finest JPG setting, or lower it for smaller files.
3. Click **Convert all**. Each photo is developed in turn, which takes a few seconds per file.
4. Download the JPGs one by one, or all together in a ZIP.

<figure>
  <img src="/guides/raw-to-jpg-four-cameras.webp" width="820" height="357" loading="lazy" alt="The RAW to JPG queue with four finished files: IMG_5812.CR2 from 24.8 MB to a 1.5 MB JPG, DSC_0427.NEF from 28.8 MB to 7.3 MB, DSC01893.ARW from 23.8 MB to 3.4 MB and DSCF2051.RAF from 22.3 MB to 3.6 MB." />
  <figcaption>RAW files from a Canon, a Nikon, a Sony and a Fujifilm camera, converted together. The JPGs keep the full size of each sensor, 22 to 24 megapixels, in a fraction of the space. Sample files: raw.pixls.us, public domain.</figcaption>
</figure>

Each photo is developed the way the camera would by default: the white balance it recorded, automatic brightness and
sRGB colours. The JPG has every pixel of the sensor, so a 24 MP RAW becomes a 24 MP JPG. Only on a phone that runs out
of memory with a very large file is a photo saved at half the width and height, and the list says so next to it.

## Built-in options on Windows and Mac

**Windows 10 and 11.** Install the free Raw Image Extension from the Microsoft Store. File Explorer then shows
thumbnails of RAW files from most cameras, and the Photos app opens them. That's enough for looking through photos, but
not for turning a whole folder into JPGs.

**Mac.** Photos and Preview open RAW files from most cameras. In Preview, choose File › Export and pick JPEG. To convert
several, select them all in Preview's sidebar and choose File › Export Selected Images. In Photos, File › Export ›
Export Photos makes JPGs of a whole selection.

**The camera itself.** Many Canon, Nikon, Fujifilm and OM System cameras can convert a RAW photo to JPG in their
playback menu, under a name like "RAW processing". It's slow for more than a few photos, but you can adjust the
picture style as you go.

## Why the JPG may look a little different

A camera's own JPG isn't just the RAW data saved smaller. The camera also applies its picture style: contrast,
saturation, sharpening and noise reduction. A converter that develops the RAW neutrally, as [RAW to JPG](/raw-to-jpg)
does, keeps the camera's colours and white balance, but the result can look slightly flatter or softer than the
camera's JPG. That's normal, and often a better starting point for editing.

If you want to change the result, for example to brighten a dark photo or fix the colour of indoor light, use a RAW
editor before converting. darktable and RawTherapee are free and powerful; Adobe Lightroom is the best-known paid one.

## Good to know

- **The camera details aren't copied.** The JPG doesn't include the date, camera, lens or location from the RAW file.
  That makes it safer to share, but keep the RAW files if you need those details. To give the JPGs names by the date
  they were taken, rename the RAW files first with [Batch Rename Files](/batch-rename-files), which reads the date from
  most RAW files too.
- **Keep the RAW files.** A JPG can't be developed again. If you might want to edit a photo later, keep the original.
- **For email or the web,** a full-size JPG is more than you need. Make it smaller with
  [Resize Image](/resize-image) or [Compress Image](/compress-image).

## Should you shoot RAW, JPG or both?

RAW is worth it when the light is difficult, such as backlight, night scenes or mixed indoor lighting, and for photos
you plan to edit. For everyday photos, JPG is simpler and takes a fraction of the space. Most cameras can save both at
once (RAW + JPG): you get a JPG to share straight away and a RAW file for the photos worth editing.
