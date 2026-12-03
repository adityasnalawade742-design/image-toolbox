---
title: 'How to rename many photos at once, by the date they were taken'
description: 'Give a whole folder of photos clear names like Norway-2026-08-14-001.jpg, in the order they were taken, even from different phones and cameras. Free.'
published: 2026-12-15
tools: [batch-rename-files, exif-viewer, raw-to-jpg, heic-to-jpg]
---

Photos arrive with names like IMG_4812.JPG, PXL_20260814_071530.jpg or DSC01893.ARW. They say nothing about what's in
them, and when photos from two phones or a phone and a camera go in one folder, they don't sort in the order they were
taken. Renaming them by date fixes both.

## The quick answer

| You want to | Use |
|---|---|
| Name photos by the date they were taken, in order, from any device | [Batch Rename Files](/batch-rename-files) |
| Give files the same name with a number, on Windows | Select them, press F2, type a name |
| The same on a Mac, with more options | Select them, right-click, Rename |
| See the date and camera stored in a photo | [EXIF Viewer](/exif-viewer) |

## Rename photos by date in the browser

[Batch Rename Files](/batch-rename-files) reads the date and time each photo was taken from the photo itself, its EXIF
data, so it doesn't matter when the file was copied or which device it came from. It works with JPG, HEIC, TIFF and
most RAW files, and with any other file type for the other options.

1. Open [Batch Rename Files](/batch-rename-files) and add the photos, up to 500 at a time.
2. Under **New name**, build the name from text and placeholders. For example, `Norway-{date}-{n}` gives
   Norway-2026-08-14-001.jpg. Click **+ Date taken**, **+ Number**, **+ Time taken** or **+ Original name** to insert
   them.
3. Under **Number them by**, choose **Date taken**, so the numbers follow the order the photos were taken.
4. Check the list: every new name is shown before anything is saved.
5. Click **Download ZIP** and unzip it where you want the renamed photos.

<figure>
  <img src="/guides/rename-photos-by-date.webp" width="820" height="379" loading="lazy" alt="The Batch Rename Files list: photos named PXL_20260814_071530.jpg, IMG_4812.JPG, PXL_20260814_102211.jpg, IMG_4813.JPG, PXL_20260815_064502.jpg and IMG_4815.JPG get the new names Norway-2026-08-14-001.jpg to Norway-2026-08-15-006.jpg." />
  <figcaption>Photos from one trip, taken with an iPhone (IMG_) and a Pixel (PXL_). Numbered by the date taken, they come out in the order they were taken, with the iPhone and Pixel photos mixed. "Lowercase file endings" turned .JPG into .jpg.</figcaption>
</figure>

Websites can't rename the files on your computer or phone, so you get renamed copies in a ZIP. The photos themselves
are copied unchanged, with their quality and EXIF data intact, and nothing is uploaded. Delete the originals once you
have the renamed copies, if you don't need them.

## Good patterns

- **Year-month-day first.** Names that start with the date in the form 2026-08-14 sort in date order in every file
  manager, on every system. Dates like 14-08-2026 or Aug 14 don't.
- **Add the time for many photos a day.** `{date}_{time}` gives 2026-08-14_07-15-30.jpg. Two photos taken in the same
  second, as in a burst, get " (2)" added rather than overwriting each other.
- **Keep the original name at the end** if you might need to find a photo again in the camera or the phone's cloud
  backup: `{date}-{name}` gives 2026-08-14-IMG_4812.JPG.
- **Use dashes or underscores instead of spaces** for files that go to a website or a shared drive. The Spaces
  option replaces them for you.
- **Find and replace** changes one word in every name, or removes it, for example to remove "Copy of" from many files.

## Renaming on Windows and Mac without other tools

**Windows.** In File Explorer, select the files, press F2, type a name such as Norway and press Enter. The files become
Norway (1).jpg, Norway (2).jpg and so on, usually in the order they're sorted in the folder. To number them by date,
sort the folder by Date taken first: right-click, choose Sort by › More…, tick Date taken, then choose it under Sort
by. For find and replace and more options, Microsoft's free PowerToys includes PowerRename.

**Mac.** In Finder, select the files, right-click and choose Rename. You can replace text, add text, or give them a new
name with an index, counter or date. The numbering follows the order of the files in the Finder window.

Both are fine for numbering files. But File Explorer and Finder can't put the date a photo was taken into its name,
and getting photos from several devices in date order first is fiddly.

## Why "date modified" isn't enough

Every file also has dates from the computer: when it was created and when it was last changed. They change when
photos are copied, downloaded, sent through a messaging app or restored from a backup, so a whole holiday can end up
with the same date. The date taken is stored inside the photo by the camera and stays with it.

Some photos don't have one: screenshots, many photos saved from messaging apps and social media, and scans. For those,
Batch Rename Files uses the date the file was last changed instead. To check what a photo contains, open it in
[EXIF Viewer](/exif-viewer).

## Rename first, then convert

If you convert photos, rename them first. Converting a RAW or HEIC photo with [RAW to JPG](/raw-to-jpg) or
[HEIC to JPG](/heic-to-jpg) keeps the file name but doesn't copy the date taken into the JPG. Renamed beforehand, the
JPGs keep their date-based names and stay in order.
