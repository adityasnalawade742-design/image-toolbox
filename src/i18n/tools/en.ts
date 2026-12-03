import type { LocalizedToolItem } from '../types';

export const enTools: Record<string, LocalizedToolItem> = {
  "crop-image": {
    name: "Crop Image",
    shortName: "Crop",
    tagline: "Cut out the part of a photo you want with drag handles, exact pixel values, or ready-made aspect ratios.",
    intro:
      "Crop Image trims a photo to the area you select and saves only that area at full resolution. Use it to remove empty edges, frame a subject, or fit the shape a social media post needs. Besides free-form cropping, it has ratio presets such as 1:1, 4:5, 9:16 and 16:9, exact pixel inputs, and a circle mode for profile pictures.",
    seoTitle: "Crop Image Online – Free, No Upload",
    seoDescription:
      "Crop image files online for free. Drag the frame or type exact pixels, use 1:1, 4:5, 16:9 or 9:16 presets, and save as JPG, PNG, WebP or AVIF. No upload.",
    keywords: [
      "crop image",
      "crop photo online",
      "crop picture to square",
      "crop image for instagram",
      "crop image to 16:9",
      "circle crop image",
      "crop image without losing quality",
    ],
    howToSteps: [
      {
        title: "Add your photo",
        description:
          "Drop an image on the upload box, click to choose a file, or paste it with Ctrl+V. JPG, PNG, WebP, AVIF, GIF and iPhone HEIC files are supported.",
      },
      {
        title: "Select the crop area",
        description:
          "Drag the frame and its handles on the preview, or click a ratio such as 1:1 Square, 9:16 Story or a social media preset. For an exact result, type the X offset, Y offset, width and height in pixels.",
      },
      {
        title: "Choose the shape and format",
        description:
          "Switch to Circle / Avatar (1:1) for a round crop. The original file format is kept by default, or you can pick JPG, PNG, WebP or AVIF under Save As.",
      },
      {
        title: "Download the cropped image",
        description:
          "Click Download to save only the selected area at full resolution, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Ratio and social media presets",
        description:
          "Original, 1:1, 4:3, 16:9, 9:16, 2:3, 3:2 and 21:9, plus shapes for Instagram portrait (4:5), Reels and TikTok, YouTube thumbnails and Pinterest pins.",
      },
      {
        title: "Pixel-exact inputs",
        description:
          "Type the offset, width and height in pixels, lock the ratio if you need it, and see the final output size before you save.",
      },
      {
        title: "Circle crop for avatars",
        description:
          "Circle mode locks the frame to a square and cuts a round image. Save as PNG or WebP to keep the corners transparent.",
      },
      {
        title: "Cropped from the original pixels",
        description:
          "The preview may be scaled down for speed, but the download is cut from the full-resolution photo on your device. Nothing is uploaded.",
      },
    ],
    faqs: [
      {
        question: "Does cropping reduce image quality?",
        answer:
          "Cropping only removes the pixels outside the frame; the rest stay sharp. If you save as JPG, WebP or AVIF, the image is compressed again, so use 90% quality or higher, or save as PNG, to stay close to the original.",
      },
      {
        question: "How do I crop a photo to a square for Instagram?",
        answer:
          "Click 1:1 Square or Instagram (1:1) and drag the frame over the part you want to keep. For a taller portrait post, use Insta Portrait (4:5) instead.",
      },
      {
        question: "How do I make a circular profile picture?",
        answer:
          "Select Circle / Avatar (1:1), move the circle over the face, and save as PNG or WebP. JPG cannot store transparency, so the area outside the circle would be filled with white.",
      },
      {
        question: "Can I crop an iPhone HEIC photo?",
        answer:
          "Yes. The HEIC file is converted in your browser when you open it. The cropped result is saved as JPG by default, and you can switch to PNG, WebP or AVIF.",
      },
      {
        question: "Is the photo's EXIF data kept after cropping?",
        answer:
          "No. The new file is created from the image pixels only, so camera details and GPS location from the original are not copied into it.",
      },
      {
        question: "Can I crop an animated GIF?",
        answer:
          "You can open a GIF, but the result is a single still image, because JPG, PNG, WebP and AVIF are saved here without animation.",
      },
    ],
  },
  "resize-image": {
    name: "Resize Image",
    shortName: "Resize",
    tagline: "Change an image's width and height in pixels or by percentage, with the aspect ratio locked or free.",
    intro:
      "Resize Image changes the pixel dimensions of a photo or graphic. Use it to make a large camera photo small enough for email or a website, or to meet an exact size such as 1080 × 1080. You can type a width and height or scale by a percentage from 10% to 300%, and the Prevent Upscaling option stops you from enlarging an image by mistake.",
    seoTitle: "Resize Image Online – Exact Pixels or Percent",
    seoDescription:
      "Resize image dimensions online for free. Type exact width and height in pixels or scale by percent, keep the aspect ratio, and save as JPG, PNG, WebP or AVIF.",
    keywords: [
      "resize image",
      "resize image online",
      "change image size in pixels",
      "resize photo without losing quality",
      "resize image to 1080x1080",
      "reduce image dimensions",
      "scale image by percentage",
    ],
    howToSteps: [
      {
        title: "Open your image",
        description: "Drop, choose or paste (Ctrl+V) a JPG, PNG, WebP, AVIF or iPhone HEIC image.",
      },
      {
        title: "Set the new size",
        description:
          "In Pixels mode, type a width or height; with Lock Aspect Ratio on, the other side updates automatically. In Percentage mode, use the slider or the 25% to 200% buttons.",
      },
      {
        title: "Choose the file format",
        description:
          "The original format is kept by default. You can switch to JPG, PNG, WebP or AVIF and set the quality for JPG, WebP and AVIF.",
      },
      {
        title: "Download the result",
        description:
          "Click Download to save the resized image, or send it to Compress if you also want a smaller file size.",
      },
    ],
    features: [
      {
        title: "Pixels or percentage",
        description: "Type exact dimensions up to 10,000 pixels, or scale the whole image from 10% to 300%.",
      },
      {
        title: "Aspect ratio lock",
        description:
          "Keep the original proportions so the image is not stretched, or unlock it to set width and height separately.",
      },
      {
        title: "Prevent upscaling",
        description:
          "Limits the size to the original dimensions, so a small image is never enlarged and made blurry by accident.",
      },
      {
        title: "Keeps your file type",
        description: "A JPG stays a JPG and a PNG stays a PNG, unless you choose a different format.",
      },
    ],
    faqs: [
      {
        question: "How do I resize an image without losing quality?",
        answer:
          "Making an image smaller keeps it sharp. Making it larger than the original cannot add detail, so it will look softer; turn on Prevent Upscaling to avoid this. Save as PNG, or use 90% quality or higher for JPG and WebP.",
      },
      {
        question: "Does resizing reduce the file size?",
        answer:
          "Usually, yes. Halving the width and the height leaves about a quarter of the pixels, so the file becomes much smaller. For even smaller files, compress the result afterwards.",
      },
      {
        question: "Can I resize to an exact size like 1080 × 1080?",
        answer:
          "Yes. Turn off Lock Aspect Ratio and type both numbers. If the original is not square, it will be stretched, so crop it to 1:1 first and then resize.",
      },
      {
        question: "Can I resize many images at once?",
        answer:
          "This page resizes one image at a time. To resize up to 50 images in one step and download them as a ZIP, use the Bulk Image Resizer.",
      },
      {
        question: "Can I resize photos from my iPhone?",
        answer:
          "Yes. HEIC photos are converted in your browser and the resized image is saved as JPG by default.",
      },
    ],
  },
  "compress-image": {
    name: "Compress Image",
    shortName: "Compress",
    tagline: "Make an image file smaller by choosing a format and quality, and see the new size before you download.",
    intro:
      "Compress Image reduces the file size of a photo so it loads faster on a website or fits an email or upload limit. It saves the image again in its own format by default, or as WebP, AVIF, JPG or PNG, at the quality you choose, and shows the estimated new size and the percentage saved as you move the slider. A Target File Size mode sets the quality for you when you need to stay under a limit such as 100 KB.",
    seoTitle: "Compress Image Online – Reduce File Size",
    seoDescription:
      "Compress images online for free. Pick WebP, AVIF, JPG or PNG, set the quality or a target size in KB, and see the saving before you download. No upload needed.",
    keywords: [
      "compress image",
      "reduce image file size",
      "compress jpg",
      "compress image to 100kb",
      "image compressor online",
      "compress photo for email",
      "compress png",
      "convert and compress to webp",
    ],
    howToSteps: [
      {
        title: "Add an image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Choose the output format",
        description:
          "Your file's own format is selected by default. WebP is usually smaller. AVIF usually makes the smallest files but takes longer to encode, JPG opens everywhere, and PNG is lossless, so it saves the least space.",
      },
      {
        title: "Set the quality or a target size",
        description:
          "Move the quality slider and watch the size estimate, or switch to Target File Size and type a size in KB or click 50, 100, 200 or 500 KB.",
      },
      {
        title: "Check and download",
        description: "Look at the preview and the percentage saved, then click Download.",
      },
    ],
    features: [
      {
        title: "Live size estimate",
        description:
          "The new file size and the percentage saved update as you change settings, and you are warned when the result would be larger than the original.",
      },
      {
        title: "AVIF, WebP, JPG and PNG",
        description:
          "Four output formats, including AVIF, which is encoded directly in your browser with a WebAssembly encoder.",
      },
      {
        title: "Target file size mode",
        description:
          "Type a size in KB and the tool chooses a quality setting for it. It is an estimate, so check the live size before you download.",
      },
      {
        title: "Dimensions stay the same",
        description:
          "Compression keeps the width and height. To make a file much smaller, resize it first and then compress it.",
      },
    ],
    faqs: [
      {
        question: "How much smaller will my image get?",
        answer:
          "It depends on the image. Large camera photos often shrink a lot as WebP or AVIF at 70% to 85% quality, while small graphics or files that are already compressed may shrink very little. The live estimate shows the result before you download.",
      },
      {
        question: "Which format makes the smallest file: AVIF, WebP or JPG?",
        answer:
          "AVIF is usually the smallest at similar visual quality, followed by WebP and then JPG. AVIF takes longer to encode in the browser, especially for large photos, and some older programs cannot open it.",
      },
      {
        question: "How do I compress an image to 100 KB?",
        answer:
          "Choose Target File Size and click 100 KB. If the live size is still above 100 KB, lower the quality a little more, or reduce the dimensions with Resize Image first.",
      },
      {
        question: "Will compression make my photo look worse?",
        answer:
          "WebP, AVIF and JPG remove detail that is hard to see. At 75% to 90% quality most photos look the same at normal viewing size, while very low settings cause blur and blocky areas.",
      },
      {
        question: "Why is the compressed file bigger than the original?",
        answer:
          "This happens when the original was already well optimized, or when a photo is saved as PNG. Try WebP or AVIF, or a lower quality setting.",
      },
      {
        question: "Is EXIF data removed when I compress a photo?",
        answer:
          "Yes. The new file is built from the image pixels, so camera information and GPS location are not included.",
      },
    ],
  },
  "rotate-image": {
    name: "Rotate Image",
    shortName: "Rotate",
    tagline: "Turn an image by 90°, 180° or any angle from -180° to 180°, and save it in the format you need.",
    intro:
      "Rotate Image fixes photos that appear sideways or upside down, and straightens pictures that are slightly tilted. Use the 90° buttons for quick turns or the Custom Angle slider for small corrections. When the angle is not a multiple of 90°, the canvas grows to fit the whole rotated picture, so no corners are cut off.",
    seoTitle: "Rotate Image Online – 90°, 180° or Any Angle",
    seoDescription:
      "Rotate images online for free. Turn a photo 90° left or right, 180°, or any custom angle to straighten it, then save as JPG, PNG, WebP or AVIF. No upload.",
    keywords: [
      "rotate image",
      "rotate photo online",
      "rotate image 90 degrees",
      "rotate picture",
      "straighten photo",
      "rotate jpg",
      "rotate image by angle",
    ],
    howToSteps: [
      {
        title: "Open the image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Rotate it",
        description:
          "Click +90° to turn clockwise, -90° to turn counterclockwise, or 180° to turn it upside down. For a small correction, drag the Custom Angle slider.",
      },
      {
        title: "Choose the format",
        description:
          "The original format is kept by default. After a custom angle, PNG, WebP and AVIF keep the new corners transparent, while JPG fills them with white.",
      },
      {
        title: "Download",
        description: "Click Download to save the rotated image, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Quick 90° and 180° turns",
        description: "Fix sideways or upside-down photos with one click, and use Reset to go back to the start.",
      },
      {
        title: "Any angle",
        description: "Straighten a tilted horizon or document with the slider, in steps of one degree from -180° to 180°.",
      },
      {
        title: "Nothing is cut off",
        description: "For custom angles, the output canvas is enlarged so the entire rotated image fits inside it.",
      },
      {
        title: "Works with iPhone photos",
        description: "HEIC photos are converted in your browser, so you do not need to convert them first.",
      },
    ],
    faqs: [
      {
        question: "Why does my photo look sideways in some apps?",
        answer:
          "Phones often save the picture in one direction and add a rotation tag to the EXIF data, which some apps ignore. The file you download here has the pixels themselves turned and no rotation tag, so it looks the same everywhere.",
      },
      {
        question: "Does rotating an image reduce its quality?",
        answer:
          "Turning by 90° or 180° moves pixels without changing them. Other angles require the pixels to be recalculated, which softens the image very slightly. Saving as JPG, WebP or AVIF also compresses it again, which PNG avoids.",
      },
      {
        question: "What fills the corners after a custom rotation?",
        answer:
          "The canvas grows to fit the turned image. In PNG, WebP and AVIF the new corner areas are transparent; in JPG they are white.",
      },
      {
        question: "Can I rotate an iPhone HEIC photo?",
        answer:
          "Yes. The photo is converted in your browser and the rotated version is saved as JPG unless you choose another format.",
      },
    ],
  },
  "flip-image": {
    name: "Flip Image",
    shortName: "Flip",
    tagline: "Mirror a picture horizontally or vertically, for example to fix a reversed selfie or backwards text.",
    intro:
      "Flip Image creates a mirror copy of a picture. A horizontal flip swaps left and right, which fixes selfies from a front camera where writing appears backwards. A vertical flip turns the picture upside down like a reflection in water, and using both flips together gives the same result as a 180° rotation.",
    seoTitle: "Flip Image Online – Mirror Horizontally or Vertically",
    seoDescription:
      "Flip images online for free. Mirror a photo horizontally or vertically, fix reversed selfies and backwards text, and save as JPG, PNG, WebP or AVIF. No upload.",
    keywords: [
      "flip image",
      "mirror image online",
      "flip photo horizontally",
      "flip image vertically",
      "mirror selfie",
      "reverse image left to right",
      "flip picture",
    ],
    howToSteps: [
      {
        title: "Open the image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Choose the flip direction",
        description:
          "Click Flip Horizontal to swap left and right, or Flip Vertical to turn it upside down. Click a button again to undo it, or use Flip Both or Reset.",
      },
      {
        title: "Choose the format",
        description: "The original format is kept by default, or you can save as JPG, PNG, WebP or AVIF.",
      },
      {
        title: "Download",
        description: "Click Download to save the mirrored image, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Horizontal and vertical mirror",
        description: "Flip in one direction or both, and see the result in the preview straight away.",
      },
      {
        title: "Pixels are not changed",
        description: "A flip only moves pixels to new positions. Save as PNG to keep every pixel exactly as it was.",
      },
      {
        title: "Keeps your format",
        description: "A JPG is saved as JPG and a PNG as PNG by default, so you get the same kind of file back.",
      },
      {
        title: "Processed in your browser",
        description: "The image is flipped on your device and is never uploaded to a server.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between flipping and rotating?",
        answer:
          "Flipping creates a mirror image, so any text reads backwards. Rotating turns the whole picture around its center, and text stays readable.",
      },
      {
        question: "How do I fix a mirrored selfie?",
        answer:
          "Many front cameras save selfies as a mirror image. Open the photo, click Flip Horizontal and download it; text in the background will read correctly again.",
      },
      {
        question: "Does flipping an image reduce its quality?",
        answer:
          "The flip itself does not change any pixel values. If you save as JPG, WebP or AVIF the image is compressed again, so use a high quality setting or PNG.",
      },
      {
        question: "Can I flip an image both ways at once?",
        answer:
          "Yes. Flip Both mirrors the image horizontally and vertically, which looks the same as rotating it by 180°.",
      },
    ],
  },
  "convert-image": {
    name: "Universal Image Converter",
    shortName: "Converter",
    tagline: "Convert JPG, PNG, WebP, AVIF, GIF, BMP, SVG or iPhone HEIC images to JPG, PNG, WebP or AVIF.",
    intro:
      "Universal Image Converter changes an image from one file format to another. It opens any image your browser can display, such as JPG, PNG, WebP, AVIF, GIF, BMP and SVG, as well as iPhone HEIC photos, and saves it as JPG, PNG, WebP or AVIF. JPG and HEIC photos are set to WebP by default and other images to PNG, but you can choose any of the four outputs.",
    seoTitle: "Image Converter – JPG, PNG, WebP, AVIF, HEIC",
    seoDescription:
      "Free image converter that runs in your browser. Convert HEIC, PNG, JPG, WebP, GIF, BMP or SVG to JPG, PNG, WebP or AVIF with adjustable quality. No upload.",
    keywords: [
      "image converter",
      "convert image to jpg",
      "heic to jpg",
      "convert image to webp",
      "convert image to avif",
      "gif to png",
      "bmp to jpg",
      "online image format converter",
    ],
    howToSteps: [
      {
        title: "Open your image",
        description: "Drop, choose or paste an image in any format your browser can open, or an iPhone HEIC photo.",
      },
      {
        title: "Choose the output format",
        description: "Under Save As, select JPG, PNG, WebP or AVIF.",
      },
      {
        title: "Adjust quality and background",
        description:
          "For JPG, WebP and AVIF, set the quality. If the image has transparent areas and you chose JPG, pick the color that fills them.",
      },
      {
        title: "Download the converted file",
        description: "Click Download. AVIF can take a few seconds for large photos because it is encoded in your browser.",
      },
    ],
    features: [
      {
        title: "Many input formats",
        description: "Opens JPG, PNG, WebP, AVIF, GIF, BMP, SVG and other formats your browser supports, plus HEIC and HEIF.",
      },
      {
        title: "Four modern outputs",
        description: "Save as JPG, PNG, WebP or AVIF. AVIF is encoded on your device with a WebAssembly encoder.",
      },
      {
        title: "Transparency handled correctly",
        description: "PNG, WebP and AVIF keep transparent areas. For JPG, you choose the color that replaces them.",
      },
      {
        title: "Quality control",
        description: "Set the quality from 10% to 100% for lossy formats to balance file size and detail.",
      },
    ],
    faqs: [
      {
        question: "How do I convert HEIC to JPG?",
        answer:
          "Open the HEIC photo, select JPG under Save As and click Download. The conversion happens in your browser, so the photo is not sent anywhere.",
      },
      {
        question: "Which format should I choose?",
        answer:
          "JPG for photos that must open everywhere, PNG for screenshots, logos and graphics with sharp edges or transparency, WebP for smaller web images, and AVIF for the smallest files in modern browsers.",
      },
      {
        question: "Can I convert to GIF, BMP or SVG?",
        answer:
          "No. These formats can be opened, but the output is always JPG, PNG, WebP or AVIF. An animated GIF becomes a single still image.",
      },
      {
        question: "Will my transparent background be kept?",
        answer:
          "Yes, if you save as PNG, WebP or AVIF. JPG cannot store transparency, so transparent areas are filled with the color you select.",
      },
      {
        question: "Is the conversion lossless?",
        answer:
          "Saving as PNG is lossless. JPG, WebP and AVIF are lossy formats: a higher quality keeps more detail but creates a larger file.",
      },
    ],
  },
  "jpg-to-png": {
    name: "JPG to PNG",
    shortName: "JPG → PNG",
    tagline: "Turn a JPG photo into a PNG file that will not lose more quality when you edit and save it again.",
    intro:
      "JPG to PNG converts a JPEG image into the PNG format. PNG uses lossless compression, so the image does not lose more quality each time you edit and save it, which is useful for screenshots, graphics and files you plan to work on later. The PNG has exactly the same pixels and dimensions as your JPG, but the file is usually larger.",
    seoTitle: "JPG to PNG Converter – Free, In Your Browser",
    seoDescription:
      "Convert JPG to PNG online for free. Get a lossless PNG with the same pixels and dimensions as your JPEG, created in your browser without uploading the file.",
    keywords: [
      "jpg to png",
      "convert jpg to png",
      "jpeg to png",
      "jpg to png converter",
      "change jpg to png",
      "save jpg as png",
    ],
    howToSteps: [
      {
        title: "Open a JPG",
        description: "Drop a JPG or JPEG file on the upload box, click to choose one, or paste it with Ctrl+V.",
      },
      {
        title: "Check the preview",
        description: "The output is always PNG, so there are no settings to change. The dimensions stay the same.",
      },
      {
        title: "Download the PNG",
        description: "Click Download PNG, or send the image to another tool such as Resize from the Next action buttons.",
      },
    ],
    features: [
      {
        title: "Exact pixel copy",
        description: "Every pixel of the JPG is stored in the PNG without further compression loss.",
      },
      {
        title: "Safe for repeated editing",
        description: "PNG can be edited and saved many times without new compression artifacts.",
      },
      {
        title: "Same dimensions",
        description: "The PNG has the same width and height as the original JPG.",
      },
      {
        title: "No upload",
        description: "The file is converted inside your browser tab and stays on your device.",
      },
    ],
    faqs: [
      {
        question: "Will converting JPG to PNG improve the quality?",
        answer:
          "No. PNG keeps the image exactly as it is now, but it cannot bring back detail that JPEG compression has already removed.",
      },
      {
        question: "Does converting to PNG make the background transparent?",
        answer:
          "No. A JPG has no transparency, so the PNG keeps the same solid background. To remove the background, use the Remove Background tool.",
      },
      {
        question: "Why is the PNG file bigger than the JPG?",
        answer:
          "PNG stores every pixel without lossy compression, while JPG discards fine detail to save space. Photos saved as PNG are often several times larger.",
      },
      {
        question: "Can I convert several JPGs to PNG at once?",
        answer:
          "Yes. Choose or drop up to 50 JPGs: they are converted one after another, and you can download each PNG or all of them in one ZIP.",
      },
      {
        question: "Is the EXIF data of the JPG kept?",
        answer:
          "No. The PNG is created from the pixels only, so camera information and GPS location are not copied.",
      },
    ],
  },
  "png-to-jpg": {
    name: "PNG to JPG",
    shortName: "PNG → JPG",
    tagline: "Convert a PNG to a smaller JPG file and choose the color that replaces transparent areas.",
    intro:
      "PNG to JPG turns a PNG image into a JPEG, which is usually much smaller for photos and is accepted by almost every website and app. JPEG cannot store transparency, so you choose white, black or any custom color to fill transparent areas. You can also set the JPG quality from 10% to 100%.",
    seoTitle: "PNG to JPG Converter – Choose Background Color",
    seoDescription:
      "Convert PNG to JPG online for free. Choose a white, black or custom background for transparent areas and set the JPG quality. Works in your browser, no upload.",
    keywords: [
      "png to jpg",
      "convert png to jpg",
      "png to jpeg",
      "png to jpg with white background",
      "png to jpg converter",
      "reduce png file size",
    ],
    howToSteps: [
      {
        title: "Open a PNG",
        description: "Drop a PNG file on the upload box, click to choose one, or paste it with Ctrl+V.",
      },
      {
        title: "Pick the background color",
        description: "Choose White, Black or any color with the color picker. It fills every transparent area.",
      },
      {
        title: "Set the quality",
        description: "85% is a good default. Use a higher value for images with text or fine lines.",
      },
      {
        title: "Download the JPG",
        description: "Click Download JPG to save the converted file.",
      },
    ],
    features: [
      {
        title: "Background color of your choice",
        description: "Transparent and semi-transparent pixels are blended onto white, black or a custom color.",
      },
      {
        title: "Adjustable quality",
        description: "Choose from 10% to 100% to balance file size against detail.",
      },
      {
        title: "Smaller files for photos",
        description: "Photos and detailed screenshots are usually much smaller as JPG than as PNG.",
      },
      {
        title: "Same dimensions",
        description: "The JPG keeps the exact width and height of the PNG.",
      },
    ],
    faqs: [
      {
        question: "What happens to the transparent background?",
        answer:
          "JPG has no transparency, so transparent and semi-transparent pixels are blended onto the background color you choose. White is selected by default.",
      },
      {
        question: "Will the JPG be smaller than the PNG?",
        answer:
          "For photos and images with many colors, usually yes, often much smaller. For simple graphics with few colors, the PNG may already be small, and the JPG can even be larger.",
      },
      {
        question: "What quality setting should I use?",
        answer:
          "85%, the default, works well for most photos. Use 90% to 100% for images with text or fine detail, and lower values when file size matters more than detail.",
      },
      {
        question: "Why does text look blurry in my JPG?",
        answer:
          "JPEG compression can add soft edges and small spots around sharp text and lines. Use a higher quality, or keep logos and screenshots as PNG or WebP.",
      },
    ],
  },
  "jpg-to-webp": {
    name: "JPG to WebP",
    shortName: "JPG → WebP",
    tagline: "Convert JPG photos to WebP for smaller image files that make web pages load faster.",
    intro:
      "JPG to WebP converts JPEG photos to the WebP format, which all current major browsers can display. At similar visual quality, a WebP file is usually smaller than the same image as JPG, so pages that use it load faster. You set the quality with a slider from 10% to 100%, and the image keeps its original dimensions.",
    seoTitle: "JPG to WebP Converter – Smaller Web Images",
    seoDescription:
      "Convert JPG to WebP online for free. Get smaller image files for faster websites, adjust the quality from 10% to 100%, and keep the original size. No upload.",
    keywords: [
      "jpg to webp",
      "convert jpg to webp",
      "jpeg to webp",
      "jpg to webp converter",
      "convert photos to webp for website",
      "webp image converter",
    ],
    howToSteps: [
      {
        title: "Open a JPG",
        description: "Drop a JPG or JPEG photo on the upload box, click to choose one, or paste it with Ctrl+V.",
      },
      {
        title: "Set the quality",
        description: "Start around 80%. Higher values keep more detail; lower values make smaller files.",
      },
      {
        title: "Download the WebP",
        description: "Click Download WebP and compare the new file size with the original.",
      },
    ],
    features: [
      {
        title: "Smaller files at similar quality",
        description: "WebP usually needs fewer bytes than JPG for a photo that looks the same.",
      },
      {
        title: "Quality slider",
        description: "Choose any quality from 10% to 100% to fit your page speed and image detail needs.",
      },
      {
        title: "Original dimensions",
        description: "The photo is converted without changing its width or height.",
      },
      {
        title: "Converted on your device",
        description: "Your photo is processed in the browser and is not uploaded.",
      },
    ],
    faqs: [
      {
        question: "Is WebP better than JPG?",
        answer:
          "For websites, WebP usually gives smaller files at the same visual quality and can also store transparency. JPG is still accepted by more older programs, printers and upload forms.",
      },
      {
        question: "Do all browsers support WebP?",
        answer:
          "Current versions of Chrome, Edge, Firefox and Safari display WebP images. Some older apps and operating systems cannot open them.",
      },
      {
        question: "Why did I get a PNG instead of a WebP?",
        answer:
          "Some browsers, including some versions of Safari, can display WebP but cannot create it. In that case the tool tells you and saves a PNG; use Chrome, Edge or Firefox to get a WebP file.",
      },
      {
        question: "How can I see the file size before downloading?",
        answer:
          "This converter does not show a size estimate. Compress Image with WebP selected shows the expected size and the percentage saved while you adjust the quality.",
      },
    ],
  },
  "png-to-webp": {
    name: "PNG to WebP",
    shortName: "PNG → WebP",
    tagline: "Convert PNG images to WebP and keep transparent backgrounds, usually with a much smaller file.",
    intro:
      "PNG to WebP converts PNG files such as screenshots, logos and graphics to the WebP format. WebP supports transparency, so transparent areas stay transparent after conversion. The result is usually much smaller than the PNG, and a quality slider lets you keep text and thin lines sharp.",
    seoTitle: "PNG to WebP Converter – Keeps Transparency",
    seoDescription:
      "Convert PNG to WebP online for free. Transparent backgrounds are kept, files are usually much smaller, and you can set the quality. Runs fully in your browser.",
    keywords: [
      "png to webp",
      "convert png to webp",
      "png to webp transparent",
      "png to webp converter",
      "reduce png size for website",
      "transparent webp",
    ],
    howToSteps: [
      {
        title: "Open a PNG",
        description: "Drop a PNG file on the upload box, click to choose one, or paste a screenshot with Ctrl+V.",
      },
      {
        title: "Set the quality",
        description: "Use 90% or more for logos, text and screenshots; 75% to 85% is usually enough for photos.",
      },
      {
        title: "Download the WebP",
        description: "Click Download WebP. Transparent areas remain transparent in the new file.",
      },
    ],
    features: [
      {
        title: "Transparency kept",
        description: "The alpha channel of your PNG is stored in the WebP, so logos and icons keep their see-through background.",
      },
      {
        title: "Much smaller files",
        description: "WebP compression usually reduces PNG screenshots and graphics to a fraction of their size.",
      },
      {
        title: "Quality control",
        description: "Set the quality from 10% to 100% depending on how much detail the image needs.",
      },
      {
        title: "Same dimensions",
        description: "The WebP keeps the exact width and height of the PNG.",
      },
    ],
    faqs: [
      {
        question: "Does PNG to WebP keep the transparent background?",
        answer: "Yes. WebP supports transparency, so transparent and semi-transparent pixels are kept.",
      },
      {
        question: "Why is the WebP so much smaller than the PNG?",
        answer:
          "PNG is lossless and stores every pixel exactly. WebP here uses lossy compression, which removes detail that is hard to see and saves a lot of space.",
      },
      {
        question: "What quality should I use for logos and screenshots?",
        answer:
          "Use 90% to 100% so that text, icons and thin lines stay sharp. For photos, 75% to 85% is usually enough.",
      },
      {
        question: "Can I use WebP images on my website?",
        answer:
          "Yes. All current major browsers display WebP. If you also support very old browsers or apps, keep the original PNG as a fallback.",
      },
    ],
  },
  "webp-to-jpg": {
    name: "WebP to JPG",
    shortName: "WebP → JPG",
    tagline: "Convert WebP images to JPG so they open in any app, photo viewer or upload form.",
    intro:
      "WebP to JPG converts WebP files, which are common on websites, into standard JPEG images. JPG is the safest choice when an older program, an upload form or a printing service does not accept WebP. If the WebP has transparent areas, you choose the color that fills them, because JPG cannot store transparency.",
    seoTitle: "WebP to JPG Converter – Free, No Upload",
    seoDescription:
      "Convert WebP to JPG online for free. Make WebP images open in any app or upload form, choose a fill color for transparent areas, and set the quality. No upload.",
    keywords: [
      "webp to jpg",
      "convert webp to jpg",
      "webp to jpeg",
      "save webp as jpg",
      "webp to jpg converter",
      "open webp file",
    ],
    howToSteps: [
      {
        title: "Open a WebP file",
        description: "Drop a WebP image on the upload box, click to choose one, or paste it with Ctrl+V.",
      },
      {
        title: "Set the quality and fill color",
        description:
          "Choose a quality between 10% and 100%. If the image has transparent parts, pick the color that will replace them.",
      },
      {
        title: "Download the JPG",
        description: "Click Download JPG to save a file that opens almost anywhere.",
      },
    ],
    features: [
      {
        title: "Maximum compatibility",
        description: "JPG opens in nearly every program, device, printer and website upload form.",
      },
      {
        title: "Fill color for transparency",
        description: "Transparent areas of the WebP are filled with white or any color you choose.",
      },
      {
        title: "Adjustable quality",
        description: "Use the quality slider to balance file size and detail.",
      },
      {
        title: "Private conversion",
        description: "The image is decoded and saved as JPG in your browser; nothing is uploaded.",
      },
    ],
    faqs: [
      {
        question: "Why do images from websites save as WebP?",
        answer:
          "Many websites deliver images as WebP because the files are smaller. When you save one, you get the WebP file, which some older programs cannot open.",
      },
      {
        question: "What happens to transparent parts of a WebP?",
        answer:
          "JPG cannot store transparency, so those areas are filled with a solid color. White is used by default, and you can choose another color.",
      },
      {
        question: "Can I convert an animated WebP?",
        answer: "Only a single still frame is converted, because JPG cannot store animation.",
      },
      {
        question: "Will the JPG lose quality?",
        answer:
          "The WebP is decoded and saved again as JPG, which is a lossy format. Use 90% or higher to keep the result very close to the original.",
      },
    ],
  },
  "webp-to-png": {
    name: "WebP to PNG",
    shortName: "WebP → PNG",
    tagline: "Convert WebP images to lossless PNG files that keep transparency and every pixel.",
    intro:
      "WebP to PNG converts WebP images into PNG, a lossless format that almost every editor and viewer supports. Transparent areas stay transparent, and the decoded pixels are saved exactly, so the image does not lose quality when you edit and save it again. Use it when an app cannot open WebP or when you need a file for further editing.",
    seoTitle: "WebP to PNG Converter – Lossless, Transparent",
    seoDescription:
      "Convert WebP to PNG online for free. Keep transparent backgrounds and get a lossless PNG that opens in any image editor. The file is converted in your browser.",
    keywords: [
      "webp to png",
      "convert webp to png",
      "webp to png transparent",
      "webp to png converter",
      "webp to png without losing quality",
      "save webp as png",
    ],
    howToSteps: [
      {
        title: "Open a WebP file",
        description: "Drop a WebP image on the upload box, click to choose one, or paste it with Ctrl+V.",
      },
      {
        title: "Check the preview",
        description: "The output is always a lossless PNG at the same size, so there is no quality setting.",
      },
      {
        title: "Download the PNG",
        description: "Click Download PNG to save the converted file.",
      },
    ],
    features: [
      {
        title: "Transparency preserved",
        description: "Transparent and semi-transparent areas of the WebP stay transparent in the PNG.",
      },
      {
        title: "Lossless output",
        description: "The decoded pixels are stored exactly, with no new compression loss.",
      },
      {
        title: "Opens everywhere",
        description: "PNG is supported by practically all image editors, viewers and office programs.",
      },
      {
        title: "No upload",
        description: "The conversion runs in your browser, so the file stays on your device.",
      },
    ],
    faqs: [
      {
        question: "Does WebP to PNG keep the transparent background?",
        answer: "Yes. PNG fully supports transparency, so the background stays see-through.",
      },
      {
        question: "Why is the PNG larger than the WebP?",
        answer:
          "Most WebP images use lossy compression, while PNG stores every pixel without loss. The same image therefore usually needs more bytes as PNG.",
      },
      {
        question: "Does converting to PNG improve the image quality?",
        answer:
          "No. The PNG keeps the image exactly as it looks now, but it cannot restore detail that WebP compression has already removed.",
      },
      {
        question: "Can I convert an animated WebP to PNG?",
        answer:
          "The tool saves one still image. PNG output here does not include animation frames.",
      },
    ],
  },
  "bulk-image-resizer": {
    name: "Bulk Image Resizer",
    shortName: "Bulk Resize",
    tagline: "Resize up to 50 images at once by percentage, exact width, or a maximum box, and download them as one ZIP.",
    intro:
      "Bulk Image Resizer applies the same size rule to many images in one step. You can scale every file by a percentage, set an exact width, or fit each image inside a box such as 1200 × 800 so that no side is larger than the box. Each file can keep its original format, and all results download together in one ZIP. With both a width and a height set, choose how pictures of another shape fit: crop to fill, add borders in a colour you pick, or stretch. A quality slider sets the JPG and WebP quality.",
    seoTitle: "Bulk Image Resizer – Resize Multiple Images",
    seoDescription:
      "Resize multiple images at once for free. Scale up to 50 JPG, PNG or WebP files by percent, exact width or a maximum box, keep their formats, and get one ZIP.",
    keywords: [
      "bulk image resizer",
      "resize multiple images at once",
      "batch resize images",
      "resize images in bulk online",
      "batch resize photos",
      "resize images and download zip",
    ],
    howToSteps: [
      {
        title: "Add your images",
        description: "Drop up to 50 JPG, PNG or WebP files (up to 50 MB each) on the upload area, or click to choose them.",
      },
      {
        title: "Choose a resize mode",
        description:
          "Percentage Scale resizes each image from 10% to 200%. Exact Pixels sets the width, and also the height if you unlock the aspect ratio. Fit Within Box shrinks each image to fit inside the width and height you enter.",
      },
      {
        title: "Pick the output format",
        description:
          "Keep Same as original, or convert everything to PNG, JPG or WebP. Prevent Upscaling is on by default so smaller images are not enlarged.",
      },
      {
        title: "Resize and download",
        description: "Click Resize All, then Download ZIP, or save single files from the list.",
      },
    ],
    features: [
      {
        title: "Three resize modes",
        description: "Scale by percentage, set an exact width, or fit inside a maximum width and height.",
      },
      {
        title: "Keeps each file's format",
        description: "With Same as original, JPGs stay JPG, PNGs stay PNG and WebP files stay WebP.",
      },
      {
        title: "Prevent upscaling",
        description:
          "In Exact Pixels and Fit Within Box modes, images that are already smaller than the target keep their size.",
      },
      {
        title: "One ZIP download",
        description: "Resized files keep their original names with -resized added, and download together in one archive.",
      },
    ],
    faqs: [
      {
        question: "How many images can I resize at once?",
        answer:
          "Up to 50 images per batch, each up to 50 MB. Very large photos use a lot of memory, so on a phone it can help to work in smaller batches.",
      },
      {
        question: "Will my images be stretched?",
        answer:
          "Not unless you choose Stretch. Percentage and Fit in box always keep the proportions. With both a width and a height set, Crop (the default) trims the edges evenly and Borders fits the whole picture with a coloured border instead.",
      },
      {
        question: "Which file formats are supported?",
        answer:
          "JPG, PNG and WebP. iPhone HEIC files are not accepted here; convert them first with the Universal Image Converter.",
      },
      {
        question: "What quality is used for JPG and WebP files?",
        answer:
          "JPG and WebP files are saved at 95% quality by default; change it with the Quality slider. PNG files are always lossless. When you convert transparent images to JPG, transparent areas become white.",
      },
      {
        question: "Are my files uploaded anywhere?",
        answer: "No. All images are resized in this browser tab and the ZIP file is created on your device.",
      },
    ],
  },
  "bulk-image-compressor": {
    name: "Bulk Image Compressor",
    shortName: "Bulk Compress",
    tagline: "Compress up to 50 images at once to WebP, AVIF, JPG or PNG and download them in one ZIP.",
    intro:
      "Bulk Image Compressor reduces the file size of many images in one batch. You choose one output format and quality for all files, start the compression, and see the original size, new size and percentage saved for each image. It is useful for preparing a folder of photos for a website, an online shop or an email.",
    seoTitle: "Bulk Image Compressor – Compress Many Images",
    seoDescription:
      "Compress up to 50 images at once for free. Convert JPG, PNG and WebP files to WebP, AVIF, JPG or PNG, see the saving per file, and get them all in one ZIP.",
    keywords: [
      "bulk image compressor",
      "compress multiple images",
      "batch compress images",
      "compress images in bulk online",
      "batch convert images to webp",
      "compress photos and download zip",
    ],
    howToSteps: [
      {
        title: "Add your images",
        description: "Drop up to 50 JPG, PNG or WebP files (up to 50 MB each), or click to choose them.",
      },
      {
        title: "Choose format and quality",
        description:
          "WebP at 80% is selected by default. Choose AVIF for the smallest files, JPG for compatibility or PNG for lossless output.",
      },
      {
        title: "Compress all files",
        description: "Click Compress All and watch each file's new size and percentage saved appear in the list.",
      },
      {
        title: "Download the results",
        description: "Click Download ZIP to save all compressed files at once, or download single files from the list.",
      },
    ],
    features: [
      {
        title: "Results for every file",
        description:
          "See the size before and after and the percentage saved for each image, with a clear label when a file became larger.",
      },
      {
        title: "Four output formats",
        description: "AVIF, WebP, JPG or PNG, with one quality setting from 10% to 100% for the whole batch.",
      },
      {
        title: "ZIP with original names",
        description: "Each file keeps its name with -compressed added, and duplicate names are numbered automatically.",
      },
      {
        title: "Runs on your device",
        description: "All files are compressed in your browser and never leave your computer or phone.",
      },
    ],
    faqs: [
      {
        question: "How many images can I compress in one batch?",
        answer: "You can add up to 50 images, and each one can be up to 50 MB.",
      },
      {
        question: "Which output format should I choose?",
        answer:
          "WebP is a good balance of size, quality and support. AVIF is usually smaller but encodes more slowly, which is noticeable with many large photos. JPG opens everywhere, and PNG is lossless but reduces the size the least.",
      },
      {
        question: "Why did one of my files get larger?",
        answer:
          "Some images are already well compressed, and saving them again does not help. The list marks these files, so you can keep the original for them.",
      },
      {
        question: "Does bulk compression change the image dimensions?",
        answer:
          "No, the width and height stay the same. To reduce dimensions as well, run the files through the Bulk Image Resizer first.",
      },
      {
        question: "What happens to transparent PNGs when I choose JPG?",
        answer: "JPG cannot store transparency, so transparent areas are filled with white.",
      },
    ],
  },
  "remove-image-metadata": {
    name: "Remove Image Metadata",
    shortName: "EXIF Stripper",
    tagline: "Remove EXIF data such as GPS location, camera model and date from a photo before you share it.",
    intro:
      "Remove Image Metadata creates a clean copy of your photo without its hidden EXIF information. Photos from phones and cameras often record the GPS location where they were taken, the device model, and the date and time. For JPG, PNG and WebP, only that information is cut out of the file: the picture itself isn't saved again, so its quality and colors stay exactly the same. The new file size is shown before you download.",
    seoTitle: "Remove EXIF Data from Photos – GPS & Metadata",
    seoDescription:
      "Remove EXIF metadata from photos for free. Strip the GPS location, camera model and date before you share a picture. Processed in your browser, never uploaded.",
    keywords: [
      "remove exif data",
      "remove metadata from photo",
      "remove gps location from photo",
      "exif remover",
      "strip metadata from image",
      "delete photo location data",
      "remove metadata from iphone photo",
    ],
    howToSteps: [
      {
        title: "Open the photo",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC photo.",
      },
      {
        title: "Check the clean copy",
        description: "The preview shows the image that will be saved, together with its new file size.",
      },
      {
        title: "Keep the format",
        description:
          "Keeping the original format removes only the metadata, with no change in quality. If you switch format, the image is saved again: for JPG and WebP use 90% to 100% quality, or choose PNG.",
      },
      {
        title: "Download and share the new file",
        description: "Click Download and share this copy instead of the original photo.",
      },
    ],
    features: [
      {
        title: "Removes location and camera data",
        description:
          "GPS coordinates, camera make and model, lens, capture date and other EXIF and IPTC fields are not written to the new file.",
      },
      {
        title: "No quality loss",
        description: "JPG, PNG and WebP keep their exact pixels and color profile; only the hidden data is cut out.",
      },
      {
        title: "File size readout",
        description: "See the size of the clean file before you download it.",
      },
      {
        title: "Done on your device",
        description: "Your photo is never uploaded, so its location data is not shared with anyone during the process.",
      },
    ],
    faqs: [
      {
        question: "What metadata is removed?",
        answer:
          "EXIF data (camera, settings, date and GPS), IPTC and XMP fields such as author or copyright, comments and PNG text. The color profile is kept so colors don't change, and a JPG keeps its orientation so it isn't shown sideways.",
      },
      {
        question: "Does removing metadata change the image quality?",
        answer:
          "Not when you keep the format: JPG, PNG and WebP files aren't saved again, so every pixel stays the same. If you convert to another format, or start from an iPhone HEIC photo, the image is saved again, so choose a high quality.",
      },
      {
        question: "How can I check that the location is gone?",
        answer:
          "Open the downloaded file in Image Analyzer. It reads EXIF data on your device and shows a warning when a GPS location is present.",
      },
      {
        question: "Do apps and websites remove EXIF data for me?",
        answer:
          "Some large platforms remove part of the metadata when you upload, but email, messaging apps and file sharing often send the original file unchanged. Removing it yourself is the safe choice.",
      },
      {
        question: "Can I remove metadata from iPhone HEIC photos?",
        answer:
          "Yes. The HEIC photo is converted in your browser and the clean copy is saved as JPG by default.",
      },
    ],
  },
  "image-analyzer": {
    name: "Image Analyzer",
    shortName: "Analyzer",
    tagline: "See an image's dimensions, file size, aspect ratio, print size and camera EXIF data, with a warning for GPS location.",
    intro:
      "Image Analyzer shows the technical details of an image file without changing it. It reports the file size, format, pixel dimensions, aspect ratio, megapixels and whether the image has transparency. For photos, it also reads camera EXIF data such as camera model, lens, exposure, ISO, date taken and GPS location, and warns you when a photo reveals where it was taken.",
    seoTitle: "Image Analyzer – Check EXIF, Size & Dimensions",
    seoDescription:
      "Check image details online for free: dimensions, file size, aspect ratio, print size and camera EXIF data, with a warning when a photo contains GPS location.",
    keywords: [
      "exif viewer online",
      "image metadata viewer",
      "check image dimensions",
      "view photo exif data",
      "check if photo has gps location",
      "image resolution checker",
      "image info online",
    ],
    howToSteps: [
      {
        title: "Open an image",
        description: "Drop, choose or paste any image your browser can open, including iPhone HEIC photos.",
      },
      {
        title: "Read the specifications",
        description:
          "See the file size, format, dimensions, aspect ratio, megapixels, transparency and print size at 300 DPI.",
      },
      {
        title: "Check the camera data",
        description:
          "The EXIF section lists camera, lens, exposure and date. If the photo contains a GPS location, a warning appears with a button to remove the metadata.",
      },
      {
        title: "Copy the report",
        description: "Click Copy Report to copy all values as plain text.",
      },
    ],
    features: [
      {
        title: "Technical specifications",
        description:
          "File size, format, MIME type, dimensions, aspect ratio, megapixels, color depth, transparency and estimated memory use.",
      },
      {
        title: "Camera EXIF reader",
        description:
          "Shows camera, lens, date taken, exposure time, aperture, ISO, focal length, flash, orientation and editing software when present.",
      },
      {
        title: "GPS location warning",
        description:
          "Displays the coordinates when a photo contains them and offers a one-click way to make a copy without metadata.",
      },
      {
        title: "Print size estimate",
        description: "Shows how large the image prints at 300 DPI, in inches and centimeters.",
      },
      {
        title: "Read-only and local",
        description: "The file is not changed, and all data is read on your device.",
      },
    ],
    faqs: [
      {
        question: "How do I see the EXIF data of a photo?",
        answer:
          "Open the photo here and look at the Camera & EXIF Metadata section. If it says there is no EXIF metadata, the file was saved without it, which is common for screenshots and images downloaded from social media.",
      },
      {
        question: "How can I tell if a photo shows where it was taken?",
        answer:
          "If the photo contains GPS coordinates, the analyzer shows them and displays a warning. Click Remove metadata to create a copy without the location.",
      },
      {
        question: "Which files contain EXIF data?",
        answer:
          "Photos from phones and cameras in JPG and HEIC format usually do. WebP and AVIF files can contain it too, while screenshots and many exported or edited images have little or none.",
      },
      {
        question: "What does the print size at 300 DPI mean?",
        answer:
          "It is the size of a print at 300 dots per inch, a common quality for photo prints. For example, a 3000 × 2000 pixel image prints at about 10 × 6.7 inches.",
      },
      {
        question: "Is the color depth value exact?",
        answer:
          "It is based on the format and on whether the image has transparency (24-bit RGB or 32-bit RGBA). It does not detect 16-bit or HDR images.",
      },
    ],
  },
  "image-color-picker": {
    name: "Image Color Picker",
    shortName: "Color Picker",
    tagline: "Click any point on an image to get its exact color as HEX, RGB, HSL, HSV and CMYK.",
    intro:
      "Image Color Picker finds the exact color of any pixel in a picture. Move the pointer over the image to see a magnified view of the pixels underneath, then click to select a color and copy its code as HEX, RGB, HSL, HSV or CMYK. Colors are read from the full-resolution image, not from the scaled-down preview.",
    seoTitle: "Image Color Picker – Get HEX & RGB from Image",
    seoDescription:
      "Pick colors from any image online for free. Click a pixel to get its HEX, RGB, HSL, HSV and CMYK code, use the zoom loupe for precision, and copy in one click.",
    keywords: [
      "color picker from image",
      "get hex code from image",
      "image color picker",
      "eyedropper tool online",
      "find color in picture",
      "rgb color from image",
      "hex color finder",
    ],
    howToSteps: [
      {
        title: "Open an image",
        description: "Drop, choose or paste an image. A screenshot pasted with Ctrl+V works well.",
      },
      {
        title: "Aim with the magnifier",
        description: "Move the mouse over the preview; a round loupe shows the pixels under the pointer, enlarged.",
      },
      {
        title: "Click to pick the color",
        description: "Click or tap the spot you want. The color appears with its HEX, RGB, HSL, HSV and CMYK values.",
      },
      {
        title: "Copy the code",
        description: "Click Copy next to the format you need. Recent colors are saved below for quick reuse.",
      },
    ],
    features: [
      {
        title: "Magnifier loupe",
        description: "A zoomed 7 × 7 pixel view helps you hit small details, such as a thin line or a single letter.",
      },
      {
        title: "Five color formats",
        description: "Copy HEX, RGB, HSL, HSV or CMYK values with one click each.",
      },
      {
        title: "Color history",
        description: "The last 12 colors you picked are kept as swatches, and clicking one selects it again.",
      },
      {
        title: "Full-resolution sampling",
        description: "Each color is read from the original image pixels, so the value is not affected by the preview size.",
      },
    ],
    faqs: [
      {
        question: "How do I get the HEX code of a color in an image?",
        answer:
          "Open the image, click the color you want, and press Copy next to the HEX value. You can paste it into any design program or CSS file.",
      },
      {
        question: "Can I pick a color from a screenshot?",
        answer:
          "Yes. Take a screenshot, press Ctrl+V on this page to paste it, and click the color you need.",
      },
      {
        question: "Does the color picker work on phones?",
        answer:
          "Yes. Tap the image to select a color. The magnifier appears only with a mouse pointer, so zoom in on the page if you need to hit a very small area.",
      },
      {
        question: "Why do nearby pixels in a photo have slightly different colors?",
        answer:
          "Photos contain noise, gradients and compression effects, so neighboring pixels rarely match exactly. Pick a few points and choose the one that looks right.",
      },
      {
        question: "Why is the CMYK value different from my print software?",
        answer:
          "The CMYK values here are a simple mathematical conversion from RGB. Print software uses color profiles for specific inks and paper, so its numbers can differ.",
      },
    ],
  },
  "image-palette-generator": {
    name: "Image Palette Generator",
    shortName: "Palette",
    tagline: "Extract the main colors of an image as a palette, and copy them as HEX codes, CSS variables or JSON.",
    intro:
      "Image Palette Generator finds the dominant colors in a photo or design and shows them as swatches. You can choose 3, 4, 5, 6 or 8 colors; they are ordered from the color that covers the most area, and very similar shades are merged so each swatch is distinct. Copy the palette as CSS variables or a JSON array, or download it as a PNG swatch sheet.",
    seoTitle: "Color Palette from Image – Extract HEX Codes",
    seoDescription:
      "Generate a color palette from any image for free. Extract 3 to 8 dominant colors, copy HEX codes, CSS variables or JSON, and download a PNG swatch sheet.",
    keywords: [
      "color palette from image",
      "extract colors from image",
      "image palette generator",
      "color scheme from photo",
      "dominant colors in image",
      "palette extractor hex codes",
    ],
    howToSteps: [
      {
        title: "Open an image",
        description: "Drop, choose or paste a photo, illustration, logo or screenshot.",
      },
      {
        title: "Choose the number of colors",
        description: "Click 3, 4, 5, 6 or 8. The swatches update immediately.",
      },
      {
        title: "Copy single colors",
        description: "Click the copy icon on a swatch to copy its HEX code.",
      },
      {
        title: "Export the palette",
        description: "Use Copy CSS or Copy JSON, or download the palette as a PNG swatch sheet.",
      },
    ],
    features: [
      {
        title: "Ordered by coverage",
        description: "The first swatch is the color that covers the largest part of the image.",
      },
      {
        title: "Distinct shades",
        description: "Colors that are nearly identical are merged, so the palette does not repeat the same tone.",
      },
      {
        title: "Ready for developers",
        description: "Export as CSS custom properties (--color-1, --color-2 and so on) or as a JSON array of HEX codes.",
      },
      {
        title: "PNG swatch sheet",
        description: "Download an image of the palette with each HEX code written under its swatch.",
      },
    ],
    faqs: [
      {
        question: "How are the palette colors chosen?",
        answer:
          "The image is sampled at a small size, similar colors are grouped together, and the groups that cover the most area are shown first. Transparent pixels are ignored.",
      },
      {
        question: "Why do I get fewer colors than I selected?",
        answer:
          "Shades that are very close to each other are merged so every swatch is clearly different. An image with only a few distinct colors may return fewer swatches.",
      },
      {
        question: "How do I use the palette in CSS?",
        answer:
          "Click Copy CSS to get a :root block with variables named --color-1, --color-2 and so on, then paste it into your stylesheet.",
      },
      {
        question: "Why is a small accent color missing?",
        answer:
          "The palette favors colors that cover a larger area, so a tiny detail such as a small logo may not appear. Use Image Color Picker to get the exact value of a specific spot.",
      },
    ],
  },
  "add-text-to-image": {
    name: "Add Text to Image",
    shortName: "Add Text",
    tagline: "Write captions or titles on a photo with your choice of font, size, color, outline and background box.",
    intro:
      "Add Text to Image places one or more lines of text on a picture. Drag the text to any spot on the preview, or place it at the top, center or bottom, and style it with seven fonts, bold or italic, alignment, opacity, a drop shadow, an outline and a colored background box. The text is drawn onto the full-resolution image when you download it. You can add up to 10 separate texts, each in its own style, and turn any of them to an angle.",
    seoTitle: "Add Text to Image Online – Free Caption Maker",
    seoDescription:
      "Add text to images online for free. Drag captions anywhere, pick font, size, color, outline, shadow and a background box, then save as JPG, PNG, WebP or AVIF.",
    keywords: [
      "add text to image",
      "add text to photo online",
      "write on picture",
      "put caption on photo",
      "text on image editor",
      "add words to picture",
    ],
    howToSteps: [
      {
        title: "Open your image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Type your text",
        description: "Enter the text in the box. Press Enter to start a new line.",
      },
      {
        title: "Style and position it",
        description:
          "Choose the font, size (12 to 240 px), color, opacity and alignment. Drag the text on the preview, or choose Top, Center, Bottom or Custom Y%.",
      },
      {
        title: "Download",
        description: "Keep the original format or choose JPG, PNG, WebP or AVIF, then click Download.",
      },
    ],
    features: [
      {
        title: "Drag to place",
        description: "Move the text directly on the preview to put it exactly where you want it.",
      },
      {
        title: "Seven fonts",
        description: "Inter, Arial, Helvetica, Georgia, Times New Roman, Courier New and Impact, with bold and italic options.",
      },
      {
        title: "Readable on any photo",
        description: "Add a drop shadow, an outline from 1 to 20 px, or a background box with its own color and opacity.",
      },
      {
        title: "Multi-line text",
        description: "Write several lines and align them left, center or right.",
      },
    ],
    faqs: [
      {
        question: "How do I make text readable on a busy photo?",
        answer:
          "Turn on Outline and choose a color that contrasts with the text, or enable Background box to put a solid or semi-transparent box behind it. A drop shadow also helps on bright areas.",
      },
      {
        question: "Can I add more than one text block?",
        answer:
          "Yes. Click Add text for each new text, up to 10. Each one has its own font, size, color, position and rotation; choose it in the list or drag it on the preview to edit it.",
      },
      {
        question: "Which fonts can I use?",
        answer:
          "You can choose from seven fonts. Most of them are system fonts, so if one is not installed on your device, the browser uses a similar font instead.",
      },
      {
        question: "Will the text look sharp in the downloaded image?",
        answer:
          "Yes. The text is drawn at the full resolution of your image. If you save as JPG, use a high quality setting to keep the letter edges clean.",
      },
    ],
  },
  "watermark-image": {
    name: "Watermark Image",
    shortName: "Watermark",
    tagline: "Protect your photos with a text or logo watermark, placed in one spot or repeated across the whole image.",
    intro:
      "Watermark Image adds a copyright notice, website name or logo on top of a photo. Place a text or logo watermark at one of nine positions and set its size and opacity, or repeat the text across the entire image, which is much harder to crop out. Logos can be PNG, WebP, JPG or SVG files; a logo with a transparent background looks best. Add more photos to give them all the same watermark and download them together as a ZIP.",
    seoTitle: "Watermark Image Online – Add Text or Logo",
    seoDescription:
      "Add a watermark to photos online for free. Use text or your logo, choose from nine positions, set opacity and rotation, or tile the text across the whole image.",
    keywords: [
      "watermark image",
      "add watermark to photo",
      "add logo to photo",
      "watermark photos online free",
      "copyright watermark",
      "tiled watermark",
      "transparent watermark",
    ],
    howToSteps: [
      {
        title: "Open your photo",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Choose text or logo",
        description:
          "Select Text Watermark and type your text, or select Image Logo and choose a PNG, WebP, JPG or SVG file.",
      },
      {
        title: "Place and style it",
        description:
          "Click a position in the 3 × 3 grid, then set the opacity and size. For text, you can also set the color and rotation, or turn on Repeat Across Image.",
      },
      {
        title: "Download",
        description: "Keep the original format or choose another one, then click Download. For more photos, add them under More photos and download them all as a ZIP.",
      },
    ],
    features: [
      {
        title: "Text or logo",
        description: "Use a copyright line or website address, or upload your own logo image.",
      },
      {
        title: "Nine positions",
        description: "Corners, edges or center, with a margin that adapts to the image size.",
      },
      {
        title: "Tiled text pattern",
        description: "Repeat your text across the whole photo at the angle you choose.",
      },
      {
        title: "Opacity, size and rotation",
        description: "Opacity from 10% to 100%, text size from 14 to 140 px, logo width from 5% to 60% of the image, and text rotation from -90° to 90°.",
      },
    ],
    faqs: [
      {
        question: "How do I add my logo as a watermark?",
        answer:
          "Choose Image Logo, click Choose Logo and select your file. Set the logo size as a percentage of the image width, pick a position, and lower the opacity so the photo stays visible.",
      },
      {
        question: "What opacity should a watermark have?",
        answer:
          "Around 30% to 50% is visible without hiding the photo. Use a higher value if the watermark must be easy to read.",
      },
      {
        question: "What is a tiled watermark?",
        answer:
          "Repeat Across Image prints your text many times over the whole photo. It is much harder to remove by cropping than a single mark in a corner. It is available for text watermarks.",
      },
      {
        question: "Why does my logo have a white box around it?",
        answer:
          "The logo file has a solid background. Use a PNG, WebP or SVG with a transparent background, or remove the background first with Remove Background.",
      },
      {
        question: "Can a watermark stop people from copying my photo?",
        answer:
          "A watermark makes copying less attractive and shows who owns the image, but it cannot fully prevent copying. Large, central or tiled marks are harder to remove than a small corner mark.",
      },
    ],
  },
  "add-border-to-image": {
    name: "Add Border to Image",
    shortName: "Add Border",
    tagline: "Add a solid color border or frame around a photo, outside the image or over its edges.",
    intro:
      "Add Border to Image draws a colored frame around a picture. In Outside mode the canvas grows, so the whole photo stays visible inside the border; in Inside mode the border is drawn over the edges and the image keeps its original size. You can set the width from 1 to 100 pixels, any color, and an opacity level.",
    seoTitle: "Add Border to Image Online – Free Photo Frame",
    seoDescription:
      "Add a border to images online for free. Choose a color, a width from 1 to 100 px and the opacity, and place it outside the photo or over its edges. No upload.",
    keywords: [
      "add border to image",
      "add frame to photo",
      "image border online",
      "put a border around a picture",
      "white border for instagram",
      "photo outline",
    ],
    howToSteps: [
      {
        title: "Open your image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Choose the border mode",
        description: "Outside (Expand Canvas) adds the border around the photo. Inside (Preserve Size) draws it over the edges.",
      },
      {
        title: "Set width, color and opacity",
        description: "Drag the width slider from 1 to 100 px, pick any color, and lower the opacity for a softer frame.",
      },
      {
        title: "Download",
        description: "Keep the original format or choose JPG, PNG, WebP or AVIF, then click Download.",
      },
    ],
    features: [
      {
        title: "Outside or inside",
        description: "Add space around the photo, or keep the exact original dimensions.",
      },
      {
        title: "Any width and color",
        description: "From a thin 1 px line to a wide 100 px frame, in any color.",
      },
      {
        title: "Adjustable opacity",
        description: "Make the border semi-transparent for a lighter effect.",
      },
      {
        title: "Keeps your format",
        description: "The bordered image is saved in the same format as the original unless you choose another one.",
      },
    ],
    faqs: [
      {
        question: "Will adding a border change the image size?",
        answer:
          "In Outside mode the border width is added to every side, so a 1000 × 800 image with a 20 px border becomes 1040 × 840. Inside mode keeps the size and covers the outer edge of the photo.",
      },
      {
        question: "How do I add a white border for Instagram?",
        answer:
          "Crop the photo to 1:1 first, then add a white border in Outside mode. The result stays square because the same width is added to every side.",
      },
      {
        question: "Can I make a border with rounded corners?",
        answer:
          "The border itself is rectangular. For a rounded look, add the border first and then open the result in Round Image Corners.",
      },
      {
        question: "What does the border opacity do?",
        answer:
          "Lower opacity makes the border see-through. In Inside mode the photo shows through it; in Outside mode the border area becomes partly transparent in PNG, WebP and AVIF, and blends with white in JPG.",
      },
    ],
  },
  "round-image": {
    name: "Round Image Corners",
    shortName: "Round Corners",
    tagline: "Round the corners of an image or cut it into a circle, with a transparent background in PNG.",
    intro:
      "Round Image Corners gives a picture soft rounded corners or turns it into a circle for a profile picture or app icon. Choose the Small, Medium or Large preset, set an exact radius with the slider, or click Make Circle Avatar. The result is saved as PNG by default, so the cut-away corners stay transparent.",
    seoTitle: "Round Image Corners Online – Circle Crop Too",
    seoDescription:
      "Round image corners online for free or cut a photo into a circle. Set the corner radius, keep a transparent background as PNG, or pick a fill color for JPG.",
    keywords: [
      "round image corners",
      "rounded corners image online",
      "make image circle",
      "circle profile picture maker",
      "round profile picture",
      "rounded corner png",
    ],
    howToSteps: [
      {
        title: "Open your image",
        description: "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC image.",
      },
      {
        title: "Choose the shape",
        description: "Click Make Circle Avatar, choose Small, Medium or Large corners, or drag the radius slider.",
      },
      {
        title: "Choose the format",
        description:
          "PNG is selected by default. If you choose JPG, pick white, black or a custom color for the corners.",
      },
      {
        title: "Download",
        description: "Click Download to save the rounded image, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Presets and exact radius",
        description: "Small, Medium and Large presets, or any radius from 0 up to half of the shorter side.",
      },
      {
        title: "Circle avatar",
        description: "Turns the image into a circle in one click, ready for profile pictures.",
      },
      {
        title: "Transparent corners",
        description: "PNG, WebP and AVIF keep the area outside the curve transparent.",
      },
      {
        title: "Fill color for JPG",
        description: "When you save as JPG, the corners are filled with white, black or a color you choose.",
      },
    ],
    faqs: [
      {
        question: "How do I make a round profile picture?",
        answer:
          "Click Make Circle Avatar. The circle uses the shorter side of the image and is centered, so for a non-square photo, crop it to 1:1 first to center the face and avoid empty space at the sides.",
      },
      {
        question: "Why are my corners white or black instead of transparent?",
        answer: "JPG cannot store transparency. Choose PNG, WebP or AVIF to keep the corners transparent.",
      },
      {
        question: "What do the Small, Medium and Large presets mean?",
        answer:
          "The largest possible radius is half of the shorter side of the image. Small, Medium and Large use 10%, 25% and 50% of that maximum.",
      },
      {
        question: "Why is my rounded image file so large?",
        answer:
          "PNG is lossless, so a full-size camera photo can create a big file. Resize the photo first, or save as WebP, which also keeps transparency and is much smaller.",
      },
    ],
  },
  "favicon-generator": {
    name: "Favicon Generator",
    shortName: "Favicon",
    tagline: "Create favicon.ico, an Apple touch icon, Android icons and a web manifest from one image, in a single ZIP.",
    intro:
      "Favicon Generator turns a logo or image into the set of icon files a website needs. It crops the image to a centered square and creates favicon.ico (with 16, 32 and 48 pixel sizes), PNG icons from 16 to 512 pixels, a 180 × 180 apple-touch-icon.png and a site.webmanifest file, all in one ZIP. The page also shows the HTML link tags to paste into the head section of your site.",
    seoTitle: "Favicon Generator – ICO, PNG & Apple Touch Icon",
    seoDescription:
      "Free favicon generator. Upload a PNG, JPG or SVG logo and get favicon.ico, PNG icons from 16 to 512 px, an Apple touch icon and a web manifest in one ZIP file.",
    keywords: [
      "favicon generator",
      "favicon maker",
      "create favicon ico",
      "png to ico",
      "apple touch icon generator",
      "favicon from image",
      "website icon generator",
    ],
    howToSteps: [
      {
        title: "Upload your logo",
        description:
          "Drop or choose a PNG, JPG, SVG or HEIC image. A square image of at least 512 × 512 pixels gives the best result.",
      },
      {
        title: "Make sure it is centered",
        description:
          "Icons are cut from the center of the image. If your logo is off-center or the image is not square, crop it to 1:1 first with Crop Image.",
      },
      {
        title: "Download the favicon package",
        description: "Click Download Favicon Package (.ZIP) to get all icon files and the manifest.",
      },
      {
        title: "Add it to your website",
        description:
          "Upload the files to the root folder of your site, then click Copy Code and paste the HTML tags into the head section of your pages.",
      },
    ],
    features: [
      {
        title: "Multi-size favicon.ico",
        description: "One ICO file containing 16 × 16, 32 × 32 and 48 × 48 icons for browser tabs and bookmarks.",
      },
      {
        title: "PNG icons for every device",
        description: "PNG files at 16, 32, 48, 64, 128, 192 and 512 pixels, plus a 180 × 180 apple-touch-icon.png.",
      },
      {
        title: "Web app manifest",
        description: "A site.webmanifest file that points to the 192 and 512 pixel icons for Android and installable web apps.",
      },
      {
        title: "Clear small sizes",
        description: "Icons are reduced in several steps from the full image, which keeps the 16 and 32 pixel versions cleaner.",
      },
      {
        title: "Ready-to-paste HTML",
        description: "Copy the link tags for the icons and the manifest with one click.",
      },
    ],
    faqs: [
      {
        question: "What size should my favicon image be?",
        answer:
          "Use a square image of at least 512 × 512 pixels so the largest icon stays sharp. Simple shapes and strong colors stay recognizable at 16 × 16.",
      },
      {
        question: "What files are in the ZIP?",
        answer:
          "favicon.ico, favicon-16x16.png to favicon-512x512.png (16, 32, 48, 64, 128, 192 and 512), apple-touch-icon.png at 180 × 180, and site.webmanifest.",
      },
      {
        question: "Where do I put the favicon files?",
        answer:
          "Upload them to the root folder of your website, the same place as your home page. Then paste the HTML tags shown on this page into the head section of every page.",
      },
      {
        question: "Why is part of my logo cut off?",
        answer:
          "The tool takes the largest centered square from your image. If the logo is wide or not centered, crop it to a square with some space around it before you generate the icons.",
      },
      {
        question: "Can I use an SVG logo?",
        answer:
          "Yes. The SVG is drawn as an image and saved as PNG and ICO files. The ZIP does not include an SVG favicon.",
      },
      {
        question: "Do I need to edit the manifest file?",
        answer:
          "Yes. site.webmanifest uses the placeholder name App and dark theme colors. Open it in a text editor and change name, short_name and the colors to match your site.",
      },
    ],
  },
  "image-to-base64": {
    name: "Image to Base64",
    shortName: "Image → Base64",
    tagline: "Convert an image file to a Base64 string you can copy, with ready-made HTML and CSS snippets.",
    intro:
      "Image to Base64 encodes an image file as Base64 text, so it can be stored or sent as plain text, for example inside JSON, an HTML page or a CSS file. The string is created from the file's original bytes, so the image is not compressed again or changed. The tool shows the character count and also gives you an HTML img tag and a CSS background-image rule that contain the full image.",
    seoTitle: "Image to Base64 Converter – Copy Base64 String",
    seoDescription:
      "Convert images to Base64 online for free. Encode the original JPG, PNG, WebP, GIF or SVG bytes and copy the string, an HTML img tag or a CSS rule in one click.",
    keywords: [
      "image to base64",
      "convert image to base64",
      "base64 encode image",
      "png to base64",
      "jpg to base64",
      "svg to base64",
      "base64 image string",
    ],
    howToSteps: [
      {
        title: "Open an image",
        description: "Drop, choose or paste any image file. Small images such as icons work best.",
      },
      {
        title: "Get the Base64 string",
        description: "The string appears right away, with its length in characters and its approximate size.",
      },
      {
        title: "Copy what you need",
        description: "Click Copy Base64 for the bare string, or use Copy HTML or Copy CSS for a ready-made snippet.",
      },
      {
        title: "Paste it into your code",
        description: "Paste the string into your JSON, HTML, CSS or script.",
      },
    ],
    features: [
      {
        title: "Byte-exact encoding",
        description: "The original file is encoded as it is, with no re-compression or quality change.",
      },
      {
        title: "Size information",
        description: "See the number of characters and the approximate size of the string before you use it.",
      },
      {
        title: "HTML and CSS snippets",
        description: "Copy an img tag or a background-image rule with the complete data URI included.",
      },
      {
        title: "Encoded locally",
        description: "The file is read and encoded in your browser and is never uploaded.",
      },
    ],
    faqs: [
      {
        question: "What is Base64 used for with images?",
        answer:
          "Base64 turns binary image data into plain text characters. Developers use it to place small images directly in HTML, CSS, JSON or email templates, so no separate image file has to be loaded.",
      },
      {
        question: "Why is the Base64 string larger than the image file?",
        answer:
          "Base64 uses 4 text characters for every 3 bytes, so the result is about 33% larger. A 30 KB image becomes roughly 40 KB of text.",
      },
      {
        question: "What is the difference between Base64 and a data URI?",
        answer:
          "Base64 is only the encoded text. A data URI adds a prefix such as data:image/png;base64, so browsers know the file type. This tool gives the bare string; Image to Data URI gives the full version.",
      },
      {
        question: "Should I convert large images to Base64?",
        answer:
          "Usually not. Base64 works best for small images such as icons. Large photos make your HTML or CSS much heavier, and the browser cannot cache the image as a separate file.",
      },
      {
        question: "Is my image changed during encoding?",
        answer:
          "No, the original bytes are encoded. The only exception is iPhone HEIC photos, which are converted to PNG first because most browsers cannot display HEIC.",
      },
    ],
  },
  "image-to-data-uri": {
    name: "Image to Data URI",
    shortName: "Data URI",
    tagline: "Turn an image into a complete data URI, ready to paste into an HTML src attribute or a CSS url() value.",
    intro:
      "Image to Data URI converts an image file into a data URI: one line of text that contains both the file type and the Base64-encoded image. You can paste it directly into an img src attribute or a CSS url() value, and the image displays without a separate file. The MIME type in the prefix is taken from your file, and the image bytes are not changed.",
    seoTitle: "Image to Data URI Converter – HTML & CSS Ready",
    seoDescription:
      "Convert an image to a data URI online for free. Get a data:image Base64 string with the correct MIME type and copy it as an HTML img tag or CSS background rule.",
    keywords: [
      "image to data uri",
      "data uri generator",
      "convert image to data url",
      "base64 data uri",
      "inline image in css",
      "embed image in html",
      "data url image",
    ],
    howToSteps: [
      {
        title: "Open an image",
        description: "Drop, choose or paste any image file, such as an icon, logo or small graphic.",
      },
      {
        title: "Get the data URI",
        description: "The complete data URI, starting with data:image/, appears with its length and approximate size.",
      },
      {
        title: "Copy it",
        description: "Click Copy Data URI, or use Copy HTML or Copy CSS for a ready-made snippet.",
      },
      {
        title: "Paste it into your page",
        description: "Use it anywhere a normal image URL works, such as an img tag or a CSS background.",
      },
    ],
    features: [
      {
        title: "Correct MIME type",
        description: "The prefix matches your file, for example image/png, image/jpeg or image/svg+xml.",
      },
      {
        title: "Original bytes",
        description: "The file is encoded as it is, so quality and size are not changed by re-compression.",
      },
      {
        title: "Copy-ready snippets",
        description: "Get a full img tag or a background-image rule with the data URI already inside.",
      },
      {
        title: "Private",
        description: "The data URI is created in your browser, so the image is not uploaded.",
      },
    ],
    faqs: [
      {
        question: "What is a data URI?",
        answer:
          "A data URI is a link that contains the file itself instead of pointing to it. For images it starts with data:image/png;base64, or a similar prefix, and browsers display it like a normal image URL.",
      },
      {
        question: "How do I use a data URI in CSS?",
        answer:
          "Click Copy CSS to get a background-image rule with the full URI inside url(), and paste it into your stylesheet.",
      },
      {
        question: "When should I avoid data URIs?",
        answer:
          "Avoid them for large images and for images used on many pages. The encoded text is about one third larger than the file, and the browser cannot cache it separately.",
      },
      {
        question: "Do data URI images work in emails?",
        answer:
          "Support varies. Many email programs, including some webmail services, do not show data URI images, so test your email or use an image hosted online.",
      },
      {
        question: "Which image types are supported?",
        answer:
          "Any image your browser can open, such as JPG, PNG, GIF, WebP, AVIF and SVG. iPhone HEIC photos are converted to PNG first, so their data URI uses image/png.",
      },
    ],
  },
  "base64-to-image": {
    name: "Base64 to Image",
    shortName: "Base64 → Image",
    tagline: "Paste a Base64 string or data URI to preview the image and download it as PNG, JPG or WebP.",
    intro:
      "Base64 to Image decodes Base64 text back into a picture you can see and save. You can paste a bare Base64 string, a full data URI, or a CSS url() or HTML src snippet that contains one; URL-safe Base64 and line breaks are handled automatically. The tool detects whether the data is PNG, JPEG, GIF, WebP, SVG, BMP or AVIF, and shows the decoded image with its dimensions.",
    seoTitle: "Base64 to Image Decoder – Preview & Download",
    seoDescription:
      "Decode Base64 to an image online for free. Paste a Base64 string, data URI or CSS or HTML snippet, preview the picture, and download it as PNG, JPG or WebP.",
    keywords: [
      "base64 to image",
      "decode base64 image",
      "base64 to png",
      "base64 to jpg",
      "data uri to image",
      "convert base64 string to image",
      "base64 image viewer",
    ],
    howToSteps: [
      {
        title: "Paste the Base64 data",
        description: "Paste into the text box, click Paste, or load a .txt file that contains the string.",
      },
      {
        title: "Check the preview",
        description: "The image is decoded automatically and shown with its width and height. An error message appears if the text is not valid.",
      },
      {
        title: "Choose an export format",
        description: "Select PNG, JPG or WebP.",
      },
      {
        title: "Download the image",
        description: "Click Download Decoded Image to save it to your device.",
      },
    ],
    features: [
      {
        title: "Accepts many input shapes",
        description:
          "Bare Base64, data URIs, CSS url() and HTML src snippets, URL-safe Base64, and text broken over several lines.",
      },
      {
        title: "Automatic format detection",
        description: "Recognizes PNG, JPEG, GIF, WebP, SVG, BMP and AVIF from the data itself, even if the prefix is missing or wrong.",
      },
      {
        title: "Instant preview",
        description: "See the decoded image and its dimensions as soon as you paste.",
      },
      {
        title: "Three export formats",
        description: "Save the result as PNG, JPG or WebP.",
      },
    ],
    faqs: [
      {
        question: "What kind of Base64 text can I paste?",
        answer:
          "A bare Base64 string, a data URI such as data:image/png;base64,..., or a CSS or HTML snippet that contains one. Spaces, line breaks and URL-safe characters are cleaned up automatically.",
      },
      {
        question: "Why do I get an error?",
        answer:
          "The text is often cut off when it is copied. Make sure you copied the whole string, including the end, which may contain = signs.",
      },
      {
        question: "Is the downloaded file identical to the original?",
        answer:
          "The image is decoded and saved again in the format you choose. PNG keeps every pixel, while JPG and WebP are compressed again. Animated GIFs become a single still image, and SVG graphics are saved as pixel images.",
      },
      {
        question: "How does the tool know which image type it is?",
        answer:
          "Each format starts with a known signature, for example iVBORw0KGgo for PNG or /9j/ for JPEG. The tool reads these first characters to decode the image correctly.",
      },
      {
        question: "Is my Base64 data sent to a server?",
        answer: "No. The text is decoded in your browser and the image is created on your device.",
      },
    ],
  },
  "svg-to-png": {
    name: "SVG to PNG",
    shortName: "SVG → PNG",
    tagline: "Convert SVG vector files to sharp PNG images at 1x, 2x, 4x or 8x size, with transparency kept.",
    intro:
      "SVG to PNG turns a vector graphic, such as a logo or icon, into a PNG image for places that do not accept SVG files. Choose 1x, 2x, 4x or 8x the SVG's own size; because the vector is drawn again at that size, a larger scale gives a sharper image instead of a blurry one. Transparent backgrounds stay transparent in the PNG. When you convert several SVGs at once, every file can come out at the same width or height.",
    seoTitle: "SVG to PNG Converter – High Resolution, Transparent",
    seoDescription:
      "Convert SVG to PNG online for free. Export at 1x, 2x, 4x or 8x for sharp, high-resolution images with a transparent background. Converted in your browser.",
    keywords: [
      "svg to png",
      "convert svg to png",
      "svg to png high resolution",
      "svg to png transparent",
      "export svg as png",
      "svg converter",
    ],
    howToSteps: [
      {
        title: "Open an SVG file",
        description: "Drop an .svg file on the upload box or click to choose one.",
      },
      {
        title: "Choose the scale",
        description: "Select 1x, 2x, 4x or 8x. The output width and height in pixels are shown below the buttons.",
      },
      {
        title: "Download the PNG",
        description: "Click Download PNG to save the image, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Sharp at every scale",
        description: "The vector is rendered again at the chosen size, so lines and text stay crisp.",
      },
      {
        title: "Transparent background",
        description: "Areas without fill in the SVG stay transparent in the PNG.",
      },
      {
        title: "Output size preview",
        description: "See the exact pixel dimensions for each scale before you download.",
      },
      {
        title: "Lossless PNG",
        description: "The rendered image is saved as PNG with no compression loss.",
      },
    ],
    faqs: [
      {
        question: "How do I get a high-resolution PNG from an SVG?",
        answer:
          "Choose 4x or 8x. A 256 × 256 SVG becomes 1024 × 1024 at 4x or 2048 × 2048 at 8x, and stays sharp because it is drawn again at that size.",
      },
      {
        question: "Why is the output size not what I expected?",
        answer:
          "The 1x size comes from the width and height set in the SVG file. If the SVG has only a viewBox and no width or height, the browser may use a default size; add width and height attributes to control it.",
      },
      {
        question: "Why are fonts or pictures missing in my PNG?",
        answer:
          "When an SVG is drawn as an image, browsers do not load external files it links to, such as web fonts or linked pictures. Convert text to outlines and embed images in the SVG before converting.",
      },
      {
        question: "Will the PNG keep the transparent background?",
        answer: "Yes. Any area of the SVG without a fill or background stays transparent.",
      },
      {
        question: "Can I convert SVG to JPG?",
        answer:
          "This tool saves PNG only. To get a JPG, convert to PNG first and then open the PNG in PNG to JPG, where you can also choose a background color.",
      },
    ],
  },
  "svg-to-jpg": {
    "name": "SVG to JPG",
    "shortName": "SVG → JPG",
    "tagline": "Turn SVG graphics into JPG images at any scale, with the background color you choose. The conversion runs on your device.",
    "intro": "SVG graphics stay sharp at any size, but many apps, social networks and upload forms accept only regular images. SVG to JPG redraws the SVG at the scale you choose, from 1x to 8x, and saves it as a JPG. JPG has no transparency, so transparent areas are filled with white or a color you pick. The conversion happens inside your browser, so the file never leaves your device. When you convert several SVGs at once, every file can come out at the same width or height.",
    "seoTitle": "SVG to JPG Converter – Any Size, Free",
    "seoDescription": "Convert SVG graphics to JPG in your browser at 1x to 8x scale, with your choice of background color. Free and nothing is uploaded.",
    "keywords": [
      "svg to jpg",
      "convert svg to jpg",
      "svg to jpeg",
      "svg to jpg converter",
      "svg to image"
    ],
    "howToSteps": [
      {
        "title": "Add your SVG",
        "description": "Drop, choose or paste an .svg file."
      },
      {
        "title": "Choose scale and background",
        "description": "Pick 1x, 2x, 4x or 8x, and the color that fills transparent areas."
      },
      {
        "title": "Download the JPG",
        "description": "Save the JPG and use it anywhere."
      }
    ],
    "features": [
      {
        "title": "Sharp at any size",
        "description": "The SVG is redrawn at the chosen scale, so edges stay crisp."
      },
      {
        "title": "Background color you choose",
        "description": "Transparent areas are filled with white or any color."
      },
      {
        "title": "Opens everywhere",
        "description": "JPG works in every app, social network and upload form."
      },
      {
        "title": "Private conversion",
        "description": "The file is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "SVG to JPG or SVG to PNG?",
        "answer": "Choose PNG for logos and icons, to keep transparency and perfectly flat colors. Choose JPG when a site or form asks for JPG, or for illustrations with gradients."
      },
      {
        "question": "Which scale should I use?",
        "answer": "2x suits most screens. Use 4x or 8x for print or large displays."
      },
      {
        "question": "Why does my SVG look different?",
        "answer": "SVGs that load fonts or images from the web may not draw those parts. Convert text to outlines in your design tool first."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. Your browser draws the SVG on your device."
      }
    ]
  },
  "svg-to-webp": {
    "name": "SVG to WebP",
    "shortName": "SVG → WebP",
    "tagline": "Turn SVG graphics into small WebP images at any scale, transparency included. The conversion runs on your device.",
    "intro": "Sometimes a website, app or email builder needs a regular image instead of an SVG. SVG to WebP redraws the SVG at the scale you choose, from 1x to 8x, and saves it as WebP, a small format that every current browser shows and that keeps transparency. The conversion happens inside your browser, so the file never leaves your device. When you convert several SVGs at once, every file can come out at the same width or height.",
    "seoTitle": "SVG to WebP Converter – Small Files, Transparency Kept",
    "seoDescription": "Convert SVG graphics to WebP in your browser at 1x to 8x scale, with transparency kept. Free and nothing is uploaded.",
    "keywords": [
      "svg to webp",
      "convert svg to webp",
      "svg to webp converter",
      "svg to image",
      "transparent webp"
    ],
    "howToSteps": [
      {
        "title": "Add your SVG",
        "description": "Drop, choose or paste an .svg file."
      },
      {
        "title": "Choose scale and quality",
        "description": "Pick 1x, 2x, 4x or 8x, and the WebP quality."
      },
      {
        "title": "Download the WebP",
        "description": "Save the WebP and use it on your site or in your app."
      }
    ],
    "features": [
      {
        "title": "Sharp at any size",
        "description": "The SVG is redrawn at the chosen scale, so edges stay crisp."
      },
      {
        "title": "Transparency kept",
        "description": "Transparent areas stay transparent in the WebP."
      },
      {
        "title": "Small files",
        "description": "WebP is usually much smaller than PNG for the same image."
      },
      {
        "title": "Private conversion",
        "description": "The file is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why not just use the SVG?",
        "answer": "Keep the SVG where it's supported. Use WebP where only regular images are allowed, such as some apps, email builders and image uploads."
      },
      {
        "question": "Which scale should I use?",
        "answer": "2x suits most screens. Use 4x or 8x for large displays."
      },
      {
        "question": "Why does my SVG look different?",
        "answer": "SVGs that load fonts or images from the web may not draw those parts. Convert text to outlines in your design tool first."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. Your browser draws the SVG on your device."
      }
    ]
  },
  "photo-filters": {
    name: "Photo Filters & Effects",
    shortName: "Filters",
    tagline: "Apply ready-made looks such as Vintage, Noir or Cinematic, then adjust brightness, contrast, color and vignette.",
    intro:
      "Photo Filters & Effects changes the look and mood of a photo. Start with one of eight presets, such as Cinematic, Vintage 70s, Moody Noir or Sunset Warm, and then adjust brightness, contrast, saturation, sepia, black and white, hue, clarity, vignette and soft blur with sliders. A split view lets you compare the edited photo with the original before you download it as PNG, JPG or WebP. Warmth and Tint correct a yellow, blue or green cast, and a strength slider tones any preset down.",
    seoTitle: "Photo Filters Online – Free Effects & Presets",
    seoDescription:
      "Apply photo filters online for free. Try Vintage, Noir, Cinematic and more, adjust brightness, contrast, saturation and vignette, and compare before and after.",
    keywords: [
      "photo filters online",
      "add filter to photo",
      "black and white photo converter",
      "vintage photo filter",
      "sepia filter online",
      "adjust brightness and contrast online",
      "vignette effect",
    ],
    howToSteps: [
      {
        title: "Upload a photo",
        description: "Drop, choose or paste a JPG, PNG or WebP image.",
      },
      {
        title: "Choose a preset",
        description:
          "Try Cinematic, Vintage 70s, Cyberpunk, Moody Noir, Sunset Warm, Cool Fade, Dramatic HDR or Negative. Original removes all effects. Lower Preset strength for a subtler look.",
      },
      {
        title: "Fine-tune with sliders",
        description:
          "Adjust brightness, contrast, saturation, sepia, monochrome, hue shift, clarity, vignette and soft focus until the photo looks right. Warmth and Tint fix a colour cast.",
      },
      {
        title: "Compare and download",
        description: "Use Compare Split View to check the before and after, then download as PNG, WebP or JPG, or copy the image.",
      },
    ],
    features: [
      {
        title: "Eight one-click presets",
        description: "Ready-made looks from warm vintage tones to high-contrast black and white.",
      },
      {
        title: "Eleven adjustment sliders",
        description: "Brightness, contrast and saturation up to 200%, plus warmth, tint, sepia, monochrome, hue, clarity, vignette and blur.",
      },
      {
        title: "Before and after view",
        description: "Drag the split line across the photo to compare the original and the edited version, on desktop or touch screens.",
      },
      {
        title: "Full-resolution export",
        description: "The effects are applied to the full-size photo when you download it.",
      },
    ],
    faqs: [
      {
        question: "How do I make a photo black and white?",
        answer:
          "Click the Moody Noir preset for a high-contrast look, or set the Monochrome (B&W) slider to 100% and adjust brightness and contrast yourself.",
      },
      {
        question: "Can I undo a filter?",
        answer:
          "Yes. Click Reset to return to the original look at any time. Your original file is never changed.",
      },
      {
        question: "Does applying a filter lower the resolution?",
        answer:
          "No. The download has the same width and height as your original photo.",
      },
      {
        question: "Which download format should I choose?",
        answer:
          "JPG and WebP are saved at 95% quality and are much smaller for photos. PNG keeps every pixel but creates large files for photos.",
      },
      {
        question: "Can I use filters on iPhone HEIC photos?",
        answer:
          "This tool does not open HEIC files. Convert the photo to JPG first with the Universal Image Converter, then open the JPG here.",
      },
    ],
  },
  "meme-generator": {
    name: "Meme Generator",
    shortName: "Meme Maker",
    tagline: "Make a meme from your own photo or a starter template, with bold captions at the top, middle and bottom.",
    intro:
      "Meme Generator adds classic meme captions to a picture. Upload your own image or start from one of eight simple built-in templates, then type the top, middle and bottom captions; long lines wrap automatically to fit the width. Choose the font (Impact by default), size, text and outline colors, alignment and uppercase, and download the meme as PNG, JPG or WebP without any watermark. Choose Caption bars for the modern style: black captions in white bars above and below the picture, so nothing is covered.",
    seoTitle: "Meme Generator – Add Captions to Any Image",
    seoDescription:
      "Make memes online for free. Add top, middle and bottom captions to your photo or a template, choose font, size and outline, and download with no watermark.",
    keywords: [
      "meme generator",
      "meme maker",
      "make a meme",
      "add meme text to image",
      "impact font meme",
      "meme generator no watermark",
      "custom meme from photo",
    ],
    howToSteps: [
      {
        title: "Choose a picture",
        description: "Upload or paste a JPG, PNG or WebP image, or click one of the quick templates.",
      },
      {
        title: "Write the captions",
        description: "Type the top and bottom captions, and add a middle caption if you need one.",
      },
      {
        title: "Style the text",
        description: "Pick the font, size, text color, outline color and width, alignment, and whether to use uppercase.",
      },
      {
        title: "Download or copy",
        description: "Download the meme as PNG, WebP or JPG, or copy it to the clipboard to paste into a chat.",
      },
    ],
    features: [
      {
        title: "Three caption areas",
        description: "Top, middle and bottom captions, with automatic line wrapping for long text.",
      },
      {
        title: "Classic meme style",
        description: "White Impact text with a black outline by default, plus Arial, Comic Sans, Montserrat and Times fonts.",
      },
      {
        title: "Text scales with the image",
        description: "The font size is relative to the image height, so captions look the same on small and large pictures.",
      },
      {
        title: "No watermark",
        description: "Your meme is saved exactly as you see it, without any added logo.",
      },
    ],
    faqs: [
      {
        question: "Does the meme have a watermark?",
        answer: "No. The downloaded image contains only your picture and your captions.",
      },
      {
        question: "What font do memes usually use?",
        answer:
          "The classic meme style is Impact in white with a black outline, which is the default here. If a font is not installed on your device, the browser uses a similar one.",
      },
      {
        question: "Can I use my own picture?",
        answer: "Yes. Upload a JPG, PNG or WebP image, or paste one from the clipboard with Ctrl+V.",
      },
      {
        question: "My caption covers too much of the picture. What can I do?",
        answer:
          "Choose Caption bars to put the top and bottom captions above and below the picture instead of on it. Or lower the font size, or move part of the text to another caption; long captions wrap onto several lines automatically.",
      },
      {
        question: "Can I make memes on my phone?",
        answer:
          "Yes. The meme generator works in mobile browsers; type your captions and use the download button to save the image.",
      },
    ],
  },
  "split-image": {
    name: "Image Splitter & Grid Cutter",
    shortName: "Split Grid",
    tagline: "Cut one image into a grid of tiles, such as a 3×3 Instagram grid or a panorama carousel, and download a ZIP.",
    intro:
      "Image Splitter & Grid Cutter divides a picture into rows and columns of separate image files. Use the Instagram 3×3 preset for a profile grid, Panorama 3×1 or Carousel 2×1 for swipeable posts, 2×2 for four equal parts, or set your own grid of up to 12 rows and 12 columns. All tiles download together as numbered PNG files in a ZIP, or you can click a single tile to save only that one. Instagram now shows the profile grid in 3:4, so the Instagram 3×3 grid (3:4) preset cuts tiles in that shape, and grid tiles are numbered in the order to post them.",
    seoTitle: "Split Image into Grid – Instagram 3×3 & Panorama",
    seoDescription:
      "Split an image into a grid online for free. Make a 3x3 Instagram grid, panorama carousel slices or a custom grid up to 12x12, and download all tiles as a ZIP.",
    keywords: [
      "split image into grid",
      "image splitter",
      "instagram grid maker",
      "split panorama for instagram carousel",
      "cut image into pieces",
      "3x3 grid photo",
      "split image into tiles",
    ],
    howToSteps: [
      {
        title: "Upload your image",
        description: "Drop, choose or paste a JPG, PNG or WebP image.",
      },
      {
        title: "Choose the grid",
        description:
          "Pick Instagram 3×3 Grid, Panorama 3×1, Carousel 2×1 or 4-Square (2×2), or type your own number of rows and columns.",
      },
      {
        title: "Check the preview",
        description: "The preview shows where the image will be cut and the number of each tile.",
      },
      {
        title: "Download the tiles",
        description: "Click Download All Tiles (ZIP), or click a single tile in the preview to download just that one.",
      },
    ],
    features: [
      {
        title: "Social media presets",
        description: "One click for a 3×3 profile grid, a 3-slide or 2-slide panorama carousel, or a 2×2 split.",
      },
      {
        title: "Custom grids",
        description: "Any combination from 1 to 12 rows and 1 to 12 columns, up to 144 tiles.",
      },
      {
        title: "Numbered tiles",
        description: "Files are named tile_01, tile_02 and so on, from left to right and top to bottom.",
      },
      {
        title: "No quality loss",
        description: "Tiles are cut from the full-resolution image and saved as lossless PNG files.",
      },
    ],
    faqs: [
      {
        question: "In which order should I post the tiles on Instagram?",
        answer:
          "With an Instagram grid preset, tiles are named in posting order: post-01 is the bottom-right tile and goes up first, and the highest number, the top-left tile, goes up last. The numbers on the preview show the same order.",
      },
      {
        question: "What image should I use for a 3×3 grid?",
        answer:
          "Instagram now shows profile posts as 3:4 tiles, so use the Instagram 3×3 grid (3:4) preset with a picture in roughly 3:4 shape. For the older square grid, use the square preset with a square picture.",
      },
      {
        question: "How do I split a panorama for a carousel post?",
        answer:
          "Choose Panorama 3×1 for three slides or Carousel 2×1 for two. For square slides, the image should be three times (or two times) as wide as it is tall.",
      },
      {
        question: "Are all tiles exactly the same size?",
        answer:
          "If the width or height cannot be divided evenly, the last column or row receives the extra pixels, so it may be a pixel or two larger.",
      },
      {
        question: "Does splitting reduce the image quality?",
        answer: "No. Each tile is cut from the original pixels and saved as PNG, which is lossless.",
      },
    ],
  },
  "censor-image": {
    name: "Blur & Pixelate Censor",
    shortName: "Censor Photo",
    tagline: "Hide faces, license plates, names or numbers in a photo with blackout, pixelation or blur.",
    intro:
      "Blur & Pixelate Censor hides private details in a picture before you share it. Draw rectangles or ovals over faces, license plates, addresses or account numbers, and choose a solid blackout, pixelation or blur for each area. Blurred areas are placed over a coarse pixelated layer, so the original details cannot show through at the edges.",
    seoTitle: "Blur or Pixelate Image – Censor Faces & Text",
    seoDescription:
      "Censor images online for free. Blur, pixelate or black out faces, license plates and private text with rectangles or ovals. Nothing is uploaded.",
    keywords: [
      "blur image online",
      "pixelate image",
      "censor photo",
      "blur face in photo",
      "redact image",
      "black out text in screenshot",
      "blur license plate",
    ],
    howToSteps: [
      {
        title: "Upload the image",
        description: "Drop, choose or paste a JPG, PNG or WebP image, such as a photo or a screenshot.",
      },
      {
        title: "Choose shape and method",
        description:
          "Select Rectangle or Circle / Oval, then Pixelate, Blur or Blackout. For pixelate and blur, set the strength from 4 to 45.",
      },
      {
        title: "Draw over private details",
        description: "Drag across each area you want to hide. Use Undo to remove the last area or Clear to start again.",
      },
      {
        title: "Download the censored image",
        description: "Download it as PNG, WebP or JPG, or copy it to the clipboard.",
      },
    ],
    features: [
      {
        title: "Three hiding methods",
        description: "Solid black boxes, mosaic pixelation, or blur on top of a pixelated base.",
      },
      {
        title: "Rectangles and ovals",
        description: "Use ovals for faces and rectangles for text, plates and numbers.",
      },
      {
        title: "Mix methods in one image",
        description: "Each area keeps the method and strength it was drawn with, so you can black out a name and blur a face.",
      },
      {
        title: "Consistent on large photos",
        description: "The strength is scaled to the image resolution, so high-resolution photos are hidden just as well.",
      },
      {
        title: "Undo and clear",
        description: "Remove the last area or all areas without reloading the photo.",
      },
    ],
    faqs: [
      {
        question: "Which method is safest for hiding text?",
        answer:
          "Blackout replaces the pixels completely and is the safest choice for passwords, account numbers and documents. Strong pixelation or blur also works, but small text with weak settings can sometimes be guessed.",
      },
      {
        question: "Can someone undo the blur in the downloaded file?",
        answer:
          "The pixels inside each area are replaced in the downloaded image, not hidden on a separate layer. Your original photo on your device is not changed, so share only the censored copy.",
      },
      {
        question: "Is the EXIF data removed too?",
        answer:
          "Yes. The download is created from the pixels on the canvas, so camera details and GPS location from the original are not included.",
      },
      {
        question: "Can I use different effects in the same image?",
        answer:
          "Yes. Change the method or strength before you draw the next area. Areas you have already drawn keep their own settings.",
      },
      {
        question: "Does it work on phones?",
        answer: "Yes. Drag your finger over the area you want to hide to draw a box or oval.",
      },
    ],
  },
  "remove-background": {
    "name": "Remove Background",
    "shortName": "Remove BG",
    "tagline": "Remove the background from a photo with AI that runs on your device, and save a transparent PNG.",
    "intro": "Remove Background cuts out the main subject of a photo and removes everything behind it, using an AI model that runs in your browser, so your images never leave your device. Choose Fast, a smaller model that is quick and best for photos of people, or Best quality, a larger model with better results on any subject, including products, pets and objects. Save the result as a transparent PNG, or put it on a solid color. If the AI misses a strand of hair or leaves a bit of background, fix it with the erase and restore brush.",
    "seoTitle": "Remove Background from Image – Free, On-Device",
    "seoDescription": "Remove image backgrounds for free with AI that runs in your browser. Pick a fast model or best quality, then save a transparent PNG. Photos stay on your device.",
    "keywords": [
      "remove background from image",
      "background remover",
      "remove background from photo free",
      "make background transparent",
      "transparent background maker",
      "cut out image background",
      "remove background online",
      "remove white background from image",
      "free ai background remover"
    ],
    "howToSteps": [
      {
        "title": "Upload a photo",
        "description": "Drop, choose or paste a JPG, PNG or WebP image."
      },
      {
        "title": "Choose a model",
        "description": "Fast is selected by default and works well for photos of people. Choose Best quality for products, pets, objects, or whenever you want the cleanest edges."
      },
      {
        "title": "Download the model once",
        "description": "The first time you use a model, your browser downloads it: about 16 MB for Fast and about 100 MB for Best quality, which asks before it starts. After that it is stored in your browser."
      },
      {
        "title": "Choose the background and download",
        "description": "Keep it transparent and save as PNG, or pick a solid color and save as PNG or JPG."
      }
    ],
    "features": [
      {
        "title": "AI that runs on your device",
        "description": "The model runs inside your browser, so your photos are never uploaded to a server."
      },
      {
        "title": "Two models to choose from",
        "description": "Fast is quick and best for people. Best quality is larger and slower but gives better results on any subject."
      },
      {
        "title": "Downloaded once",
        "description": "Each model is stored in your browser after its first use, and the tool shows which ones are already downloaded."
      },
      {
        "title": "Transparent or colored background",
        "description": "Save a transparent PNG, or place the subject on a solid color of your choice."
      }
    ],
    "faqs": [
      {
        "question": "Are my photos uploaded to a server?",
        "answer": "No. Only the AI model is downloaded to your browser. Your photos are processed on your device and are not sent anywhere."
      },
      {
        "question": "Is there a free AI tool to remove backgrounds?",
        "answer": "Yes, this one. It is free, with no sign-up, no watermark and no limit on the number of photos. The AI runs in your browser, so your photos are not uploaded."
      },
      {
        "question": "What is the difference between Fast and Best quality?",
        "answer": "Fast uses a smaller model (about 16 MB) and takes about 5 seconds per photo; it works well for people but can miss parts of objects. Best quality uses a larger model (about 100 MB) and takes about 5–10 seconds in Chrome or Edge on recent computers and phones with 8 GB of memory, and about 20–45 seconds on other devices, with better results on products, pets, objects and people."
      },
      {
        "question": "Why does the first use take longer?",
        "answer": "The model has to be downloaded first. Best quality asks before downloading its 100 MB model. After the first use, your browser stores the model, so later photos start much faster."
      },
      {
        "question": "Does it work on iPhone and Android phones?",
        "answer": "Yes. Fast is the best choice on phones. Best quality also runs on phones, but its larger download and longer processing time are more noticeable there, especially on mobile data."
      },
      {
        "question": "Can I put a new background color behind the subject?",
        "answer": "Yes. Choose a solid color, then save as PNG or JPG. For a transparent background, save as PNG."
      },
      {
        "question": "How do I remove a white background?",
        "answer": "Add the photo and the AI removes the white background like any other. For logos, icons and drawings on plain white, Transparent PNG Maker often works better: it makes exactly the white, or any color you pick, transparent and keeps edges sharp. Save as PNG to keep the transparency."
      },
      {
        "question": "Why are some edges not perfect?",
        "answer": "Fine hair, fur, glass, and subjects with colors similar to the background are hard for any model. Try Best quality, or use a photo with clear contrast between the subject and the background. You can also fix them by hand: choose “Erase or restore with a brush” to remove leftover background or paint back missed hair and edges from the photo, with undo."
      }
    ]
  },
  "bulk-remove-background": {
    name: "Bulk Remove Background",
    shortName: "Bulk Remove BG",
    tagline: "Remove the background from up to 50 photos at once with AI that runs on your device, and download them in one ZIP.",
    intro: "Bulk Remove Background removes the background from many photos in one go, such as a set of product shots for an online shop or a team's profile photos. It uses the same AI models as Remove Background and runs in your browser, so the photos are never uploaded. Add up to 50 photos, choose Fast or Best quality, and they are processed one after another. Keep the results transparent or put them on a solid color, then save each one separately or all of them in one ZIP.",
    seoTitle: "Bulk Background Remover – Up to 50 Photos, Free",
    seoDescription: "Remove the background from up to 50 photos at once, free. The AI runs in your browser, so photos stay on your device. Transparent PNG or a color, in one ZIP.",
    keywords: [
      "bulk background remover",
      "remove background from multiple images",
      "batch remove background",
      "remove background from many photos at once",
      "bulk transparent background",
      "remove background product photos in bulk"
    ],
    howToSteps: [
      {
        "title": "Add your photos",
        "description": "Drop up to 50 JPG, PNG or WebP photos of up to 50 MB each, or click to choose them."
      },
      {
        "title": "Choose a model",
        "description": "Fast suits photos of people. Best quality gives cleaner results on products, pets and objects; its larger model downloads once, after you agree."
      },
      {
        "title": "Remove the backgrounds",
        "description": "Click Remove backgrounds. The photos are processed one at a time, and each result appears in the list as soon as it is ready."
      },
      {
        "title": "Download",
        "description": "Choose a transparent background or a color and the format, then download single photos or all of them with Download ZIP."
      }
    ],
    features: [
      {
        "title": "Up to 50 photos at a time",
        "description": "Add a whole set of photos and let them run, with the status of each one in the list."
      },
      {
        "title": "Photos stay on your device",
        "description": "The AI runs in your browser and the photos are never uploaded, which matters for unreleased products, ID photos and pictures of people."
      },
      {
        "title": "Change the output without redoing the work",
        "description": "Switch between a transparent background and a color, or between PNG, WebP and JPG, after the backgrounds are removed. Only choosing another model runs the AI again."
      },
      {
        "title": "One ZIP with the original names",
        "description": "Each file keeps its name with -no-background added, and duplicate names are numbered."
      }
    ],
    faqs: [
      {
        "question": "How many photos can I process at once?",
        "answer": "Up to 50 photos per batch, each up to 50 MB. Very large photos are first reduced to a size every browser can handle."
      },
      {
        "question": "How long does it take?",
        "answer": "It depends on the device and the model. Fast takes a few seconds per photo. Best quality takes about 5–10 seconds per photo in Chrome or Edge on recent computers and on phones with 8 GB of memory, and about 20–45 seconds on other devices. The first photo also includes downloading the model."
      },
      {
        "question": "Are my photos uploaded to a server?",
        "answer": "No. Only the AI model is downloaded to your browser. The photos are processed on your device and are not sent anywhere."
      },
      {
        "question": "Can I fix a photo the AI got wrong?",
        "answer": "This tool has no brush. Open that photo in Remove Background, which has an erase and restore brush for hair and edges."
      },
      {
        "question": "Which format should I choose?",
        "answer": "PNG keeps the transparent background and opens everywhere. WebP keeps transparency in a smaller file. JPG cannot be transparent, so it always gets the background color you choose."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Keep the screen on and the page open while a batch runs, because phones pause pages in the background. On phones, Fast gets through a large batch much sooner."
      }
    ],
  },
  "compress-image-to-kb": {
    "name": "Compress Image to KB",
    "shortName": "Compress to KB",
    "tagline": "Make a photo smaller than an exact size, like 20 KB, 50 KB or 100 KB, for online forms. It runs on your device.",
    "intro": "Many application and upload forms only accept photos under a fixed size, such as 20 KB or 50 KB, and an ordinary phone photo is many times larger. Compress Image to KB makes the file smaller than the limit you choose. It tries quality levels until it finds the best one that fits, and only reduces the photo's dimensions when even the lowest quality would still be too big. You can also set exact dimensions, such as a 35 × 45 mm passport photo, and the photo is cropped from the center to fill them. Everything happens in your browser, so photos of you and your documents are never uploaded.",
    "seoTitle": "Compress Image to 20KB, 50KB or 100KB – Free",
    "seoDescription": "Reduce a photo to under 20 KB, 50 KB, 100 KB or any size for online forms. Keeps the best quality that fits. Free, private, no upload.",
    "keywords": [
      "compress image to 20kb",
      "compress image to 50kb",
      "compress image to 100kb",
      "reduce image size in kb",
      "photo size reducer in kb",
      "compress jpeg to 200kb",
      "passport photo size in kb"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "Drop, choose or paste a JPG, PNG, WebP or iPhone HEIC photo."
      },
      {
        "title": "Choose the size limit",
        "description": "Pick 10 KB to 1 MB, or type the exact limit your form asks for."
      },
      {
        "title": "Set the dimensions if needed",
        "description": "Keep the original size, or choose a passport photo, a 2 × 2 inch square or a custom width and height."
      },
      {
        "title": "Download",
        "description": "Check that the result says it is under the limit, then download the JPG or WebP."
      }
    ],
    "features": [
      {
        "title": "Always under the limit",
        "description": "The tool measures the real file it creates, so the download is smaller than the size you chose, not just close to it."
      },
      {
        "title": "Best quality that fits",
        "description": "It keeps the highest quality that fits, and reduces the dimensions only when it has to."
      },
      {
        "title": "Passport and custom sizes",
        "description": "Presets for 35 × 45 mm passport photos and 2 × 2 inch photos, or any width and height you need."
      },
      {
        "title": "Private by design",
        "description": "Your photo is processed in your browser and is never uploaded, which matters for ID and application photos."
      }
    ],
    "faqs": [
      {
        "question": "Will the file really be under the limit?",
        "answer": "Yes. The tool checks the size of the actual file it creates, and only shows a success message when it is under your limit. It counts 1 KB as 1,000 bytes, the stricter of the two ways forms count, so the file is also under the limit on forms that count 1 KB as 1,024 bytes, as Windows does."
      },
      {
        "question": "Why did the dimensions of my photo change?",
        "answer": "With Keep size selected, the tool first lowers the quality. If the file is still too big at the lowest quality, it reduces the width and height step by step until it fits. The result message tells you when this happened and shows the new size."
      },
      {
        "question": "Why can't it reach my limit?",
        "answer": "When you set exact dimensions, the tool can't make the photo smaller, so a very low limit with large dimensions may not be reachable. Raise the limit, choose smaller dimensions, or select Keep size."
      },
      {
        "question": "What size and format does my form need?",
        "answer": "Every form sets its own rules. Read its instructions for the maximum file size, the width and height in pixels or millimetres, and the format, then set the same values here. JPG is accepted almost everywhere."
      },
      {
        "question": "Will compressing reduce the quality?",
        "answer": "Some quality is always lost when a photo is made much smaller, but the tool keeps as much as the limit allows. For faces, a limit of 30 KB or more usually looks clean at passport-photo dimensions."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The photo is compressed by your browser on your device. Nothing is sent to a server, so it is safe to use with ID photos and documents."
      }
    ]
  },
  "heic-to-jpg": {
    "name": "HEIC to JPG",
    "shortName": "HEIC → JPG",
    "tagline": "Convert iPhone HEIC photos to JPG so they open on any computer, phone or website. The conversion runs on your device.",
    "intro": "iPhones and many recent phones save photos as HEIC, a format that keeps good quality in smaller files. Many Windows computers, older apps and upload forms can't open it, though. HEIC to JPG converts the photo to a standard JPG that works almost everywhere. The photo is decoded and converted inside your browser, so it never leaves your device, and the converted JPG does not include the location, camera and date details stored in the original.",
    "seoTitle": "HEIC to JPG Converter – Free, No Upload",
    "seoDescription": "Convert iPhone HEIC photos to JPG in your browser. Works on Windows, Mac, Android and iPhone. Free, private, nothing is uploaded.",
    "keywords": [
      "heic to jpg",
      "convert heic to jpg",
      "iphone photo to jpg",
      "heic converter",
      "heic to jpeg",
      "open heic on windows"
    ],
    "howToSteps": [
      {
        "title": "Add your HEIC photo",
        "description": "Drop, choose or paste a .heic or .heif file from your iPhone or computer."
      },
      {
        "title": "Wait for the preview",
        "description": "Your browser decodes the photo. Large photos can take a few seconds."
      },
      {
        "title": "Download the JPG",
        "description": "Save the converted photo. It opens in any photo viewer, browser or upload form."
      }
    ],
    "features": [
      {
        "title": "Works everywhere",
        "description": "JPG opens on Windows, Mac, Android, in every browser and on almost every website."
      },
      {
        "title": "Private conversion",
        "description": "The photo is converted on your device and is never uploaded."
      },
      {
        "title": "No location data",
        "description": "GPS location, camera details and dates from the original are not copied into the JPG."
      },
      {
        "title": "Continue editing",
        "description": "Send the converted photo straight to crop, resize or compress it."
      }
    ],
    "faqs": [
      {
        "question": "What is a HEIC file?",
        "answer": "HEIC (High Efficiency Image Container) is the photo format iPhones use by default since iOS 11. It stores photos in about half the space of a JPG at similar quality, but many computers and websites still can't open it."
      },
      {
        "question": "Will the JPG look the same?",
        "answer": "Yes, for normal viewing. The JPG is saved at high quality. JPG files are usually larger than the HEIC original, because JPG compression is less efficient."
      },
      {
        "question": "Can I convert several HEIC photos at once?",
        "answer": "Yes. Choose up to 50 photos and they are converted together, ready to download one by one or in a ZIP. If a single HEIC file holds several images, such as a burst, the first image is converted."
      },
      {
        "question": "How do I make my iPhone take JPG photos instead?",
        "answer": "On the iPhone, open Settings, then Camera, then Formats, and choose Most Compatible. New photos are then saved as JPG. Photos you already took stay in HEIC."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The HEIC decoder runs in your browser, so the photo stays on your device."
      }
    ]
  },
  "heic-to-png": {
    "name": "HEIC to PNG",
    "shortName": "HEIC → PNG",
    "tagline": "Convert iPhone HEIC photos to lossless PNG for editing and design work. The conversion runs on your device.",
    "intro": "HEIC is the photo format iPhones use by default, and many design tools, older apps and websites can't open it. HEIC to PNG converts the photo to PNG, a lossless format, so no further detail is lost when you edit and save it again. That makes it a good choice for photos you will retouch, put into a design or cut out. The conversion happens inside your browser, so the photo never leaves your device. For sharing or uploading, HEIC to JPG gives much smaller files.",
    "seoTitle": "HEIC to PNG Converter – Free, Lossless",
    "seoDescription": "Convert iPhone HEIC photos to lossless PNG in your browser for editing and design. Free, private, and nothing is uploaded.",
    "keywords": [
      "heic to png",
      "convert heic to png",
      "iphone photo to png",
      "heic to png converter",
      "heif to png"
    ],
    "howToSteps": [
      {
        "title": "Add your HEIC photo",
        "description": "Drop, choose or paste a .heic or .heif file."
      },
      {
        "title": "Wait for the preview",
        "description": "Your browser decodes the photo on your device."
      },
      {
        "title": "Download the PNG",
        "description": "Save the lossless PNG and open it in any editor or design tool."
      }
    ],
    "features": [
      {
        "title": "Lossless output",
        "description": "PNG keeps every pixel of the decoded photo, so repeated editing doesn't add compression artifacts."
      },
      {
        "title": "Opens in any editor",
        "description": "PNG works in Photoshop, GIMP, Figma, Canva, Office and every browser."
      },
      {
        "title": "Private conversion",
        "description": "The photo is converted on your device and never uploaded."
      },
      {
        "title": "No location data",
        "description": "GPS location and camera details from the original are not copied into the PNG."
      }
    ],
    "faqs": [
      {
        "question": "PNG or JPG: which should I choose?",
        "answer": "Choose PNG when you will edit the photo further or need exact pixels. Choose JPG for sharing, email and upload forms, because PNG files of photos are several times larger."
      },
      {
        "question": "Why is the PNG so much bigger than the HEIC?",
        "answer": "HEIC uses very efficient lossy compression. PNG is lossless, so it stores far more data. A 2 MB iPhone photo can become a PNG of 10 MB or more."
      },
      {
        "question": "Does the PNG have a transparent background?",
        "answer": "No. Photos have no transparency, so the PNG is fully opaque. To remove the background, open the result in Remove Background."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The HEIC decoder runs in your browser, so the photo stays on your device."
      }
    ]
  },
  "heic-to-webp": {
    "name": "HEIC to WebP",
    "shortName": "HEIC → WebP",
    "tagline": "Convert iPhone HEIC and HEIF photos to WebP, a small web format that opens in every browser. The conversion runs on your device.",
    "intro": "HEIC (also called HEIF) is the photo format iPhones and many Android phones use by default, but most websites, content management systems and Windows apps can't show it. HEIC to WebP converts the photo to WebP, a modern format that every current browser supports and that keeps files small, often smaller than JPG at the same quality. That makes it a good choice for photos you will put on a website, a blog or an online shop. The conversion happens inside your browser, so the photo never leaves your device.",
    "seoTitle": "HEIC to WebP Converter – Free, Private, HEIF Too",
    "seoDescription": "Convert iPhone HEIC and HEIF photos to WebP in your browser. Small files for websites, adjustable quality, and nothing is uploaded.",
    "keywords": [
      "heic to webp",
      "heif to webp",
      "convert heic to webp",
      "iphone photo to webp",
      "heic to webp converter"
    ],
    "howToSteps": [
      {
        "title": "Add your HEIC photo",
        "description": "Drop, choose or paste a .heic or .heif file."
      },
      {
        "title": "Choose the quality",
        "description": "85% suits most photos. Lower it for smaller files, raise it for more detail."
      },
      {
        "title": "Download the WebP",
        "description": "Save the WebP file and upload it to your site or share it."
      }
    ],
    "features": [
      {
        "title": "Small files",
        "description": "WebP files are usually smaller than JPG at the same visual quality, so pages load faster."
      },
      {
        "title": "Works in every browser",
        "description": "Chrome, Safari, Firefox and Edge all show WebP, as do WordPress, Shopify and most site builders."
      },
      {
        "title": "Private conversion",
        "description": "The photo is converted on your device and never uploaded."
      },
      {
        "title": "No location data",
        "description": "GPS location and camera details from the original are not copied into the WebP."
      }
    ],
    "faqs": [
      {
        "question": "Is HEIF the same as HEIC?",
        "answer": "For photos, yes. HEIF is the file format, and HEIC is the name and extension Apple uses for photos stored in it. Both .heic and .heif files work here."
      },
      {
        "question": "WebP or JPG: which should I choose?",
        "answer": "Choose WebP for websites and online shops, where small files load faster. Choose JPG when the photo goes to email, print shops, or older apps and upload forms that don't accept WebP."
      },
      {
        "question": "Which quality should I use?",
        "answer": "85% looks the same as the original for most photos. Use 90% or more for photos with fine detail, or 70% to 80% when file size matters most."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The HEIC decoder runs in your browser, so the photo stays on your device."
      }
    ]
  },
  "avif-to-jpg": {
    "name": "AVIF to JPG",
    "shortName": "AVIF → JPG",
    "tagline": "Convert AVIF images to JPG so they open in every app, editor and upload form. The conversion runs on your device.",
    "intro": "AVIF is a modern image format that many websites now use because its files are very small. When you save one of those images, though, older photo viewers, Office, many editors and lots of upload forms can't open it. AVIF to JPG converts the image to JPG, the format that works everywhere. Choose the quality, preview the result and download it. The conversion happens inside your browser, so the image never leaves your device.",
    "seoTitle": "AVIF to JPG Converter – Free, Fast, Private",
    "seoDescription": "Convert AVIF images to JPG in your browser. Works with every app and upload form, adjustable quality, and nothing is uploaded.",
    "keywords": [
      "avif to jpg",
      "convert avif to jpg",
      "avif to jpeg",
      "avif converter",
      "open avif file"
    ],
    "howToSteps": [
      {
        "title": "Add your AVIF image",
        "description": "Drop, choose or paste an .avif file."
      },
      {
        "title": "Choose the quality",
        "description": "85% suits most images. Raise it for more detail, lower it for a smaller file."
      },
      {
        "title": "Download the JPG",
        "description": "Save the JPG and open, edit or upload it anywhere."
      }
    ],
    "features": [
      {
        "title": "Opens everywhere",
        "description": "JPG works in every photo viewer, editor, phone, email client and upload form."
      },
      {
        "title": "Adjustable quality",
        "description": "Pick the balance between file size and detail before you download."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      },
      {
        "title": "Transparency handled",
        "description": "JPG has no transparency, so any transparent areas are filled with a color you choose."
      }
    ],
    "faqs": [
      {
        "question": "What is an AVIF file?",
        "answer": "AVIF is an image format based on the AV1 video codec. It makes much smaller files than JPG at the same quality, which is why many websites use it, but older software can't open it."
      },
      {
        "question": "Will the JPG be bigger than the AVIF?",
        "answer": "Usually, yes. AVIF compresses very efficiently, so the same image as a JPG is often two or three times larger. That is the price of a file every program can open."
      },
      {
        "question": "Why can't my browser open the AVIF?",
        "answer": "Very old browsers can't decode AVIF. Current Chrome, Edge, Firefox and Safari (version 16 or later) all can. If the file still won't open, it may be damaged."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. Your browser decodes and converts the image on your device."
      }
    ]
  },
  "avif-to-png": {
    "name": "AVIF to PNG",
    "shortName": "AVIF → PNG",
    "tagline": "Convert AVIF images to lossless PNG, keeping transparency, for editing and design. The conversion runs on your device.",
    "intro": "AVIF images are small and sharp, but many editors, design tools and older apps can't open them. AVIF to PNG converts the image to PNG, a lossless format that keeps transparent areas, so it is a good choice for logos, graphics and anything you will edit further. The conversion happens inside your browser, so the image never leaves your device. For photos you want to share, AVIF to JPG gives smaller files.",
    "seoTitle": "AVIF to PNG Converter – Free, Lossless",
    "seoDescription": "Convert AVIF images to lossless PNG in your browser, with transparency kept. Free, private, and nothing is uploaded.",
    "keywords": [
      "avif to png",
      "convert avif to png",
      "avif to png converter",
      "avif transparent png",
      "open avif file"
    ],
    "howToSteps": [
      {
        "title": "Add your AVIF image",
        "description": "Drop, choose or paste an .avif file."
      },
      {
        "title": "Check the preview",
        "description": "Your browser decodes the image on your device."
      },
      {
        "title": "Download the PNG",
        "description": "Save the lossless PNG and open it in any editor or design tool."
      }
    ],
    "features": [
      {
        "title": "Lossless output",
        "description": "PNG keeps every pixel of the decoded image, so editing and saving again adds no artifacts."
      },
      {
        "title": "Transparency kept",
        "description": "Transparent areas of the AVIF stay transparent in the PNG."
      },
      {
        "title": "Opens in any editor",
        "description": "PNG works in Photoshop, GIMP, Figma, Canva, Office and every browser."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why is the PNG so much bigger than the AVIF?",
        "answer": "AVIF uses very efficient lossy compression, while PNG is lossless and stores far more data. A PNG can easily be ten times the size of the AVIF."
      },
      {
        "question": "Does the PNG keep transparency?",
        "answer": "Yes. If the AVIF has transparent areas, they stay transparent in the PNG."
      },
      {
        "question": "PNG or JPG: which should I choose?",
        "answer": "Choose PNG for graphics, transparency or further editing. Choose JPG for photos you will share or upload, because the files are much smaller."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The conversion runs in your browser, so the image stays on your device."
      }
    ]
  },
  "jpg-to-avif": {
    "name": "JPG to AVIF",
    "shortName": "JPG → AVIF",
    "tagline": "Convert JPG photos to AVIF, the modern web format with the smallest files. The conversion runs on your device.",
    "intro": "AVIF makes much smaller files than JPG at the same visual quality, often half the size, so pages load faster and use less data. All current browsers can show it. JPG to AVIF converts your photo to AVIF with the quality you choose, which makes it useful for websites, online shops and blogs where every kilobyte counts. Encoding happens inside your browser, so the photo never leaves your device. It can take a few seconds for large photos.",
    "seoTitle": "JPG to AVIF Converter – Smaller Images, Free",
    "seoDescription": "Convert JPG photos to AVIF in your browser for much smaller web images. Adjustable quality, free, and nothing is uploaded.",
    "keywords": [
      "jpg to avif",
      "convert jpg to avif",
      "jpeg to avif",
      "avif converter",
      "image to avif"
    ],
    "howToSteps": [
      {
        "title": "Add your JPG photo",
        "description": "Drop, choose or paste a .jpg or .jpeg file."
      },
      {
        "title": "Choose the quality",
        "description": "Start at 85%. AVIF stays sharp at lower settings than JPG, so try lower values for smaller files."
      },
      {
        "title": "Download the AVIF",
        "description": "Save the AVIF file and upload it to your website."
      }
    ],
    "features": [
      {
        "title": "Much smaller files",
        "description": "AVIF is often around half the size of a JPG that looks the same."
      },
      {
        "title": "Shown by every current browser",
        "description": "Chrome, Edge, Firefox and Safari 16 or later all display AVIF."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      },
      {
        "title": "No location data",
        "description": "GPS location and camera details from the JPG are not copied into the AVIF."
      }
    ],
    "faqs": [
      {
        "question": "AVIF or WebP: which is better?",
        "answer": "AVIF usually makes smaller files at the same quality, while WebP encodes faster and works in some older apps. Both are shown by all current browsers."
      },
      {
        "question": "Can every app open AVIF?",
        "answer": "No. Browsers can, but some older photo viewers, editors and upload forms can't. Keep the original JPG for those, and use AVIF on the web."
      },
      {
        "question": "Why does the conversion take a few seconds?",
        "answer": "AVIF encoding does a lot of work to find the smallest file. It runs on your device, so large photos take longer on slower phones."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The AVIF encoder runs in your browser, so the photo stays on your device."
      }
    ]
  },
  "png-to-avif": {
    "name": "PNG to AVIF",
    "shortName": "PNG → AVIF",
    "tagline": "Convert PNG images to AVIF for much smaller web files, transparency included. The conversion runs on your device.",
    "intro": "PNG files are often large, especially screenshots, photos and detailed graphics. AVIF stores the same image in a fraction of the space and keeps transparency, so it suits logos, product images and illustrations on the web. PNG to AVIF converts your image with the quality you choose, and every current browser can show the result. Encoding happens inside your browser, so the image never leaves your device.",
    "seoTitle": "PNG to AVIF Converter – Small Files, Transparency Kept",
    "seoDescription": "Convert PNG images to AVIF in your browser. Much smaller web images with transparency kept, adjustable quality, nothing uploaded.",
    "keywords": [
      "png to avif",
      "convert png to avif",
      "png to avif converter",
      "transparent avif",
      "image to avif"
    ],
    "howToSteps": [
      {
        "title": "Add your PNG image",
        "description": "Drop, choose or paste a .png file."
      },
      {
        "title": "Choose the quality",
        "description": "85% suits most images. Use a higher value for sharp text and fine lines."
      },
      {
        "title": "Download the AVIF",
        "description": "Save the AVIF file and upload it to your website."
      }
    ],
    "features": [
      {
        "title": "A fraction of the size",
        "description": "An AVIF is often many times smaller than the PNG it came from."
      },
      {
        "title": "Transparency kept",
        "description": "Transparent backgrounds stay transparent in the AVIF."
      },
      {
        "title": "Shown by every current browser",
        "description": "Chrome, Edge, Firefox and Safari 16 or later all display AVIF."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Is AVIF lossless like PNG?",
        "answer": "Only if you tick Lossless, which keeps every pixel exactly but makes a bigger file. Otherwise the AVIF is compressed with the quality you choose, so tiny details can change; at 85% or more, most images look the same as the PNG."
      },
      {
        "question": "Does AVIF keep transparency?",
        "answer": "Yes. Transparent areas of the PNG stay transparent in the AVIF."
      },
      {
        "question": "When should I keep the PNG?",
        "answer": "Keep the PNG for editing, for printing and for apps that can't open AVIF. Use the AVIF on websites."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The AVIF encoder runs in your browser, so the image stays on your device."
      }
    ]
  },
  "gif-to-png": {
    "name": "GIF to PNG",
    "shortName": "GIF → PNG",
    "tagline": "Save a GIF as a lossless PNG still image, keeping its transparency. The conversion runs on your device.",
    "intro": "GIF is an old format that holds at most 256 colors, and many editors and upload forms handle it poorly. GIF to PNG saves the image as a PNG, a lossless format that every editor and design tool opens, and keeps transparent areas. If the GIF is animated, the PNG is a still image of its first frame. The conversion happens inside your browser, so the image never leaves your device.",
    "seoTitle": "GIF to PNG Converter – Free, Transparency Kept",
    "seoDescription": "Convert a GIF to a lossless PNG still image in your browser, with transparency kept. Free, private, nothing is uploaded.",
    "keywords": [
      "gif to png",
      "convert gif to png",
      "gif to png converter",
      "gif to transparent png",
      "gif first frame png"
    ],
    "howToSteps": [
      {
        "title": "Add your GIF",
        "description": "Drop, choose or paste a .gif file."
      },
      {
        "title": "Check the preview",
        "description": "Animated GIFs show their first frame."
      },
      {
        "title": "Download the PNG",
        "description": "Save the PNG and open it in any editor."
      }
    ],
    "features": [
      {
        "title": "Lossless",
        "description": "Every pixel of the GIF frame is kept exactly."
      },
      {
        "title": "Transparency kept",
        "description": "Transparent areas of the GIF stay transparent in the PNG."
      },
      {
        "title": "Opens in any editor",
        "description": "PNG works in Photoshop, GIMP, Figma, Canva, Office and every browser."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "What happens to an animated GIF?",
        "answer": "The PNG is a still image of the first frame. PNG files made here don't animate."
      },
      {
        "question": "Will the colors change?",
        "answer": "No. A GIF has at most 256 colors, and PNG stores them all exactly."
      },
      {
        "question": "Can I resize the image while converting?",
        "answer": "Yes. Set a new width or height in the size fields before you download."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The conversion runs in your browser, so the image stays on your device."
      }
    ]
  },
  "gif-to-jpg": {
    "name": "GIF to JPG",
    "shortName": "GIF → JPG",
    "tagline": "Save a GIF as a JPG still image that opens anywhere. The conversion runs on your device.",
    "intro": "Some upload forms, print services and apps accept only JPG. GIF to JPG saves a GIF as a JPG still image with the quality you choose. Because JPG has no transparency, transparent areas are filled with a background color you pick. If the GIF is animated, the JPG shows its first frame. The conversion happens inside your browser, so the image never leaves your device.",
    "seoTitle": "GIF to JPG Converter – Free and Private",
    "seoDescription": "Convert a GIF to a JPG still image in your browser. Choose the quality and background color. Free, and nothing is uploaded.",
    "keywords": [
      "gif to jpg",
      "convert gif to jpg",
      "gif to jpeg",
      "gif to jpg converter",
      "gif first frame jpg"
    ],
    "howToSteps": [
      {
        "title": "Add your GIF",
        "description": "Drop, choose or paste a .gif file."
      },
      {
        "title": "Pick quality and background",
        "description": "Choose the JPG quality and, if the GIF has transparency, the color that fills it."
      },
      {
        "title": "Download the JPG",
        "description": "Save the JPG and use it anywhere."
      }
    ],
    "features": [
      {
        "title": "Opens everywhere",
        "description": "JPG works in every viewer, editor, phone, print service and upload form."
      },
      {
        "title": "Background color you choose",
        "description": "Transparent areas are filled with white or any color you pick."
      },
      {
        "title": "Adjustable quality",
        "description": "Set the balance between file size and detail."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "What happens to an animated GIF?",
        "answer": "The JPG is a still image of the first frame. JPG can't animate."
      },
      {
        "question": "Why is there a background color?",
        "answer": "JPG has no transparency, so transparent areas of the GIF need a solid color. White is used unless you choose another."
      },
      {
        "question": "Should I choose PNG instead?",
        "answer": "Choose PNG for logos, text and graphics with flat colors, or to keep transparency. Choose JPG when a form or service asks for it."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The conversion runs in your browser, so the image stays on your device."
      }
    ]
  },
  "bmp-to-jpg": {
    "name": "BMP to JPG",
    "shortName": "BMP → JPG",
    "tagline": "Convert large Windows BMP images to small JPG files. The conversion runs on your device.",
    "intro": "BMP is an old Windows format that stores images without compression, so files are very large and many websites and apps won't accept them. BMP to JPG converts the image to JPG, usually a fraction of the original size, with the quality you choose. It is the quick fix for scans, screenshots from old software and images exported from legacy programs. The conversion happens inside your browser, so the image never leaves your device.",
    "seoTitle": "BMP to JPG Converter – Free, Smaller Files",
    "seoDescription": "Convert BMP images to JPG in your browser. Much smaller files that open anywhere, adjustable quality, and nothing is uploaded.",
    "keywords": [
      "bmp to jpg",
      "convert bmp to jpg",
      "bmp to jpeg",
      "bmp converter",
      "bitmap to jpg"
    ],
    "howToSteps": [
      {
        "title": "Add your BMP image",
        "description": "Drop, choose or paste a .bmp file."
      },
      {
        "title": "Choose the quality",
        "description": "85% suits most images. Raise it for screenshots with small text."
      },
      {
        "title": "Download the JPG",
        "description": "Save the much smaller JPG."
      }
    ],
    "features": [
      {
        "title": "Much smaller files",
        "description": "A JPG is often a tenth of the BMP's size, or less."
      },
      {
        "title": "Opens everywhere",
        "description": "JPG works in every viewer, editor, phone and upload form."
      },
      {
        "title": "Adjustable quality",
        "description": "Set the balance between file size and detail."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why are BMP files so big?",
        "answer": "Most BMP files store every pixel without compression. JPG compresses the image, which is why the converted file is so much smaller."
      },
      {
        "question": "Is JPG the right choice for screenshots?",
        "answer": "For screenshots with small text or sharp lines, BMP to PNG keeps them crisp. JPG is best for photos and scans."
      },
      {
        "question": "Which BMP files can be opened?",
        "answer": "The common Windows bitmap types that browsers support. A few unusual variants, such as some compressed or very old BMP files, may not open."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The conversion runs in your browser, so the image stays on your device."
      }
    ]
  },
  "bmp-to-png": {
    "name": "BMP to PNG",
    "shortName": "BMP → PNG",
    "tagline": "Convert Windows BMP images to lossless PNG at a fraction of the size. The conversion runs on your device.",
    "intro": "BMP files are uncompressed and large, but converting them to JPG can blur sharp text and lines. BMP to PNG converts the image to PNG instead, which compresses it without losing a single pixel, so screenshots, diagrams and graphics stay exactly as they were in a much smaller file. The conversion happens inside your browser, so the image never leaves your device.",
    "seoTitle": "BMP to PNG Converter – Free, Lossless",
    "seoDescription": "Convert BMP images to lossless PNG in your browser. Smaller files with every pixel kept. Free, private, nothing is uploaded.",
    "keywords": [
      "bmp to png",
      "convert bmp to png",
      "bmp to png converter",
      "bitmap to png",
      "bmp converter"
    ],
    "howToSteps": [
      {
        "title": "Add your BMP image",
        "description": "Drop, choose or paste a .bmp file."
      },
      {
        "title": "Check the preview",
        "description": "Your browser opens the image on your device."
      },
      {
        "title": "Download the PNG",
        "description": "Save the lossless PNG."
      }
    ],
    "features": [
      {
        "title": "Lossless",
        "description": "Every pixel of the BMP is kept exactly."
      },
      {
        "title": "Smaller files",
        "description": "PNG compresses the image without loss, often to a fraction of the BMP's size."
      },
      {
        "title": "Ideal for screenshots",
        "description": "Text, lines and flat colors stay crisp."
      },
      {
        "title": "Private conversion",
        "description": "The image is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How much smaller is the PNG?",
        "answer": "It depends on the image. Screenshots and graphics often shrink to a tenth of the BMP's size, while detailed photos shrink less."
      },
      {
        "question": "BMP to PNG or BMP to JPG?",
        "answer": "Choose PNG for screenshots, diagrams and graphics, or when you need exact pixels. Choose JPG for photos, where it makes a much smaller file."
      },
      {
        "question": "Which BMP files can be opened?",
        "answer": "The common Windows bitmap types that browsers support. A few unusual variants may not open."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The conversion runs in your browser, so the image stays on your device."
      }
    ]
  },
  "tiff-to-jpg": {
    "name": "TIFF to JPG",
    "shortName": "TIFF → JPG",
    "tagline": "Convert TIFF scans and images to small JPG files that open anywhere. The conversion runs on your device.",
    "intro": "TIFF is the format many scanners, fax programs, cameras and print workflows produce. The files are often large, and Chrome, Edge, Firefox and most websites can't show them. TIFF to JPG converts the image to JPG, usually a fraction of the size, with the quality you choose. Compressed TIFFs, including black-and-white fax files, work too. If the file has several pages, the first page is converted; TIFF to PDF keeps every page. The conversion happens inside your browser, so the file never leaves your device.",
    "seoTitle": "TIFF to JPG Converter – Free, Fast, Private",
    "seoDescription": "Convert TIFF scans and images to JPG in your browser. Smaller files that open anywhere, adjustable quality, and nothing is uploaded.",
    "keywords": [
      "tiff to jpg",
      "tif to jpg",
      "convert tiff to jpg",
      "tiff to jpeg",
      "tiff converter"
    ],
    "howToSteps": [
      {
        "title": "Add your TIFF image",
        "description": "Drop, choose or paste a .tif or .tiff file."
      },
      {
        "title": "Choose the quality",
        "description": "85% suits photos. Use a higher value for scans with small text."
      },
      {
        "title": "Download the JPG",
        "description": "Save the JPG and share or upload it."
      }
    ],
    "features": [
      {
        "title": "Much smaller files",
        "description": "A JPG is usually a fraction of the size of the TIFF."
      },
      {
        "title": "Opens everywhere",
        "description": "JPG works in every viewer, editor, phone and upload form."
      },
      {
        "title": "Most TIFF types",
        "description": "Uncompressed, LZW, Deflate, PackBits, JPEG and black-and-white fax TIFFs all open."
      },
      {
        "title": "Private conversion",
        "description": "The file is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why can't my browser open TIFF files?",
        "answer": "Of the major browsers, only Safari shows TIFF. Chrome, Edge and Firefox don't, so this tool decodes the file itself, on your device."
      },
      {
        "question": "What happens to a multi-page TIFF?",
        "answer": "The first page is converted. To keep every page, use TIFF to PDF, which makes one PDF page per TIFF page."
      },
      {
        "question": "Is a very large scan resized?",
        "answer": "Pages larger than about 16 megapixels, such as 4,000 × 4,000 pixels, are reduced to that size so every browser, iPhones included, can process them. Normal scans and photos are not resized."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. The TIFF is decoded and converted in your browser, so it stays on your device."
      }
    ]
  },
  "tiff-to-png": {
    "name": "TIFF to PNG",
    "shortName": "TIFF → PNG",
    "tagline": "Convert TIFF images to lossless PNG that every browser and editor opens. The conversion runs on your device.",
    "intro": "TIFF files from scanners, cameras and design software can't be shown in Chrome, Edge, Firefox or on most websites. TIFF to PNG converts the image to PNG, which is lossless like TIFF, so every pixel is kept, and so is transparency. That makes it a good choice for scanned documents, line art and graphics you will edit further. If the file has several pages, the first page is converted; TIFF to PDF keeps every page. The conversion happens inside your browser, so the file never leaves your device.",
    "seoTitle": "TIFF to PNG Converter – Free, Lossless",
    "seoDescription": "Convert TIFF images to lossless PNG in your browser, with every pixel and transparency kept. Free, private, and nothing is uploaded.",
    "keywords": [
      "tiff to png",
      "tif to png",
      "convert tiff to png",
      "tiff to png converter",
      "tiff to png lossless"
    ],
    "howToSteps": [
      {
        "title": "Add your TIFF image",
        "description": "Drop, choose or paste a .tif or .tiff file."
      },
      {
        "title": "Check the preview",
        "description": "Your browser decodes the image on your device."
      },
      {
        "title": "Download the PNG",
        "description": "Save the lossless PNG and open it in any editor."
      }
    ],
    "features": [
      {
        "title": "Lossless",
        "description": "Every pixel of the TIFF page is kept exactly."
      },
      {
        "title": "Transparency kept",
        "description": "Transparent areas of the TIFF stay transparent in the PNG."
      },
      {
        "title": "Most TIFF types",
        "description": "Uncompressed, LZW, Deflate, PackBits, JPEG and black-and-white fax TIFFs all open."
      },
      {
        "title": "Private conversion",
        "description": "The file is converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Will the PNG be smaller than the TIFF?",
        "answer": "Often, especially for uncompressed TIFFs and black-and-white scans. A TIFF that was already compressed may give a PNG of a similar size."
      },
      {
        "question": "What happens to a multi-page TIFF?",
        "answer": "The first page is converted. To keep every page, use TIFF to PDF, which makes one PDF page per TIFF page."
      },
      {
        "question": "Is a very large scan resized?",
        "answer": "Pages larger than about 16 megapixels, such as 4,000 × 4,000 pixels, are reduced to that size so every browser, iPhones included, can process them. Normal scans and photos are not resized."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. The TIFF is decoded and converted in your browser, so it stays on your device."
      }
    ]
  },
  "raw-to-jpg": {
    "name": "RAW to JPG",
    "shortName": "RAW → JPG",
    "tagline": "Convert camera RAW photos (CR2, CR3, NEF, ARW, DNG and more) to full-size JPG. Free, and it runs on your device.",
    "intro": "RAW to JPG turns the RAW files from a camera into JPG photos that open anywhere: on a phone, in an email or on a website. It reads Canon CR2 and CR3, Nikon NEF, Sony ARW, Fujifilm RAF, Olympus ORF, Panasonic RW2, Pentax PEF, DNG and more, and develops each photo the way the camera would by default, with the white balance it recorded, automatic brightness and sRGB colours. The JPG keeps the full size of the sensor. Add several RAW files at once and download them one by one or in a ZIP. The photos are developed in your browser, so they are never uploaded.",
    "seoTitle": "RAW to JPG Converter – CR2, NEF, ARW, DNG, Free",
    "seoDescription": "Convert RAW photos to JPG online for free: Canon CR2 and CR3, Nikon NEF, Sony ARW, DNG and more, at full size and several at once. No upload, no sign-up.",
    "keywords": [
      "raw to jpg",
      "cr2 to jpg",
      "cr3 to jpg",
      "nef to jpg",
      "arw to jpg",
      "dng to jpg",
      "convert raw to jpeg",
      "raw photo converter"
    ],
    "howToSteps": [
      {
        "title": "Add your RAW photos",
        "description": "Drop or choose one or more RAW files from your camera, up to 50 at a time."
      },
      {
        "title": "Choose the quality",
        "description": "92% is selected to begin with, close to a camera's finest JPG setting. Lower it for smaller files."
      },
      {
        "title": "Convert and download",
        "description": "Each photo is developed in turn. Download them one by one or all together in a ZIP."
      }
    ],
    "features": [
      {
        "title": "Full size",
        "description": "The JPG has every pixel of the sensor: a 24 MP RAW becomes a 24 MP JPG."
      },
      {
        "title": "Most cameras",
        "description": "Canon, Nikon, Sony, Fujifilm, Olympus, Panasonic, Pentax, Leica and DNG files, read by LibRaw."
      },
      {
        "title": "Many at once",
        "description": "Up to 50 RAW files in one go, with a ZIP of all the JPGs."
      },
      {
        "title": "Private",
        "description": "The photos are developed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Which cameras and RAW formats work?",
        "answer": "Most cameras from the last twenty years: Canon CR2, CR3 and CRW, Nikon NEF and NRW, Sony ARW, Fujifilm RAF, Olympus and OM System ORF, Panasonic RW2, Pentax PEF, Samsung SRW and DNG files from Leica, Ricoh, Pentax and phones. The decoder is LibRaw, the same one many photo editors use. A camera released in the last few months may not be supported yet."
      },
      {
        "question": "Will the JPG look the same as the camera's own JPG?",
        "answer": "Close, but not identical. The colours and white balance come from the camera, but the camera also adds its own picture style (contrast, sharpening and noise reduction) when it makes a JPG. This converter develops the RAW neutrally, so the result can look a little softer or flatter than the camera's JPG."
      },
      {
        "question": "Is the full resolution kept?",
        "answer": "Yes. The JPG has the full size of the sensor. Only if a phone runs out of memory on a very large file is it saved at half the width and height, and the list says so next to that photo."
      },
      {
        "question": "Are the camera details (EXIF) kept?",
        "answer": "No. The JPG doesn't include the date, camera, lens or location from the RAW file. That makes it safe to share, but if you need those details, keep the RAW file as well."
      },
      {
        "question": "Can I adjust exposure or white balance?",
        "answer": "Not here: this tool converts with the camera's own settings. To edit a RAW photo before converting it, use a RAW editor such as darktable or RawTherapee (both free) or Adobe Lightroom."
      },
      {
        "question": "Are my photos uploaded?",
        "answer": "No. The RAW files are developed in your browser by LibRaw, which runs on your device. The first time, your browser downloads the decoder (about 1.5 MB); the photos stay on your device."
      }
    ]
  },
  "jpg-to-pdf": {
    "name": "JPG to PDF",
    "shortName": "JPG → PDF",
    "tagline": "Turn one or more photos into a single PDF, in the order you choose, with A4 or Letter pages. Nothing is uploaded.",
    "intro": "JPG to PDF puts your photos into one PDF file, one photo per page. It is the quick way to send scanned pages, receipts, notes or ID photos as a single document. Add JPG, PNG, WebP or iPhone HEIC images, put them in order, and choose the page size, orientation and margins. JPG photos are placed into the PDF without being re-compressed, so they keep their original quality. The PDF is created by your browser, so your documents are never uploaded to a server.",
    "seoTitle": "JPG to PDF Converter – Combine Photos, Free",
    "seoDescription": "Convert JPG, PNG and iPhone photos to one PDF in your browser. Reorder pages, choose A4 or Letter. Free, no upload, no watermark.",
    "keywords": [
      "jpg to pdf",
      "image to pdf",
      "convert photo to pdf",
      "png to pdf",
      "combine images into pdf",
      "jpg to pdf converter"
    ],
    "howToSteps": [
      {
        "title": "Add your images",
        "description": "Drop or choose one or more JPG, PNG, WebP or HEIC images. You can add more at any time."
      },
      {
        "title": "Put them in order",
        "description": "Use the up and down buttons to arrange the pages, and remove any you don't need."
      },
      {
        "title": "Choose the page layout",
        "description": "Pick A4, Letter or a page that matches each image, the orientation and the margin."
      },
      {
        "title": "Create the PDF",
        "description": "Download one PDF with every image on its own page."
      }
    ],
    "features": [
      {
        "title": "Many images, one PDF",
        "description": "Combine as many photos as your device can handle into a single document."
      },
      {
        "title": "Original JPG quality",
        "description": "JPG photos are embedded as they are, without another round of compression."
      },
      {
        "title": "A4, Letter or fit to image",
        "description": "Standard paper sizes with automatic orientation, or pages the exact size of each image."
      },
      {
        "title": "Private and watermark-free",
        "description": "The PDF is built on your device, has no watermark, and nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How many images can I add?",
        "answer": "There is no fixed limit. Dozens of phone photos work on most devices; very large batches may run out of memory on older phones."
      },
      {
        "question": "Will the photos lose quality?",
        "answer": "JPG photos are placed into the PDF without re-compression, so they keep their original quality. PNG images stay lossless. WebP and HEIC images are converted to high-quality JPG first, because PDF can't store them directly."
      },
      {
        "question": "Why is my PDF so large?",
        "answer": "The PDF contains your photos at full resolution. To make it smaller, reduce the photos first with Compress Image or Resize Image, then add them here."
      },
      {
        "question": "Will sideways phone photos be rotated correctly?",
        "answer": "Yes. Photos are placed the way they appear on your phone, using the orientation stored in the file."
      },
      {
        "question": "Is my document uploaded?",
        "answer": "No. The PDF is created by your browser on your device, so receipts, IDs and private documents never leave it."
      }
    ]
  },
  "png-to-pdf": {
    "name": "PNG to PDF",
    "shortName": "PNG → PDF",
    "tagline": "Turn PNG images and screenshots into a single PDF, in the order you choose. The conversion runs on your device.",
    "intro": "PNG to PDF combines one or more PNG images, such as screenshots, scans or diagrams, into a single PDF that is easy to email, print or upload. Put the pages in any order, choose A4, Letter or a page that fits each image, and set the orientation and margins. Images keep their full resolution. Everything happens inside your browser, so your images are never uploaded. JPG, WebP and iPhone HEIC photos can go into the same PDF.",
    "seoTitle": "PNG to PDF Converter – Combine Images, Free",
    "seoDescription": "Convert PNG images and screenshots to one PDF in your browser. Reorder pages, pick A4 or Letter. Free, private, nothing uploaded.",
    "keywords": [
      "png to pdf",
      "convert png to pdf",
      "png to pdf converter",
      "screenshot to pdf",
      "combine png into pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PNG images",
        "description": "Drop or choose one or more images. You can add more later."
      },
      {
        "title": "Arrange the pages",
        "description": "Drag or use the arrow buttons to set the order, then choose page size, orientation and margin."
      },
      {
        "title": "Download the PDF",
        "description": "Save one PDF with a page for each image."
      }
    ],
    "features": [
      {
        "title": "Many images, one PDF",
        "description": "Combine screenshots or scans into a single document."
      },
      {
        "title": "Your page order",
        "description": "Reorder the pages before you create the PDF."
      },
      {
        "title": "Page size options",
        "description": "A4, Letter, or each page sized to its image."
      },
      {
        "title": "Private conversion",
        "description": "The PDF is made on your device and nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Do the images lose quality?",
        "answer": "No. Each image is placed in the PDF at its full resolution."
      },
      {
        "question": "Can I mix PNG with other formats?",
        "answer": "Yes. JPG, WebP and iPhone HEIC images can go into the same PDF."
      },
      {
        "question": "What does Fit to image do?",
        "answer": "Each page takes the size and shape of its image, with no white border, which suits screenshots and slides."
      },
      {
        "question": "Are my images uploaded?",
        "answer": "No. The PDF is built in your browser, so the images stay on your device."
      }
    ]
  },
  "heic-to-pdf": {
    "name": "HEIC to PDF",
    "shortName": "HEIC → PDF",
    "tagline": "Turn iPhone HEIC photos, such as receipts and documents, into a single PDF. The conversion runs on your device.",
    "intro": "iPhones save photos as HEIC, but expense forms, schools, banks and offices usually ask for a PDF. HEIC to PDF turns one or more HEIC photos, such as receipts, IDs, forms or handwritten pages, into a single PDF you can upload or email. Put the pages in order and choose A4, Letter or pages sized to each photo. Everything happens inside your browser, so your photos are never uploaded.",
    "seoTitle": "HEIC to PDF Converter – iPhone Photos to PDF, Free",
    "seoDescription": "Convert iPhone HEIC photos into one PDF in your browser. Reorder pages, choose A4 or Letter. Free, private, and nothing is uploaded.",
    "keywords": [
      "heic to pdf",
      "convert heic to pdf",
      "iphone photo to pdf",
      "heif to pdf",
      "heic to pdf converter"
    ],
    "howToSteps": [
      {
        "title": "Add your HEIC photos",
        "description": "Drop or choose one or more .heic or .heif files."
      },
      {
        "title": "Arrange the pages",
        "description": "Set the order, then choose page size, orientation and margin."
      },
      {
        "title": "Download the PDF",
        "description": "Save one PDF with a page for each photo."
      }
    ],
    "features": [
      {
        "title": "Several photos, one PDF",
        "description": "Combine receipts or document pages into a single file."
      },
      {
        "title": "Your page order",
        "description": "Reorder the pages before you create the PDF."
      },
      {
        "title": "Page size options",
        "description": "A4, Letter, or each page sized to its photo."
      },
      {
        "title": "Private conversion",
        "description": "Your photos are converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Is HEIF the same as HEIC?",
        "answer": "For photos, yes. Both .heic and .heif files work here."
      },
      {
        "question": "Can I add JPG or PNG images too?",
        "answer": "Yes. JPG, PNG and WebP images can go into the same PDF."
      },
      {
        "question": "Will the PDF be readable for documents?",
        "answer": "Yes. Photos are placed at full resolution. For the clearest result, photograph documents flat and in good light."
      },
      {
        "question": "Are my photos uploaded?",
        "answer": "No. The HEIC decoder and the PDF builder run in your browser, so your photos stay on your device."
      }
    ]
  },
  "tiff-to-pdf": {
    "name": "TIFF to PDF",
    "shortName": "TIFF → PDF",
    "tagline": "Turn TIFF scans and faxes into a PDF, with every page of a multi-page TIFF kept in order. The conversion runs on your device.",
    "intro": "Scanners and fax programs often save documents as multi-page TIFF files, but most people expect a PDF. TIFF to PDF turns each page of each TIFF into a PDF page, in order, so a scanned contract or a fax becomes one document you can open, email and upload anywhere. Add several files, rearrange the pages, and choose A4, Letter or pages sized to each image. Everything happens inside your browser, so your documents are never uploaded.",
    "seoTitle": "TIFF to PDF Converter – Multi-Page Scans, Free",
    "seoDescription": "Convert TIFF scans and faxes to PDF in your browser. Every page of a multi-page TIFF kept in order. Free, private, nothing uploaded.",
    "keywords": [
      "tiff to pdf",
      "tif to pdf",
      "convert tiff to pdf",
      "multi page tiff to pdf",
      "fax tiff to pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your TIFF files",
        "description": "Drop or choose one or more .tif or .tiff files. Each page appears in the list."
      },
      {
        "title": "Arrange the pages",
        "description": "Set the order, then choose page size, orientation and margin."
      },
      {
        "title": "Download the PDF",
        "description": "Save one PDF with all the pages."
      }
    ],
    "features": [
      {
        "title": "Every page kept",
        "description": "Each page of a multi-page TIFF becomes a PDF page, in order."
      },
      {
        "title": "Fax and scan formats",
        "description": "Black-and-white fax, LZW, Deflate, PackBits and JPEG-compressed TIFFs all open."
      },
      {
        "title": "Your page order",
        "description": "Reorder or remove pages before you create the PDF."
      },
      {
        "title": "Private conversion",
        "description": "Your documents are converted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How many pages can a TIFF have?",
        "answer": "Up to 200 pages per file. Pages after the 200th are left out, so split very long documents into smaller TIFFs first."
      },
      {
        "question": "Can I mix TIFF with other images?",
        "answer": "Yes. JPG, PNG, WebP and iPhone HEIC images can go into the same PDF."
      },
      {
        "question": "Is the text in the PDF searchable?",
        "answer": "No. Each page is placed as an image, as it was in the TIFF. To copy the text, open a page in Image to Text."
      },
      {
        "question": "Are my documents uploaded?",
        "answer": "No. The TIFF is decoded and the PDF is built in your browser, so your documents stay on your device."
      }
    ]
  },
  "pdf-to-jpg": {
    "name": "PDF to JPG",
    "shortName": "PDF → JPG",
    "tagline": "Save every page of a PDF as a JPG or PNG image, one page at a time or all together in a ZIP. Nothing is uploaded.",
    "intro": "PDF to JPG turns the pages of a PDF into images you can post, share in a chat, insert into a slide or upload to a form that only accepts pictures. Choose JPG for small files or PNG for sharp text, and pick the resolution: 72 dpi for screens, 150 dpi for most uses, or 300 dpi for printing. Download a single page or every page at once in a ZIP file. The PDF is opened by your browser on your device, so private documents are never uploaded.",
    "seoTitle": "PDF to JPG Converter – Every Page, Free",
    "seoDescription": "Convert PDF pages to JPG or PNG images in your browser. Choose 72 to 600 dpi and download one page, chosen pages or all as a ZIP. Free, no upload.",
    "keywords": [
      "pdf to jpg",
      "pdf to image",
      "convert pdf to jpg",
      "pdf to png",
      "pdf page to image",
      "save pdf as jpg"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF file. Its pages appear as previews."
      },
      {
        "title": "Choose format and resolution",
        "description": "Pick JPG or PNG, and 72, 150, 300 or 600 dpi."
      },
      {
        "title": "Download",
        "description": "Save a single page, or download every page together in a ZIP file."
      }
    ],
    "features": [
      {
        "title": "Every page or just one",
        "description": "Download the page you need, typed pages such as 2-5, or all pages at once as a ZIP."
      },
      {
        "title": "Print-quality resolution",
        "description": "Render at up to 600 dpi for sharp text, printing and OCR."
      },
      {
        "title": "JPG or PNG",
        "description": "JPG for small files, PNG for crisp text and diagrams."
      },
      {
        "title": "Private documents stay private",
        "description": "The PDF is opened on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Which resolution should I pick?",
        "answer": "150 dpi suits most uses, from sharing to slides. Choose 300 dpi to print, 600 dpi for fine print or OCR, and 72 dpi for the smallest files. Higher resolutions take longer and make larger files; on phones, very large pages may come out a little smaller."
      },
      {
        "question": "JPG or PNG?",
        "answer": "JPG gives much smaller files and is best for pages with photos. PNG keeps text and line drawings perfectly sharp, but files are larger."
      },
      {
        "question": "Can I convert a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool will tell you. Open it in a PDF reader with the password, save an unprotected copy, and try that copy."
      },
      {
        "question": "Will the text still be selectable?",
        "answer": "No. Each page becomes a picture, so the text can't be selected or searched. Keep the original PDF if you need the text."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is read and rendered by your browser, so contracts, statements and other private documents never leave your device."
      }
    ]
  },
  "pdf-to-png": {
    "name": "PDF to PNG",
    "shortName": "PDF → PNG",
    "tagline": "Save every page of a PDF as a sharp, lossless PNG image, one page at a time or all in a ZIP. The conversion runs on your device.",
    "intro": "PDF to PNG turns each page of a PDF into a PNG image. PNG is lossless, so text, lines and diagrams stay perfectly sharp, which makes it the right choice for slides, documents and charts you want to put into a presentation, a design or a web page. Choose the resolution, then download single pages or every page together in a ZIP. The PDF is opened inside your browser and never uploaded.",
    "seoTitle": "PDF to PNG Converter – Free, High Quality",
    "seoDescription": "Convert PDF pages to sharp PNG images in your browser. Choose 72 to 600 DPI, download one page, chosen pages or all. Free and private.",
    "keywords": [
      "pdf to png",
      "convert pdf to png",
      "pdf to png converter",
      "pdf page to image",
      "pdf to high resolution png",
      "pdf to png high quality",
      "pdf to png converter free"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF file. Its pages appear as thumbnails."
      },
      {
        "title": "Choose the resolution",
        "description": "150 DPI suits screens. Use 300 DPI for printing, 600 DPI for fine detail."
      },
      {
        "title": "Download the pages",
        "description": "Save one page as a PNG, or all pages together in a ZIP."
      }
    ],
    "features": [
      {
        "title": "Sharp text and lines",
        "description": "PNG is lossless, so small text and fine lines stay crisp."
      },
      {
        "title": "Choice of resolution",
        "description": "72, 150, 300 or 600 DPI, for anything from web previews to fine print."
      },
      {
        "title": "Every page at once",
        "description": "Download all pages in one ZIP, named in page order."
      },
      {
        "title": "Private conversion",
        "description": "The PDF is opened on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "PNG or JPG for PDF pages?",
        "answer": "PNG keeps text and diagrams perfectly sharp. JPG makes smaller files and suits pages that are mostly photos. You can switch to JPG in the same tool."
      },
      {
        "question": "How do I convert a PDF to a high-quality PNG?",
        "answer": "Choose 300 DPI, or 600 DPI for fine detail or OCR; 150 DPI looks good on screen. PNG is lossless, so text and lines are not blurred by compression. Higher settings make larger files."
      },
      {
        "question": "How do I convert a PDF to PNG on a Mac?",
        "answer": "Open this page in Safari, Chrome or any other browser and add the PDF; every page is converted at once. Preview can also save a PNG with File › Export, but only of the page you are on."
      },
      {
        "question": "Can I convert a password-protected PDF?",
        "answer": "Not if it needs a password to open. Open it in a PDF reader, save a copy without the password and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is read and drawn by your browser, so it stays on your device."
      }
    ]
  },
  "merge-images": {
    "name": "Merge Images",
    "shortName": "Merge",
    "tagline": "Join photos side by side, stacked, or in a grid, with spacing and a background color, and save one image.",
    "intro": "Merge Images combines several pictures into one: side by side for before-and-after comparisons, stacked for long screenshots and step-by-step guides, or in a grid for a simple collage. Put the images in order, choose the gap between them and the background color, and let the tool match their heights or widths so the edges line up. Save the result as JPG, PNG or WebP. All of it happens in your browser, so your photos are never uploaded.",
    "seoTitle": "Merge Images Online – Combine Photos, Free",
    "seoDescription": "Combine photos side by side, vertically or in a grid in your browser. Add spacing and a background color. Free, private, no upload.",
    "keywords": [
      "merge images",
      "combine images",
      "join photos",
      "put two pictures side by side",
      "photo collage maker",
      "stitch images vertically"
    ],
    "howToSteps": [
      {
        "title": "Add your images",
        "description": "Drop or choose two or more JPG, PNG, WebP or HEIC images."
      },
      {
        "title": "Arrange them",
        "description": "Use the up and down buttons to set the order, and remove any you don't need."
      },
      {
        "title": "Choose the layout",
        "description": "Side by side, stacked, or a grid with the number of columns you want, plus the spacing and background."
      },
      {
        "title": "Download",
        "description": "Save the merged image as JPG, PNG or WebP."
      }
    ],
    "features": [
      {
        "title": "Three layouts",
        "description": "Horizontal for comparisons, vertical for screenshots and guides, and a grid for collages."
      },
      {
        "title": "Edges that line up",
        "description": "Match heights or widths automatically, or keep every image at its original size."
      },
      {
        "title": "Spacing and background",
        "description": "Set the gap between images and fill it with any color, or keep it transparent in PNG and WebP."
      },
      {
        "title": "Private",
        "description": "Images are merged on your device and are never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How many images can I merge?",
        "answer": "As many as you like, within your device's memory. Very large results are scaled down automatically to stay within the size browsers can save."
      },
      {
        "question": "What does Match sizes do?",
        "answer": "In a row, every image is scaled to the same height; in a column, to the same width; in a grid, every image fills a cell of the same size. Turn it off to keep each image at its original size."
      },
      {
        "question": "Can the background be transparent?",
        "answer": "Yes. Choose Transparent and save as PNG or WebP. JPG can't store transparency, so it uses the background color instead."
      },
      {
        "question": "How do I make a before-and-after image?",
        "answer": "Add the two photos, choose Side by side, keep Match sizes on, and add a small gap. The two images will have the same height."
      },
      {
        "question": "Are my images uploaded?",
        "answer": "No. The images are combined by your browser on your device."
      }
    ]
  },
  "merge-pdf": {
    "name": "Merge PDF",
    "shortName": "Merge PDF",
    "tagline": "Combine several PDF files into one, in the order you choose. The files are merged on your device.",
    "intro": "Merge PDF joins two or more PDF files into a single document. Add the files, put them in order with the move buttons, check the first page of each, and download one PDF with every page in sequence. It is the quick way to send a report with its appendices, several scanned pages, or a set of invoices as one file. The merging happens in your browser, so your documents are never uploaded to a server. Switch to Pages to see every page of every file in one grid, then move, rotate or delete single pages before you merge.",
    "seoTitle": "Merge PDF Files Online – Free, No Upload",
    "seoDescription": "Combine PDF files into one in your browser. Put them in any order and download a single PDF. Free, private, no upload, no watermark.",
    "keywords": [
      "merge pdf",
      "combine pdf",
      "join pdf files",
      "merge pdf online free",
      "combine pdf files into one",
      "pdf merger"
    ],
    "howToSteps": [
      {
        "title": "Add your PDFs",
        "description": "Drop or choose two or more PDF files. You can add more at any time."
      },
      {
        "title": "Put them in order",
        "description": "Use the up and down buttons to arrange the files, and remove any you don't need."
      },
      {
        "title": "Download",
        "description": "Save one PDF that contains every page, file after file."
      }
    ],
    "features": [
      {
        "title": "Any number of files",
        "description": "Combine as many PDFs as your device can handle, with the total page count shown."
      },
      {
        "title": "Your order",
        "description": "Arrange files with buttons that also work from the keyboard and screen readers."
      },
      {
        "title": "Pages unchanged",
        "description": "Pages are copied as they are, without re-compression, so text stays sharp and searchable."
      },
      {
        "title": "Private and free",
        "description": "Files are merged on your device, with no upload, no sign-up and no watermark."
      }
    ],
    "faqs": [
      {
        "question": "Is there a limit on how many files I can merge?",
        "answer": "There is no fixed limit. Dozens of normal PDFs work on most devices; very large files may be slow on older phones."
      },
      {
        "question": "Will links and bookmarks still work?",
        "answer": "Yes. Links on the pages and each file’s bookmark list (the outline in a PDF reader’s side panel) are kept and point into the merged file. If you leave out a page, its links and bookmarks go with it."
      },
      {
        "question": "Does merging reduce quality?",
        "answer": "No. The pages are copied as they are, so text, images and vector graphics look exactly the same."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "split-pdf": {
    "name": "Split PDF",
    "shortName": "Split PDF",
    "tagline": "Split a PDF by page ranges, every few pages, or into single pages. It runs on your device.",
    "intro": "Split PDF breaks one PDF into several smaller ones. Type page ranges such as 1-3, 5, 8- to get a file for each range, split every few pages to cut a long scan into equal parts, or save every page as its own PDF. The tool lists the files you will get before you download them, and several files come together in one ZIP. Splitting happens in your browser, so the document never leaves your device.",
    "seoTitle": "Split PDF Online – By Pages or Ranges, Free",
    "seoDescription": "Split a PDF into separate files by page ranges, every N pages, or single pages, in your browser. Free, private and nothing is uploaded.",
    "keywords": [
      "split pdf",
      "split pdf pages",
      "separate pdf pages",
      "split pdf online free",
      "divide pdf",
      "pdf splitter"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF. Its pages appear as previews."
      },
      {
        "title": "Choose how to split",
        "description": "Enter page ranges, choose a number of pages per file, or split every page."
      },
      {
        "title": "Check the list",
        "description": "The panel shows each file you will get and its pages."
      },
      {
        "title": "Download",
        "description": "Save one PDF, or a ZIP when there are several files."
      }
    ],
    "features": [
      {
        "title": "Three ways to split",
        "description": "Custom ranges, equal groups of pages, or one page per file."
      },
      {
        "title": "See before you save",
        "description": "Every resulting file and its page numbers are listed first."
      },
      {
        "title": "One ZIP download",
        "description": "Several files arrive together, named by their pages."
      },
      {
        "title": "Private",
        "description": "The PDF is split on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How do I write page ranges?",
        "answer": "Separate ranges with commas. 1-3 means pages 1 to 3, 5 means page 5 only, and 8- means page 8 to the end. Each range becomes its own PDF."
      },
      {
        "question": "Can I get one PDF with only some pages?",
        "answer": "Yes. Enter a single range, such as 2-4, to download just those pages. Extract PDF Pages also lets you pick pages by clicking them."
      },
      {
        "question": "Does splitting change the pages?",
        "answer": "No. Pages are copied as they are, so text stays sharp and searchable."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "extract-pdf-pages": {
    "name": "Extract PDF Pages",
    "shortName": "Extract Pages",
    "tagline": "Pick the pages you need from a PDF and save them as a new PDF. It runs on your device.",
    "intro": "Extract PDF Pages lets you choose pages from a PDF by their previews and save only those pages as a new document. It is useful for sending one chapter of a long report, the signed page of a contract, or a single statement from a bundle. Tick the pages you want, or use Select all and clear the few you don't, then download. The original file isn't changed, and everything happens in your browser.",
    "seoTitle": "Extract Pages from PDF – Free, No Upload",
    "seoDescription": "Choose pages from a PDF by their previews and save them as a new PDF, in your browser. Free, private, and nothing is uploaded.",
    "keywords": [
      "extract pages from pdf",
      "extract pdf pages",
      "save pdf pages",
      "select pages from pdf",
      "pdf page extractor"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF to see all of its pages."
      },
      {
        "title": "Tick the pages you want",
        "description": "Use the checkbox under each page, or type page numbers such as 1-3, 5."
      },
      {
        "title": "Download",
        "description": "Save one new PDF with those pages in their original order, or one PDF per page in a ZIP."
      }
    ],
    "features": [
      {
        "title": "Pick by preview",
        "description": "See every page before you choose."
      },
      {
        "title": "Keyboard friendly",
        "description": "Every page has a labelled checkbox, so no mouse is needed."
      },
      {
        "title": "Pages unchanged",
        "description": "Chosen pages are copied as they are, with sharp, searchable text."
      },
      {
        "title": "Private",
        "description": "Pages are extracted on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does it change my original PDF?",
        "answer": "No. A new PDF is created with the pages you picked; the original file stays as it was."
      },
      {
        "question": "Can I change the order of the pages?",
        "answer": "Extracted pages keep their original order. To reorder, rotate or delete pages, use Organize PDF."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "organize-pdf": {
    "name": "Organize PDF",
    "shortName": "Organize PDF",
    "tagline": "Reorder, rotate and delete PDF pages, add blank pages or pages from another PDF, then save. It runs on your device.",
    "intro": "Organize PDF shows every page of a PDF so you can put it in shape: move pages earlier or later, turn sideways scans upright, and delete blank or unwanted pages. Each page has its own buttons, which also work from the keyboard, and with a mouse you can drag pages into place. Undo all changes puts everything back. When it looks right, download the new PDF. All of this happens in your browser, so the document is never uploaded. You can also insert blank pages, or the pages of another PDF, after any page.",
    "seoTitle": "Organize PDF Pages – Reorder, Rotate, Delete",
    "seoDescription": "Reorder, rotate and delete PDF pages in your browser, with page previews. Download the new PDF. Free, private, nothing is uploaded.",
    "keywords": [
      "organize pdf",
      "reorder pdf pages",
      "rearrange pdf pages",
      "delete pdf pages",
      "remove pages from pdf",
      "sort pdf pages"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF to see all of its pages."
      },
      {
        "title": "Arrange the pages",
        "description": "Use the buttons under each page to move it, rotate it or delete it, or drag pages into place."
      },
      {
        "title": "Download",
        "description": "Save the reorganized PDF. Undo all changes starts again from the original."
      }
    ],
    "features": [
      {
        "title": "Move, rotate, delete",
        "description": "Every page operation in one view, with previews that update as you go."
      },
      {
        "title": "Drag or buttons",
        "description": "Drag with a mouse, or use the buttons, which also work with a keyboard and screen readers."
      },
      {
        "title": "Lossless",
        "description": "Pages are rearranged, not re-rendered, so text stays sharp and searchable."
      },
      {
        "title": "Private",
        "description": "The PDF is reorganized on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does rotating a page reduce quality?",
        "answer": "No. Rotation is stored as a page setting, so nothing is redrawn or compressed."
      },
      {
        "question": "Can I undo a change?",
        "answer": "Yes. Undo all changes returns every page to its original position and rotation. Your original file is never changed."
      },
      {
        "question": "Can I add pages from another PDF?",
        "answer": "Yes. Set where they go under Insert new pages after page, then choose Add pages from another PDF. Its pages are added there, and you can move, rotate or delete them like the others."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "rotate-pdf": {
    "name": "Rotate PDF",
    "shortName": "Rotate PDF",
    "tagline": "Turn every page, the pages you choose, or each page its own way. It runs on your device.",
    "intro": "Rotate PDF fixes pages that open sideways or upside down, a common problem with scanned documents and photos saved as PDF. Choose 90 degrees right, 180 degrees or 90 degrees left, and apply it to all pages or only to the pages you tick. The previews show the result before you download. The rotation is stored as a page setting, so text and images keep their full quality, and nothing leaves your browser.",
    "seoTitle": "Rotate PDF Pages Online – Free, Permanent",
    "seoDescription": "Rotate all pages or selected pages of a PDF by 90 or 180 degrees in your browser, and save it permanently. Free, private, no upload.",
    "keywords": [
      "rotate pdf",
      "rotate pdf pages",
      "turn pdf sideways",
      "rotate pdf and save",
      "fix upside down pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF to see its pages."
      },
      {
        "title": "Choose the rotation",
        "description": "Pick 90° right, 180° or 90° left for all or ticked pages, or choose Page by page and turn each one."
      },
      {
        "title": "Download",
        "description": "Save the PDF with the pages turned for good."
      }
    ],
    "features": [
      {
        "title": "All, selected or each page",
        "description": "Fix one sideways scan without touching the rest, or turn each page its own way."
      },
      {
        "title": "Live preview",
        "description": "Page previews turn as you choose, before anything is saved."
      },
      {
        "title": "No quality loss",
        "description": "Rotation is a page setting, so nothing is redrawn."
      },
      {
        "title": "Private",
        "description": "The PDF is rotated on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Is the rotation saved permanently?",
        "answer": "Yes. The downloaded PDF opens with the pages turned in every PDF reader."
      },
      {
        "question": "Can I rotate pages by different amounts?",
        "answer": "Yes. Choose Page by page and press the rotate button under each page until it is the right way up, then download."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "add-page-numbers-pdf": {
    "name": "Add Page Numbers to PDF",
    "shortName": "Page Numbers",
    "tagline": "Number the pages of a PDF, with the position, format and starting number you choose. It runs on your device.",
    "intro": "Add Page Numbers puts a number on every page of a PDF, which reports, theses and printed handouts often need. Choose one of six positions at the top or bottom, a format (1, 1 / N or – 1 –), the starting number, the text size and the distance from the edge. You can also leave the first page, such as a cover, unnumbered. A preview shows how the number will look. The numbers are added in your browser, so the document is never uploaded. You can also write your own text, such as “Page 1 of 10”, and number only some of the pages.",
    "seoTitle": "Add Page Numbers to PDF – Free, No Upload",
    "seoDescription": "Number PDF pages in your browser: choose the position, format and start number, and skip the cover page. Free, private, no upload.",
    "keywords": [
      "add page numbers to pdf",
      "number pdf pages",
      "pdf page numbering",
      "insert page numbers pdf",
      "paginate pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF to number."
      },
      {
        "title": "Choose the style",
        "description": "Pick the position, format, starting number, size and distance from the edge."
      },
      {
        "title": "Skip the cover if needed",
        "description": "Tick the option to leave the first page without a number."
      },
      {
        "title": "Download",
        "description": "Save the numbered PDF."
      }
    ],
    "features": [
      {
        "title": "Six positions",
        "description": "Top or bottom, on the left, centre or right."
      },
      {
        "title": "Three formats",
        "description": "Plain numbers, “1 / 12” style, or “– 1 –”."
      },
      {
        "title": "Any starting number",
        "description": "Continue numbering from another document, and skip a cover page."
      },
      {
        "title": "Private",
        "description": "Numbers are added on your device; nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I start from a number other than 1?",
        "answer": "Yes. Set Start at to any number, for example to continue from a previous chapter."
      },
      {
        "question": "Will the numbers cover my content?",
        "answer": "They are placed in the page margin. If your pages have very small margins, choose a smaller distance from the edge or a smaller text size."
      },
      {
        "question": "Why are the numbers sideways on some pages?",
        "answer": "Some PDFs store pages rotated. The number follows the page's stored orientation, so on those pages it may appear turned. Fix the rotation with Rotate PDF or Organize PDF first."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "watermark-pdf": {
    "name": "Watermark PDF",
    "shortName": "Watermark PDF",
    "tagline": "Stamp text or a logo on PDF pages, then drag it into place. It runs on your device.",
    "intro": "Watermark PDF adds a stamp such as CONFIDENTIAL, DRAFT, your name or your logo to the pages of a PDF. Type the text in any language or choose a logo image, then set its size, opacity and angle and drag it to where you want it on the page preview, or use the position sliders. Apply it to every page or to a range of pages. The watermark is added in your browser, so the document is never uploaded. Repeat it across the whole page, or put it behind the text so the words stay fully readable.",
    "seoTitle": "Watermark PDF Online – Text or Logo, Free",
    "seoDescription": "Add a text or logo watermark to PDF pages in your browser. Set size, opacity and angle, and drag it into place. Free, private, no upload.",
    "keywords": [
      "watermark pdf",
      "add watermark to pdf",
      "pdf watermark",
      "stamp pdf",
      "add logo to pdf",
      "confidential watermark pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF to stamp."
      },
      {
        "title": "Create the watermark",
        "description": "Type the text and pick its color, or choose a logo image."
      },
      {
        "title": "Place it",
        "description": "Set the size, opacity and angle, then drag it on the preview or use the sliders. Tick Repeat across the page for a pattern over the whole page."
      },
      {
        "title": "Download",
        "description": "Choose all pages or a range, and save the watermarked PDF."
      }
    ],
    "features": [
      {
        "title": "Text in any language",
        "description": "The text is drawn as an image, so every script and accent appears correctly."
      },
      {
        "title": "Logo watermarks",
        "description": "Use a PNG, JPG, WebP or SVG logo."
      },
      {
        "title": "Drag into place",
        "description": "Move the watermark on the page preview, or use sliders that also work with a keyboard."
      },
      {
        "title": "Private",
        "description": "The watermark is added on your device; nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can the watermark be removed later?",
        "answer": "It is added as an image on the page, on top of the text or behind it. Someone with a PDF editor could still remove it, so a watermark discourages copying rather than preventing it."
      },
      {
        "question": "Can I watermark only some pages?",
        "answer": "Yes. Choose Pages and enter a range such as 1-3, 5."
      },
      {
        "question": "Does the watermark cover the text?",
        "answer": "Not if you tick Behind the text and pictures: the text stays on top. On top of the page, lower the opacity to keep it readable; 15–30% is typical for diagonal watermarks. A scanned page is one picture, so use the on-top option for scans."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "sign-pdf": {
    "name": "Sign PDF",
    "shortName": "Sign PDF",
    "tagline": "Draw, type or upload your signature and place it on any page of a PDF. It runs on your device.",
    "intro": "Sign PDF puts your handwritten signature on a document without printing and scanning it. Draw the signature with a mouse, finger or stylus, type your name, or use a photo of your signature, whose white background can be made transparent. Then choose the page, set the size, and drag the signature into place or use the position sliders. The signature is added in your browser, so the document and your signature are never uploaded. Add initials, the date or other text too, on as many pages as you need.",
    "seoTitle": "Sign PDF Online – Free, No Upload",
    "seoDescription": "Sign a PDF in your browser: draw, type or upload your signature and place it on any page. Free, private, and nothing is uploaded.",
    "keywords": [
      "sign pdf",
      "sign pdf online free",
      "add signature to pdf",
      "esign pdf",
      "draw signature on pdf",
      "electronic signature pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the document to sign."
      },
      {
        "title": "Create your signature",
        "description": "Draw it, type your name, or choose a photo of your signature."
      },
      {
        "title": "Place it",
        "description": "Pick the page, set the size, and drag the signature where it belongs, or use the sliders."
      },
      {
        "title": "Download",
        "description": "Save the signed PDF."
      }
    ],
    "features": [
      {
        "title": "Three ways to sign",
        "description": "Draw, type or upload, in blue or black ink."
      },
      {
        "title": "Clean signatures from photos",
        "description": "The paper background of a signature photo can be made transparent."
      },
      {
        "title": "Precise placement",
        "description": "Drag on the preview, or use sliders that also work with a keyboard."
      },
      {
        "title": "Private",
        "description": "Your document and signature stay on your device."
      }
    ],
    "faqs": [
      {
        "question": "Is this a legally binding digital signature?",
        "answer": "It adds an image of your signature, like signing on paper. It is not a certified digital signature with a certificate. Many everyday forms accept it, but contracts that require a certified electronic signature need a dedicated signing service."
      },
      {
        "question": "Can I sign on more than one page?",
        "answer": "Yes. Add your signature, initials, the date or a line of text as many times as you need, on any page; “Copy to every page” puts initials on each page in one go. Everything is saved in one download."
      },
      {
        "question": "Is my signature saved anywhere?",
        "answer": "No. It exists only in your browser while the page is open and inside the PDF you download."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "fill-pdf-form": {
    "name": "Fill PDF Form",
    "shortName": "Fill Form",
    "tagline": "Fill in the fields of a PDF form and save it, optionally locked. It runs on your device.",
    "intro": "Fill PDF Form finds the fillable fields in a PDF form, such as text boxes, checkboxes and drop-down lists, and shows each one with its name so you can complete them quickly. Download the filled PDF, or flatten it so the answers become part of the page and can no longer be changed. It is handy for application forms, tax forms and registration documents. The form is filled in your browser, so your personal details are never uploaded.",
    "seoTitle": "Fill PDF Form Online – Free, Private",
    "seoDescription": "Fill in fillable PDF forms in your browser: text fields, checkboxes and lists. Flatten to lock answers. Free, private, no upload.",
    "keywords": [
      "fill pdf form",
      "fill out pdf online",
      "fillable pdf",
      "complete pdf form",
      "pdf form filler"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF form",
        "description": "Drop or choose a PDF that has fillable fields."
      },
      {
        "title": "Fill in the fields",
        "description": "Type in text fields, tick checkboxes and choose from lists."
      },
      {
        "title": "Lock it if needed",
        "description": "Tick Flatten to make the answers part of the page."
      },
      {
        "title": "Download",
        "description": "Save the completed form."
      }
    ],
    "features": [
      {
        "title": "Every common field",
        "description": "Text boxes, multi-line text, checkboxes, radio buttons and drop-down lists."
      },
      {
        "title": "Flatten option",
        "description": "Lock the answers so the form can't be edited afterwards."
      },
      {
        "title": "Accessible fields",
        "description": "Each field is a normal labelled input that works with keyboards and screen readers."
      },
      {
        "title": "Private",
        "description": "Your answers stay on your device; nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why does it say my PDF has no fillable fields?",
        "answer": "Some forms are just printed pages without real form fields, and some use an older format (XFA) that this tool can't read. For forms without fields, add a signature with Sign PDF or print and fill by hand."
      },
      {
        "question": "What does Flatten do?",
        "answer": "It turns the answers into ordinary page content. The form looks the same, but nobody can change the answers or the fields."
      },
      {
        "question": "Are signature fields supported?",
        "answer": "Signature and button fields are skipped. Use Sign PDF to place your signature on the page."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "remove-pdf-metadata": {
    "name": "Remove PDF Metadata",
    "shortName": "PDF Metadata",
    "tagline": "See and remove the author, title, software and dates hidden in a PDF. It runs on your device.",
    "intro": "PDF files often carry hidden details: the author's name, the document title, the software that made it, and when it was created and changed. Remove PDF Metadata shows what is stored in your file and downloads a copy without it, which is useful before sharing a document publicly or sending a CV. The pages themselves are not changed. Everything happens in your browser, so the document never leaves your device.",
    "seoTitle": "Remove PDF Metadata – See and Delete, Free",
    "seoDescription": "See the author, title, software and dates hidden in a PDF, and remove them in your browser. Free, private, and nothing is uploaded.",
    "keywords": [
      "remove pdf metadata",
      "pdf metadata remover",
      "delete pdf author",
      "clean pdf metadata",
      "view pdf metadata"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF to see the information stored in it."
      },
      {
        "title": "Review what was found",
        "description": "The list shows the title, author, software, dates and XMP metadata."
      },
      {
        "title": "Download the clean copy",
        "description": "Save a copy with that information removed."
      }
    ],
    "features": [
      {
        "title": "See before you remove",
        "description": "Every stored detail is listed with its value."
      },
      {
        "title": "Document info and XMP",
        "description": "Both places PDFs keep metadata are cleared."
      },
      {
        "title": "Pages untouched",
        "description": "Text, images and layout stay exactly the same."
      },
      {
        "title": "Private",
        "description": "The PDF is cleaned on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "What exactly is removed?",
        "answer": "The document information (title, author, subject, keywords, creating software, producer and dates) and the XMP metadata stream."
      },
      {
        "question": "Does it remove everything personal from the PDF?",
        "answer": "No. Text on the pages, comments, and details inside embedded images (such as photo EXIF data) are not changed. Check the content itself before sharing."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "crop-pdf": {
    "name": "Crop PDF",
    "shortName": "Crop PDF",
    "tagline": "Trim the margins of every page in a PDF, or only the pages you choose. It runs on your device.",
    "intro": "Crop PDF trims the edges of every page, removing wide white margins, scanner borders or printer marks so the content fills the screen when reading on a phone. Set how much to trim from the top, right, bottom and left, and the preview shows which part of the page stays. The crop is stored as a page setting, so text keeps its full quality. Everything happens in your browser, so the document is never uploaded.",
    "seoTitle": "Crop PDF Online – Trim Page Margins, Free",
    "seoDescription": "Trim PDF page margins in your browser with a live preview. Remove white borders and scanner edges. Free, private, nothing is uploaded.",
    "keywords": [
      "crop pdf",
      "crop pdf pages",
      "trim pdf margins",
      "remove pdf margins",
      "cut pdf page"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF to crop."
      },
      {
        "title": "Set the margins",
        "description": "Use the sliders for each side; the preview shows what stays."
      },
      {
        "title": "Download",
        "description": "Choose all pages, the page in the preview or page numbers, then save the PDF."
      }
    ],
    "features": [
      {
        "title": "Four-side control",
        "description": "Trim the top, right, bottom and left separately."
      },
      {
        "title": "Live preview",
        "description": "The trimmed area is shaded on the first page."
      },
      {
        "title": "No quality loss",
        "description": "Pages are not redrawn, so text stays sharp and searchable."
      },
      {
        "title": "Private",
        "description": "The PDF is cropped on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does cropping make the file smaller?",
        "answer": "No. The trimmed area is hidden, not deleted, so the file size stays about the same. A PDF editor can still show the hidden area."
      },
      {
        "question": "Can I crop pages differently?",
        "answer": "Yes. Under Apply to, choose This page, or Pages and type numbers such as 1-3, 5. To give other pages different margins, crop the downloaded PDF again."
      },
      {
        "question": "Can I use a password-protected PDF?",
        "answer": "Not yet. If a PDF needs a password to open, the tool tells you. Open it in a PDF reader with the password, save a copy without it, and use that copy."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and changed by your browser on your device, so contracts, statements and other private documents never leave it."
      }
    ]
  },
  "edit-pdf": {
    "name": "Edit PDF",
    "shortName": "Edit PDF",
    "tagline": "Add text, images, highlights, drawings, shapes and links to a PDF, or white out and redact parts of it. Free, and it runs on your device.",
    "intro": "Edit PDF opens your document page by page and lets you add to it: type text in any size and color, place a logo or stamp, highlight or underline lines, draw freehand, add boxes, circles and arrows, and make areas open a website. Whiteout covers what you don't want to show, and Redact removes private details from the file for good. Move, resize and delete what you added, undo any step, then download the edited PDF. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Edit PDF Online – Free PDF Editor, No Upload",
    "seoDescription": "Edit PDFs in your browser: add text, images, highlights, drawings, shapes and links, white out or redact. Free, no sign-up, nothing uploaded.",
    "keywords": [
      "edit pdf",
      "pdf editor",
      "edit pdf online free",
      "add text to pdf",
      "annotate pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF. Its pages open in the editor."
      },
      {
        "title": "Add what you need",
        "description": "Pick a tool, then tap or drag on the page. Move, resize or delete anything you added."
      },
      {
        "title": "Download the PDF",
        "description": "Save the edited copy. Your original file is not changed."
      }
    ],
    "features": [
      {
        "title": "Everything in one editor",
        "description": "Text, images, highlights, drawings, shapes, links, whiteout and redaction are all in the same editor, so you can combine them."
      },
      {
        "title": "Undo and redo",
        "description": "Move, resize or delete anything you added, and undo a step if you change your mind."
      },
      {
        "title": "Real redaction",
        "description": "Redacted areas are removed from the file, not just covered."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I change the text that is already in the PDF?",
        "answer": "Not directly. Cover it with Whiteout and type the new text on top. The old text stays in the file underneath, so use Redact for anything private."
      },
      {
        "question": "Is the text I add searchable?",
        "answer": "Yes. Text you type is real PDF text, so it can be selected, searched and copied, except on pages you redact."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "add-text-to-pdf": {
    "name": "Add Text to PDF",
    "shortName": "Add Text",
    "tagline": "Type text anywhere on a PDF page, in the font, size and color you choose. Free, and it runs on your device.",
    "intro": "Add Text to PDF lets you write on a document without printing it: fill in a form that has no fields, add a note, a date or an address, or label a drawing. Tap where the text should start, type it, then choose the font, size, color and bold. Drag the text to fine-tune its position, and add as many pieces of text on as many pages as you need. The text you add is real PDF text, so it stays sharp and can be searched. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Add Text to PDF – Free, Type on Any PDF",
    "seoDescription": "Type text anywhere on a PDF in your browser. Choose font, size and color, place it exactly, and download. Free and private, nothing uploaded.",
    "keywords": [
      "add text to pdf",
      "type on pdf",
      "write on pdf",
      "insert text in pdf",
      "pdf text editor"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Tap where the text goes",
        "description": "Type it in the box, then choose the font, size and color. Drag it into place."
      },
      {
        "title": "Download the PDF",
        "description": "Save the copy with your text added."
      }
    ],
    "features": [
      {
        "title": "Your font, size and color",
        "description": "Sans, serif or typewriter-style mono, from 6 to 72 points, bold or regular, in any color."
      },
      {
        "title": "Many languages",
        "description": "Latin, Greek, Cyrillic, Japanese and Korean text can all be written."
      },
      {
        "title": "Sharp, searchable text",
        "description": "The text is real PDF text, not a picture of it."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I fill in a form that has no fields?",
        "answer": "Yes. Tap on each blank line and type. For PDFs with real form fields, Fill PDF Form is quicker."
      },
      {
        "question": "Can I change the text that is already in the PDF?",
        "answer": "Not directly. Cover it with Whiteout and type the new text on top. The old text stays in the file underneath, so use Redact for anything private."
      },
      {
        "question": "Can I write on several pages?",
        "answer": "Yes. Switch pages with the arrows above the page; your additions on each page are kept."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "add-image-to-pdf": {
    "name": "Add Image to PDF",
    "shortName": "Add Image",
    "tagline": "Place a logo, photo or stamp image on any page of a PDF and size it. Free, and it runs on your device.",
    "intro": "Add Image to PDF puts a picture onto a page of your document: a company logo on a letter, a stamp or seal on a certificate, a photo on a form, or a scanned signature. Tap where the image should go and choose it from your device. Drag it into place and pull the corner to resize it; the proportions are kept. JPG, PNG with transparency, WebP, GIF, TIFF and iPhone HEIC images all work. Everything happens inside your browser, so neither the PDF nor the image is uploaded.",
    "seoTitle": "Add Image to PDF – Insert Logo or Photo, Free",
    "seoDescription": "Insert a logo, photo or stamp into a PDF in your browser. Drag to place, resize, and download. JPG, PNG, HEIC. Free, nothing uploaded.",
    "keywords": [
      "add image to pdf",
      "insert image into pdf",
      "add logo to pdf",
      "add picture to pdf",
      "put image on pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF and go to the page you want."
      },
      {
        "title": "Add the image",
        "description": "Tap the page where it should go and choose an image. Drag it and resize it from the corner."
      },
      {
        "title": "Download the PDF",
        "description": "Save the copy with the image added."
      }
    ],
    "features": [
      {
        "title": "Transparency kept",
        "description": "A PNG logo with a transparent background stays transparent on the page."
      },
      {
        "title": "Any image format",
        "description": "JPG, PNG, WebP, GIF, TIFF and iPhone HEIC images can be placed."
      },
      {
        "title": "Proportions kept",
        "description": "Resizing keeps the image's shape, so it never looks stretched."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Will the image look sharp?",
        "answer": "Images are placed at up to 2,000 pixels across, which stays sharp when printed at normal sizes."
      },
      {
        "question": "Can I put the same logo on every page?",
        "answer": "To repeat a logo on every page, Watermark PDF does it in one step. Here you place images one by one."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "highlight-pdf": {
    "name": "Highlight PDF",
    "shortName": "Highlight",
    "tagline": "Highlight, underline or strike through text in a PDF. Free, and it runs on your device.",
    "intro": "Highlight PDF lets you mark up a document the way you would with a pen: drag across a line to highlight it in yellow, green, pink or blue, underline it, or strike it through. It is handy for studying, reviewing a contract, or showing someone exactly which part matters. Marks can be moved, resized and deleted, and you can undo any step. The highlight is see-through, so the text underneath stays readable. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Highlight PDF Online – Free PDF Highlighter",
    "seoDescription": "Highlight, underline or strike through text in a PDF in your browser. Four highlighter colors, undo, no sign-up. Nothing is uploaded.",
    "keywords": [
      "highlight pdf",
      "pdf highlighter",
      "highlight text in pdf",
      "underline pdf",
      "strikethrough pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Drag across the text",
        "description": "Choose highlight, underline or strike-through and a color, then drag over the line."
      },
      {
        "title": "Download the PDF",
        "description": "Save the marked-up copy."
      }
    ],
    "features": [
      {
        "title": "Highlighter colors",
        "description": "Yellow, green, pink and blue, or any color you pick."
      },
      {
        "title": "Underline and strike-through",
        "description": "Mark changes or corrections as well as key points."
      },
      {
        "title": "Text stays readable",
        "description": "Highlights are see-through, like a real highlighter pen."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does the highlight snap to the text?",
        "answer": "No. It covers the area you drag over, so drag along the line you want to mark. You can resize it afterwards from the corner."
      },
      {
        "question": "Can I remove a highlight?",
        "answer": "Yes. Select it and press Delete, or use Undo."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "draw-on-pdf": {
    "name": "Draw on PDF",
    "shortName": "Draw on PDF",
    "tagline": "Draw freehand on PDF pages with your finger, mouse or pen. Free, and it runs on your device.",
    "intro": "Draw on PDF turns the page into a sheet you can write on. Circle a detail on a plan, sketch an idea, tick boxes, add handwritten notes or initials. Pick a color and a thickness and draw with your finger on a phone or tablet, with a stylus, or with a mouse. Every stroke can be moved or deleted, and you can undo as many steps as you need. The drawing is saved as sharp lines, not a blurry picture. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Draw on PDF – Free Freehand PDF Annotation",
    "seoDescription": "Draw on PDF pages in your browser with your finger, mouse or stylus. Pick color and thickness, undo, download. Free, nothing uploaded.",
    "keywords": [
      "draw on pdf",
      "write on pdf",
      "pdf drawing tool",
      "annotate pdf freehand",
      "handwrite on pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Draw on the page",
        "description": "Choose a color and thickness, then draw with your finger, pen or mouse."
      },
      {
        "title": "Download the PDF",
        "description": "Save the copy with your drawing."
      }
    ],
    "features": [
      {
        "title": "Finger, stylus or mouse",
        "description": "Drawing follows touch, pen and mouse input."
      },
      {
        "title": "Sharp lines",
        "description": "Strokes are saved as vector lines that stay crisp when you zoom in."
      },
      {
        "title": "Undo and redo",
        "description": "Move, resize or delete anything you added, and undo a step if you change your mind."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I sign with this?",
        "answer": "You can, but Sign PDF makes a neater signature you can type, draw or upload and place exactly."
      },
      {
        "question": "Can I erase part of a stroke?",
        "answer": "Each stroke is one piece: select it and delete it, or undo it, then draw it again."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "add-shapes-to-pdf": {
    "name": "Add Shapes to PDF",
    "shortName": "Add Shapes",
    "tagline": "Add rectangles, circles, lines and arrows to a PDF to point things out. Free, and it runs on your device.",
    "intro": "Add Shapes to PDF helps you mark up plans, screenshots, forms and reports: draw a box around a total, circle a mistake, or add an arrow that points at the part that needs attention. Choose rectangle, ellipse, line or arrow, a color and a line thickness, then drag on the page. Rectangles and ellipses can be outlined or filled. Shapes can be moved, resized and deleted at any time. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Add Shapes to PDF – Boxes, Circles, Arrows, Free",
    "seoDescription": "Add rectangles, circles, lines and arrows to a PDF in your browser. Pick color and thickness, move and resize. Free, nothing uploaded.",
    "keywords": [
      "add shapes to pdf",
      "draw arrow on pdf",
      "draw box on pdf",
      "circle on pdf",
      "pdf markup"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Draw the shape",
        "description": "Choose rectangle, ellipse, line or arrow and drag on the page."
      },
      {
        "title": "Download the PDF",
        "description": "Save the marked-up copy."
      }
    ],
    "features": [
      {
        "title": "Four shapes",
        "description": "Rectangles, ellipses, lines and arrows."
      },
      {
        "title": "Outline or fill",
        "description": "Outline a box or fill it with a solid color."
      },
      {
        "title": "Sharp at any size",
        "description": "Shapes are saved as vector graphics."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I change a shape after drawing it?",
        "answer": "Yes. Select it to move it, resize it from the corner, or change its color and thickness."
      },
      {
        "question": "Can I cover text with a shape?",
        "answer": "A filled rectangle covers what is under it, but the content stays in the file. Use Redact to remove private information."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "add-links-to-pdf": {
    "name": "Add Links to PDF",
    "shortName": "Add Links",
    "tagline": "Make any area of a PDF page open a website or an email. Free, and it runs on your device.",
    "intro": "Add Links to PDF makes your document clickable: turn a web address printed in a brochure into a real link, link a logo to your website, or make an email address open a new message. Drag over the text or area that should be clickable and type the address. Links work in every PDF reader, on computers and phones. The page itself looks the same; the dashed outline you see while editing is not saved. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Add Links to PDF – Make PDF Text Clickable, Free",
    "seoDescription": "Add clickable web and email links to any area of a PDF in your browser. Works in every PDF reader. Free, private, nothing uploaded.",
    "keywords": [
      "add link to pdf",
      "add hyperlink to pdf",
      "insert link in pdf",
      "clickable pdf link",
      "pdf hyperlink"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Drag over the clickable area",
        "description": "Then type the web address, such as example.com, or an email address."
      },
      {
        "title": "Download the PDF",
        "description": "Save the copy with working links."
      }
    ],
    "features": [
      {
        "title": "Web and email links",
        "description": "Links open a website, or a new email to the address you enter."
      },
      {
        "title": "Invisible on the page",
        "description": "The page looks unchanged; only the area becomes clickable."
      },
      {
        "title": "Works in every reader",
        "description": "Standard PDF links open in Acrobat, browsers, Preview and phone apps."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Do I need to type https://?",
        "answer": "No. Type example.com and https:// is added. An email address becomes a mailto link."
      },
      {
        "question": "Can a link go to another page of the PDF?",
        "answer": "Not yet. Links here open websites and email addresses."
      },
      {
        "question": "Why doesn't the link work in my viewer?",
        "answer": "Some image viewers and messaging app previews don't open PDF links. Open the file in a PDF reader or a browser."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "whiteout-pdf": {
    "name": "Whiteout PDF",
    "shortName": "Whiteout",
    "tagline": "Cover parts of a PDF page with white boxes, then type over them if you like. Free, and it runs on your device.",
    "intro": "Whiteout PDF works like correction tape: drag over a wrong date, an old price or a line you don't want to show, and a white box covers it. Add new text on top with the Text tool to make a correction. If the page is not white, pick a color that matches it. Whiteout only covers content; the original text stays in the file and can still be copied or found by a search. To remove private information for good, use Redact PDF. Everything happens inside your browser, so the document never leaves your device.",
    "seoTitle": "Whiteout PDF – Free PDF Correction Tape",
    "seoDescription": "Cover parts of a PDF with white boxes and type corrections on top, in your browser. Free, no sign-up, nothing uploaded.",
    "keywords": [
      "whiteout pdf",
      "white out pdf",
      "pdf correction tape",
      "cover text in pdf",
      "erase text from pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Drag over what to cover",
        "description": "A white box covers it. Add new text on top with the Text tool if you need to."
      },
      {
        "title": "Download the PDF",
        "description": "Save the corrected copy."
      }
    ],
    "features": [
      {
        "title": "Type over it",
        "description": "Combine whiteout with text to correct a date, a name or a number."
      },
      {
        "title": "Match the background",
        "description": "Choose any color for pages that aren't white."
      },
      {
        "title": "Move and resize",
        "description": "Adjust each box until it covers exactly what you want."
      },
      {
        "title": "Private editing",
        "description": "The PDF is edited on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Is the covered text really gone?",
        "answer": "No. Whiteout hides it, but it stays in the file, where it can be copied or found by a search. Use Redact PDF to remove it."
      },
      {
        "question": "Can I change a word in the PDF?",
        "answer": "Cover the word with whiteout, then type the new word on top with the Text tool."
      },
      {
        "question": "Does it work on a phone?",
        "answer": "Yes. Tap and drag with your finger; drawing works with a finger or a stylus."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "redact-pdf": {
    "name": "Redact PDF",
    "shortName": "Redact PDF",
    "tagline": "Black out private information in a PDF and remove it from the file for good. Free, and it runs on your device.",
    "intro": "Redact PDF hides names, account numbers, addresses and other private details before you share a document, and actually removes them. Drag black boxes over what should go. When you download, each page with a redaction is turned into an image with the boxes burnt in, so the text underneath is gone from the file: it can't be copied, searched or recovered by removing the box. Form values and comments on those pages are removed too. Pages without redactions stay as they were. Everything happens inside your browser, so the document is never uploaded. You can also search for words, email addresses, phone numbers, card numbers or ID numbers and mark every match at once; check each page before you download.",
    "seoTitle": "Redact PDF – Remove Private Text for Good, Free",
    "seoDescription": "Black out and permanently remove private information from a PDF, in your browser. Real redaction, not just covering. Free, nothing uploaded.",
    "keywords": [
      "redact pdf",
      "redact pdf free",
      "black out text in pdf",
      "remove sensitive information from pdf",
      "pdf redaction tool"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF."
      },
      {
        "title": "Drag over private information",
        "description": "Cover every name, number or line that must go with a black box."
      },
      {
        "title": "Download the redacted PDF",
        "description": "Check the result, then share the redacted copy, not the original."
      }
    ],
    "features": [
      {
        "title": "Really removed",
        "description": "The covered text is deleted from the file, not hidden under a box."
      },
      {
        "title": "Form values and comments too",
        "description": "Filled-in fields and comments on redacted pages are removed as well."
      },
      {
        "title": "Other pages untouched",
        "description": "Only pages with redactions are turned into images."
      },
      {
        "title": "Nothing uploaded",
        "description": "Private documents are redacted on your device; nobody else sees them."
      }
    ],
    "faqs": [
      {
        "question": "Why can't I select text on the redacted page any more?",
        "answer": "To remove the hidden text for good, the whole page is saved as an image. Text on other pages stays selectable."
      },
      {
        "question": "Is a black rectangle in a normal PDF editor the same?",
        "answer": "No. A plain box only covers the text, which can still be copied or found by a search. This tool removes it."
      },
      {
        "question": "Is anything else removed?",
        "answer": "On redacted pages, form fields, comments and links are removed too, and the document's accessibility tags are dropped because they can repeat page text. The title and author details are kept; Remove PDF Metadata clears those."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The PDF is opened and saved in your browser, so it stays on your device."
      }
    ]
  },
  "pdf-to-text": {
    "name": "PDF to Text",
    "shortName": "PDF to Text",
    "tagline": "Get the text out of a PDF as a plain .txt file, page by page, ready to copy or edit. Free, and it runs on your device.",
    "intro": "PDF to Text pulls the text out of a PDF so you can copy it, search it, edit it or paste it somewhere else, without copying page by page. Lines and paragraphs are kept, and each page can be marked so you know where it came from. Choose all pages or just some, then copy the text or download it as a .txt file. It works on PDFs that contain real text, such as documents saved from Word or a website; for scanned pages, use OCR PDF. Everything happens in your browser.",
    "seoTitle": "PDF to Text Converter – Free, Copy or Save TXT",
    "seoDescription": "Extract the text from a PDF in your browser and save it as a .txt file or copy it. Choose pages, keep paragraphs. Free, nothing uploaded.",
    "keywords": [
      "pdf to text",
      "pdf to txt",
      "extract text from pdf",
      "copy text from pdf",
      "pdf text extractor"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF; its text is read straight away."
      },
      {
        "title": "Choose the pages",
        "description": "All pages, or a range such as 1-3, 5. Mark page starts if you like."
      },
      {
        "title": "Copy or download",
        "description": "Copy the text, or save it as a .txt file."
      }
    ],
    "features": [
      {
        "title": "Paragraphs kept",
        "description": "Line breaks and paragraph gaps follow the page."
      },
      {
        "title": "Page by page",
        "description": "Mark where each page starts, or pick only some pages."
      },
      {
        "title": "Any language",
        "description": "Text in any script the PDF contains comes out as it is."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why is no text found?",
        "answer": "The PDF is probably a scan: pictures of pages with no text inside. OCR PDF reads the text from the pictures."
      },
      {
        "question": "Will the layout be kept?",
        "answer": "The words and their order are; the design isn't. PDFs store text by position, so columns side by side can be read across and tables come out as lines of text."
      },
      {
        "question": "Can I get Markdown instead?",
        "answer": "Yes. Switch the format to Markdown, or use PDF to Markdown, which also recognises headings and lists."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "pdf-to-markdown": {
    "name": "PDF to Markdown",
    "shortName": "PDF to Markdown",
    "tagline": "Turn a PDF into Markdown with headings and lists, for notes, wikis and AI tools. Free, and it runs on your device.",
    "intro": "PDF to Markdown turns the text of a PDF into Markdown: larger text becomes headings, bullet and numbered lines become lists, and wrapped lines are joined back into paragraphs, with words split by a hyphen put back together. The result is ready for note apps such as Obsidian and Notion, for wikis and documentation, or for pasting into an AI assistant. Choose the pages, copy the Markdown or download it as an .md file. Everything happens in your browser.",
    "seoTitle": "PDF to Markdown Converter – Free, Headings and Lists",
    "seoDescription": "Convert PDF to Markdown in your browser: headings from larger text, lists, joined paragraphs. For notes, wikis and AI tools. Free, nothing uploaded.",
    "keywords": [
      "pdf to markdown",
      "convert pdf to markdown",
      "pdf to md",
      "pdf to markdown converter",
      "pdf to obsidian"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Drop or choose a PDF that contains text."
      },
      {
        "title": "Check the Markdown",
        "description": "Headings and lists are recognised; choose the pages you need."
      },
      {
        "title": "Copy or download",
        "description": "Copy the Markdown, or save it as an .md file."
      }
    ],
    "features": [
      {
        "title": "Headings recognised",
        "description": "Text larger than the body becomes # headings of the right level."
      },
      {
        "title": "Lists and paragraphs",
        "description": "Bullets become lists, and wrapped lines become whole paragraphs."
      },
      {
        "title": "Good for AI tools",
        "description": "Clean Markdown is easy for assistants and note apps to read."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Are tables converted?",
        "answer": "No. Table cells come out as lines of text; tidy them up by hand if you need a Markdown table."
      },
      {
        "question": "Why is no text found?",
        "answer": "The PDF is probably a scan: pictures of pages with no text inside. OCR PDF reads the text from the pictures."
      },
      {
        "question": "Will the layout be kept?",
        "answer": "The words and their order are; the design isn't. PDFs store text by position, so columns side by side can be read across and tables come out as lines of text."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "text-to-pdf": {
    "name": "Text to PDF",
    "shortName": "Text to PDF",
    "tagline": "Turn plain text or a .txt file into a clean PDF with your font, size and margins. Free, and it runs on your device.",
    "intro": "Text to PDF turns notes, logs, lists or any plain text into a tidy PDF that looks the same on every device. Type or paste the text, or open a .txt file, then choose A4 or Letter, a sans, serif or typewriter-style font, the text size and the margins. Long lines wrap neatly, line breaks are kept, and pages can be numbered. The preview shows the PDF exactly as it will be saved, and the text in it stays searchable. Everything happens in your browser.",
    "seoTitle": "Text to PDF Converter – TXT to PDF, Free",
    "seoDescription": "Convert text or a .txt file to PDF in your browser. Choose font, size, margins and page numbers; live preview. Free, nothing uploaded.",
    "keywords": [
      "text to pdf",
      "txt to pdf",
      "convert text to pdf",
      "notepad to pdf",
      "plain text to pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your text",
        "description": "Type, paste or open a .txt file."
      },
      {
        "title": "Choose the look",
        "description": "Page size, font, text size, margins and page numbers."
      },
      {
        "title": "Download the PDF",
        "description": "Check the preview and save it."
      }
    ],
    "features": [
      {
        "title": "Live preview",
        "description": "See every page as it will be saved before you download."
      },
      {
        "title": "Searchable text",
        "description": "The PDF contains real text, not a picture of it."
      },
      {
        "title": "Many languages",
        "description": "Latin, Greek, Cyrillic, Japanese and Korean text is written with fonts that include it."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Are tabs and spaces kept?",
        "answer": "Line breaks and spaces at the start of lines are kept; tabs become four spaces."
      },
      {
        "question": "Can I format the text?",
        "answer": "For headings, bold text and lists, use Markdown to PDF."
      },
      {
        "question": "Is there a size limit?",
        "answer": "No fixed limit; very long texts simply take a few seconds longer."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "markdown-to-pdf": {
    "name": "Markdown to PDF",
    "shortName": "Markdown to PDF",
    "tagline": "Turn Markdown into a formatted PDF with headings, lists, code and working links. Free, and it runs on your device.",
    "intro": "Markdown to PDF turns README files, notes and documentation written in Markdown into a well-formatted PDF to share or print. Headings, bold and italic text, inline code, lists, quotes, code blocks, horizontal rules and links are laid out, and links stay clickable in the PDF. Paste your Markdown or open an .md file, choose the page size, font and margins, and check the live preview before you download. Everything happens in your browser.",
    "seoTitle": "Markdown to PDF Converter – Free, Live Preview",
    "seoDescription": "Convert Markdown to PDF in your browser: headings, lists, code blocks and clickable links, with a live preview. Free, nothing uploaded.",
    "keywords": [
      "markdown to pdf",
      "md to pdf",
      "convert markdown to pdf",
      "readme to pdf",
      "markdown pdf converter"
    ],
    "howToSteps": [
      {
        "title": "Add your Markdown",
        "description": "Paste it or open an .md file."
      },
      {
        "title": "Choose the look",
        "description": "Page size, font, text size, margins and page numbers."
      },
      {
        "title": "Download the PDF",
        "description": "Check the preview and save it."
      }
    ],
    "features": [
      {
        "title": "Formatting kept",
        "description": "Headings, bold, italic, code, lists, quotes and rules."
      },
      {
        "title": "Clickable links",
        "description": "Links in your Markdown work in the PDF."
      },
      {
        "title": "Live preview",
        "description": "See the pages before you download."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Are tables and images supported?",
        "answer": "Not yet. Tables and images in the Markdown appear as their text; headings, lists, code and links are laid out."
      },
      {
        "question": "Which Markdown does it follow?",
        "answer": "The common syntax used by GitHub and most editors: # headings, **bold**, *italic*, `code`, lists, > quotes, ``` code blocks and [links](…)."
      },
      {
        "question": "Is the text searchable?",
        "answer": "Yes. The PDF contains real text, so it can be selected, searched and copied."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "extract-images-from-pdf": {
    "name": "Extract Images from PDF",
    "shortName": "Extract Images",
    "tagline": "Save every picture inside a PDF at its own resolution, as PNG or JPG, in one ZIP. Free, and it runs on your device.",
    "intro": "Extract Images from PDF finds the photos, logos and illustrations embedded in a PDF and saves them at the resolution they are stored at, rather than as a screenshot of the page. Each image is shown with its size and the pages it appears on; an image used on many pages, such as a logo, is listed once. Look at them full size, untick the ones you don't need, and download them as lossless PNG or smaller JPG files, together in one ZIP. Everything happens in your browser.",
    "seoTitle": "Extract Images from PDF – Free, Original Resolution",
    "seoDescription": "Save the images inside a PDF at their own resolution, in your browser. Preview, choose, and download PNG or JPG in one ZIP. Free, nothing uploaded.",
    "keywords": [
      "extract images from pdf",
      "pdf image extractor",
      "save images from pdf",
      "get pictures from pdf",
      "pdf to images extract"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Its pages are searched for images."
      },
      {
        "title": "Choose the images",
        "description": "Look at them full size and untick the ones you don't want."
      },
      {
        "title": "Download them",
        "description": "Save PNG or JPG files, together in one ZIP."
      }
    ],
    "features": [
      {
        "title": "Original resolution",
        "description": "Images come out at the size stored in the PDF, not as a screenshot."
      },
      {
        "title": "Each image once",
        "description": "A logo repeated on every page is listed once, with its pages."
      },
      {
        "title": "Skip the clutter",
        "description": "Tiny images such as icons and lines can be left out."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why is a picture missing?",
        "answer": "Some PDFs draw graphics with lines and shapes instead of images, and those can't be extracted as pictures. To save how a page looks, use PDF to JPG."
      },
      {
        "question": "PNG or JPG?",
        "answer": "PNG keeps every pixel exactly; JPG makes much smaller files for photos."
      },
      {
        "question": "Do I get the original files back?",
        "answer": "You get the image data stored in the PDF, decoded at its resolution. The original file format and name aren't kept in a PDF."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "delete-blank-pages-pdf": {
    "name": "Delete Blank Pages from PDF",
    "shortName": "Delete Blank Pages",
    "tagline": "Find the empty pages in a scanned PDF and remove them after a quick check. Free, and it runs on your device.",
    "intro": "Double-sided scanning leaves blank backs in your PDFs. Delete Blank Pages looks at every page, ticks the ones that are empty, and lets you check them before anything is removed: look at any page full size, untick a page you want to keep, or tick one yourself. Scanned blank pages are rarely pure white, so a sensitivity slider decides how much paper grain, faint show-through or a lonely page number still counts as blank. Then download the PDF without those pages. Everything happens in your browser.",
    "seoTitle": "Delete Blank Pages from PDF – Free, Automatic",
    "seoDescription": "Find and remove blank pages from scanned PDFs in your browser. Automatic detection, adjustable sensitivity, check before deleting. Free.",
    "keywords": [
      "remove blank pages from pdf",
      "delete blank pages pdf",
      "pdf blank page remover",
      "remove empty pages pdf",
      "delete white pages pdf"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "Every page is checked for content."
      },
      {
        "title": "Check the ticked pages",
        "description": "Blank pages are ticked; adjust the sensitivity or tick and untick pages."
      },
      {
        "title": "Download",
        "description": "Save the PDF without the ticked pages."
      }
    ],
    "features": [
      {
        "title": "Automatic detection",
        "description": "Empty pages are found and ticked for you."
      },
      {
        "title": "Adjustable sensitivity",
        "description": "Decide whether near-empty pages count as blank."
      },
      {
        "title": "Check before deleting",
        "description": "Open any page full size before it is removed."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Will it delete pages with a little writing?",
        "answer": "At the default setting, pages with a line of text are kept. Raise the sensitivity to also remove pages with only a page number or faint marks."
      },
      {
        "question": "Why is a blank page not ticked?",
        "answer": "Scanner noise, a dark edge or show-through from the other side can look like content. Raise the sensitivity or tick it yourself."
      },
      {
        "question": "Is the rest of the PDF changed?",
        "answer": "No. The other pages are copied as they are."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "compare-pdf": {
    "name": "Compare PDFs",
    "shortName": "Compare PDFs",
    "tagline": "See what changed between two versions of a PDF: text word by word, and each page pixel by pixel. Free, and it runs on your device.",
    "intro": "Compare PDFs shows the differences between two versions of a document, such as a contract before and after edits, or two drafts of a report. The text view lists every removed and added word, with only the changed passages if you like, and a count of the changes. The visual view puts the pages side by side and highlights every difference in magenta, so you also catch changes in pictures, layout and signatures. Download the changes as a text report. Everything happens in your browser.",
    "seoTitle": "Compare PDFs Online – Find Differences, Free",
    "seoDescription": "Compare two PDFs in your browser: changed words highlighted, and pages compared pixel by pixel. Free, private, nothing uploaded.",
    "keywords": [
      "compare pdf",
      "compare two pdf files",
      "pdf diff",
      "find differences between pdfs",
      "pdf compare online"
    ],
    "howToSteps": [
      {
        "title": "Add both PDFs",
        "description": "The original first, then the changed version."
      },
      {
        "title": "See the changes",
        "description": "Read the text changes, or switch to the visual comparison page by page."
      },
      {
        "title": "Save a report",
        "description": "Download the text changes as a .txt report."
      }
    ],
    "features": [
      {
        "title": "Word by word",
        "description": "Removed words in red, added words in green, with a total."
      },
      {
        "title": "Pixel by pixel",
        "description": "Every visual difference on a page highlighted in magenta."
      },
      {
        "title": "Just the changes",
        "description": "Hide the unchanged text to focus on what's different."
      },
      {
        "title": "Confidential",
        "description": "Both documents stay on your device."
      }
    ],
    "faqs": [
      {
        "question": "Do the PDFs need the same number of pages?",
        "answer": "No. The text is compared as a whole, so added or removed pages show up as added or removed text. The visual view compares pages with the same number."
      },
      {
        "question": "Why does the visual view show changes the text view doesn't?",
        "answer": "Pictures, layout, colors and signatures aren't text; the visual view catches them."
      },
      {
        "question": "Can it compare scanned PDFs?",
        "answer": "The visual view can. For the text view, run both through OCR PDF first."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "overlay-pdf": {
    "name": "Overlay PDF",
    "shortName": "Overlay PDF",
    "tagline": "Put a letterhead, background or stamp from one PDF on top of or under the pages of another. Free, and it runs on your device.",
    "intro": "Overlay PDF combines two PDFs page on page: put your company letterhead behind a letter, a background design under a report, or a 'Draft' or 'Approved' sheet on top of every page. Choose whether the overlay goes on top or underneath, which overlay page goes where (the first page on every page, or page by page), which pages to cover, and how strong it should be. The preview shows each page as it will be saved. Everything happens in your browser.",
    "seoTitle": "Overlay PDF – Add Letterhead or Background, Free",
    "seoDescription": "Put a PDF letterhead, background or stamp on top of or under the pages of another PDF, in your browser. Live preview. Free, nothing uploaded.",
    "keywords": [
      "overlay pdf",
      "add letterhead to pdf",
      "pdf background",
      "merge pdf on top of another",
      "pdf letterhead"
    ],
    "howToSteps": [
      {
        "title": "Open your PDF",
        "description": "The document that gets the overlay."
      },
      {
        "title": "Choose the overlay PDF",
        "description": "A letterhead, background or stamp sheet; set on top or underneath, pages and opacity."
      },
      {
        "title": "Download the PDF",
        "description": "Check the preview and save it."
      }
    ],
    "features": [
      {
        "title": "On top or underneath",
        "description": "A stamp over the text, or a letterhead behind it."
      },
      {
        "title": "Page matching",
        "description": "Use the first overlay page everywhere, or match pages one by one."
      },
      {
        "title": "Stays sharp",
        "description": "The overlay is placed as vector content, not a picture of it."
      },
      {
        "title": "Private",
        "description": "The PDF is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why can't I see the overlay underneath?",
        "answer": "Some PDFs paint a white background on every page, which hides anything underneath. Put the overlay on top with a lower opacity instead."
      },
      {
        "question": "What if the pages are different sizes?",
        "answer": "The overlay is scaled to fit each page, keeping its proportions, and centred."
      },
      {
        "question": "Can I use an image as the overlay?",
        "answer": "Use JPG to PDF to turn the image into a PDF first, or Watermark PDF to place an image directly."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Everything happens in your browser, so the document stays on your device."
      }
    ]
  },
  "passport-photo-maker": {
    "name": "Passport Photo Maker",
    "shortName": "Passport Photo",
    "tagline": "Make a passport or visa photo at the right size, with an optional plain background, and print several on one sheet.",
    "intro": "Passport Photo Maker turns an ordinary photo into a passport, visa or ID photo at the exact size you need: 35 × 45 mm, 2 × 2 inches, 33 × 48 mm, or a custom size. Move and zoom the photo until the top of the head and the chin sit on the guide lines, replace the background with plain white, light grey or light blue if you need to, and download one photo at 300 DPI or a print sheet for 4 × 6 inch photo paper or A4, with lines to cut along. Everything happens in your browser, so your photo is never uploaded. Pick your country to get its photo size and the background it asks for.",
    "seoTitle": "Passport Photo Maker – 35×45 mm, 2×2 in, Free",
    "seoDescription": "Make passport and visa photos online: 35×45 mm, 2×2 in or custom, white background, and a 4×6 or A4 print sheet. Free and private.",
    "keywords": [
      "passport photo maker",
      "passport size photo",
      "35x45 photo",
      "2x2 photo maker",
      "visa photo online",
      "passport photo print sheet"
    ],
    "howToSteps": [
      {
        "title": "Add a photo",
        "description": "Choose a clear, front-facing photo with even light and a neutral expression."
      },
      {
        "title": "Pick the size",
        "description": "Choose 35 × 45 mm, 2 × 2 in, 33 × 48 mm, or enter a custom size."
      },
      {
        "title": "Line it up",
        "description": "Drag or use the sliders so the top of the head and the chin sit on the dashed lines."
      },
      {
        "title": "Set the background",
        "description": "Keep it, or replace it with white, light grey or light blue."
      },
      {
        "title": "Download",
        "description": "Save one photo, or a print sheet for 4 × 6 in paper or A4 as JPG or PDF."
      }
    ],
    "features": [
      {
        "title": "Common sizes built in",
        "description": "35 × 45 mm, 2 × 2 in and 33 × 48 mm, plus any custom size in millimetres."
      },
      {
        "title": "Head guides",
        "description": "Dashed lines and an oval show where the head should sit."
      },
      {
        "title": "Plain backgrounds",
        "description": "An AI model on your device replaces the background with white, light grey or light blue."
      },
      {
        "title": "Print sheets",
        "description": "Fill 4 × 6 in photo paper or A4 with copies and cut lines, at 300 DPI."
      }
    ],
    "faqs": [
      {
        "question": "Will my photo be accepted?",
        "answer": "That depends on the office you apply to. Each country sets rules for size, head position, background, expression and glasses. This tool gets the size and layout right; check the official rules before printing."
      },
      {
        "question": "How do I print the sheet at the right size?",
        "answer": "Print at 100% (actual size), not “fit to page”. The PDF option uses the exact paper size, so the photos print at their real size on any printer."
      },
      {
        "question": "What resolution are the photos?",
        "answer": "300 DPI, the standard for photo printing. A 35 × 45 mm photo is 413 × 531 pixels."
      },
      {
        "question": "How does the background replacement work?",
        "answer": "An AI model downloads once (about 16 MB) and runs in your browser to separate you from the background. Check the edges around the hair before printing. If an edge, such as hair, isn’t clean, choose “Erase or restore with a brush” to fix it by hand."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The photo is processed in your browser on your device, and nothing is sent to a server."
      }
    ]
  },
  "signature-extractor": {
    "name": "Signature Extractor",
    "shortName": "Signature PNG",
    "tagline": "Turn a photo of your signature into a clean PNG with a transparent background.",
    "intro": "Signature Extractor takes a photo or scan of your signature on paper and turns it into a clean image of just the ink on a transparent background. It ignores shadows and uneven light from phone photos, trims the empty space around the signature, and can recolor the ink black or blue. Use the PNG with Sign PDF, in Word, or on any form that asks for a signature image. The photo is processed in your browser, so your signature is never uploaded.",
    "seoTitle": "Signature Extractor – Transparent Signature PNG",
    "seoDescription": "Turn a photo of your signature into a transparent PNG in your browser. Removes paper and shadows, crops and recolors. Free and private.",
    "keywords": [
      "signature background remover",
      "transparent signature",
      "signature png",
      "extract signature from image",
      "digital signature from photo"
    ],
    "howToSteps": [
      {
        "title": "Sign on white paper",
        "description": "Use a dark pen and take a photo in good light, or scan the page."
      },
      {
        "title": "Add the photo",
        "description": "Drop or choose the photo. The signature is extracted straight away."
      },
      {
        "title": "Fine-tune",
        "description": "Adjust the sensitivity and choose original, black or blue ink."
      },
      {
        "title": "Download",
        "description": "Save the transparent PNG."
      }
    ],
    "features": [
      {
        "title": "Handles shadows",
        "description": "Each spot is compared with the paper around it, so uneven light doesn't leave grey patches."
      },
      {
        "title": "Smooth edges",
        "description": "Stroke edges fade softly instead of looking jagged."
      },
      {
        "title": "Auto crop",
        "description": "Empty paper around the signature is trimmed away."
      },
      {
        "title": "Private",
        "description": "Your signature stays on your device."
      }
    ],
    "faqs": [
      {
        "question": "How do I get the best result?",
        "answer": "Sign with a dark pen on plain white paper, and take the photo straight on in daylight without your shadow over the page."
      },
      {
        "question": "Why are parts of my signature missing?",
        "answer": "Faint or thin strokes can drop out. Raise the sensitivity; if paper texture starts to appear, lower it slightly."
      },
      {
        "question": "Can I use it to sign a PDF?",
        "answer": "Yes. In Sign PDF, choose Image and pick the PNG you downloaded."
      },
      {
        "question": "Is my signature uploaded?",
        "answer": "No. It is processed in your browser and never sent anywhere."
      }
    ]
  },
  "change-image-dpi": {
    "name": "Change Image DPI",
    "shortName": "Change DPI",
    "tagline": "Set the DPI of a JPG or PNG, such as 300 DPI for printing or forms, without changing its pixels.",
    "intro": "Change Image DPI sets the resolution value stored in a JPG or PNG file, such as 300 DPI for printing or the value an application form asks for. The pixels are not touched, so quality and file size stay the same: only the print size changes, and the tool shows it in centimetres and inches. It updates both places a JPG can store DPI, so Windows, Mac and photo apps all read the new value. Everything runs in your browser, so the image is never uploaded.",
    "seoTitle": "Change Image DPI to 300 Online – Free",
    "seoDescription": "Change the DPI of a JPG or PNG to 300, 200, 72 or any value in your browser. Pixels unchanged; see the print size. Free and private.",
    "keywords": [
      "change dpi of image",
      "convert image to 300 dpi",
      "change photo dpi",
      "set dpi",
      "increase dpi of image",
      "dpi converter"
    ],
    "howToSteps": [
      {
        "title": "Add your image",
        "description": "Drop or choose a JPG or PNG. WebP, TIFF and HEIC are converted first: TIFF and transparent images to PNG, photos to JPG."
      },
      {
        "title": "Choose the DPI",
        "description": "Pick 72, 96, 150, 200, 300 or 600, or type any value."
      },
      {
        "title": "Check the print size",
        "description": "See how large the image will print at that DPI."
      },
      {
        "title": "Download",
        "description": "Save the image with the new DPI."
      }
    ],
    "features": [
      {
        "title": "No quality loss",
        "description": "Only the DPI value is changed; the image data is untouched."
      },
      {
        "title": "Read everywhere",
        "description": "Both the JFIF and EXIF resolution of a JPG are updated, so every app shows the same DPI."
      },
      {
        "title": "Print size shown",
        "description": "See the print size in centimetres and inches before you download."
      },
      {
        "title": "Private",
        "description": "The image is changed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does changing the DPI improve quality?",
        "answer": "No. DPI is only a label telling printers how large to print. To get more detail you need more pixels, which no tool can truly create."
      },
      {
        "question": "A form needs 200 DPI and a size in centimetres. What do I do?",
        "answer": "Set the DPI here, then check the print size. If it doesn't match, resize the image to the pixel size the form needs: centimetres ÷ 2.54 × DPI. For example 3.5 cm at 200 DPI is 276 pixels."
      },
      {
        "question": "Why does my image say “Not set”?",
        "answer": "Many phone photos and screenshots don't store a DPI. Most apps then assume 72 or 96. Setting a value here fixes that."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The change happens in your browser on your device."
      }
    ]
  },
  "blur-background": {
    "name": "Blur Background",
    "shortName": "Blur Background",
    "tagline": "Blur the background of a photo like a portrait-mode camera, keeping the person sharp. Runs on your device.",
    "intro": "Blur Background gives any photo the soft, out-of-focus background of a portrait-mode camera. An AI model finds the person on your device, then the background is blurred while the subject stays sharp, with no blurry halo around the edges. A slider sets how strong the blur is, and you save the result as JPG or PNG. Nothing is uploaded: the photo and the model both stay in your browser. If the AI misses a strand of hair or leaves a bit of background, fix it with the erase and restore brush.",
    "seoTitle": "Blur Background of Photo Online – Free Portrait Effect",
    "seoDescription": "Blur the background of a photo online and keep the person sharp, like portrait mode. Adjustable strength, runs in your browser, free and private.",
    "keywords": [
      "blur background",
      "blur photo background",
      "portrait mode online",
      "blur background of image",
      "bokeh effect online",
      "background blur editor"
    ],
    "howToSteps": [
      {
        "title": "Add a photo",
        "description": "Drop, choose or paste a photo of a person. iPhone HEIC photos work too."
      },
      {
        "title": "Wait for the subject",
        "description": "The AI model finds the person on your device. The first time, it downloads about 16 MB."
      },
      {
        "title": "Set the blur",
        "description": "Move the slider until the background looks right."
      },
      {
        "title": "Download",
        "description": "Save the photo as JPG, or PNG for the best quality."
      }
    ],
    "features": [
      {
        "title": "Portrait-mode look",
        "description": "The background goes soft while the person stays crisp."
      },
      {
        "title": "No halo",
        "description": "The blur fills in behind the subject from the surrounding background, so edges stay clean."
      },
      {
        "title": "Adjustable",
        "description": "Choose anything from a light softening to a strong blur."
      },
      {
        "title": "Private",
        "description": "The photo is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Does it work on photos without people?",
        "answer": "Fast is made for photos of people. For pets and objects, choose Best quality in the settings, which handles any subject; check the edges before you save."
      },
      {
        "question": "Why is the first photo slower?",
        "answer": "The Fast model downloads once (about 16 MB) and stays in your browser; after that, photos take a few seconds. Best quality is a one-time download of about 100 MB and takes 15–30 seconds per photo."
      },
      {
        "question": "Will my photo lose quality?",
        "answer": "The person keeps full resolution. Very large photos (over about 16 megapixels) are reduced first so they work on phones; the page tells you when that happens."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. Finding the subject and blurring both happen on your device."
      }
    ]
  },
  "change-background": {
    "name": "Change Background",
    "shortName": "Change Background",
    "tagline": "Replace the background of a photo with a color or another picture. The subject is cut out on your device.",
    "intro": "Change Background swaps the background of a photo for a plain color or a picture of your choice. An AI model cuts out the person on your device, then places them on the new background, scaled to fill the frame. Pick white for a clean product or profile look, any color from the picker, or upload your own background image, and download as JPG or PNG. The photo is never uploaded. If the AI misses a strand of hair or leaves a bit of background, fix it with the erase and restore brush.",
    "seoTitle": "Change Photo Background Online – Color or Image, Free",
    "seoDescription": "Change the background of a photo to white, any color or your own picture. The subject is cut out in your browser. Free, private, no sign-up.",
    "keywords": [
      "change background",
      "change photo background",
      "replace background",
      "white background photo",
      "add background to photo",
      "background changer"
    ],
    "howToSteps": [
      {
        "title": "Add a photo",
        "description": "Drop, choose or paste a photo. iPhone HEIC photos work too."
      },
      {
        "title": "Wait for the cut-out",
        "description": "The AI model separates the subject on your device. The first time, it downloads about 16 MB."
      },
      {
        "title": "Pick the background",
        "description": "Choose a color, or use a picture as the new background."
      },
      {
        "title": "Download",
        "description": "Save the photo as JPG or PNG."
      }
    ],
    "features": [
      {
        "title": "Color or picture",
        "description": "Ready-made colors, a color picker, or any image of your own."
      },
      {
        "title": "Fills the frame",
        "description": "A background picture is scaled and centered to cover the whole photo."
      },
      {
        "title": "Full resolution",
        "description": "The result keeps the size of your photo."
      },
      {
        "title": "Private",
        "description": "Everything happens in your browser; nothing is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can I get a transparent background instead?",
        "answer": "Yes: use Remove Background, which saves a PNG with no background at all."
      },
      {
        "question": "Does it work for products and pets?",
        "answer": "Fast works best on people. For products, pets and objects, choose Best quality in the settings for cleaner edges."
      },
      {
        "question": "Why is the first photo slower?",
        "answer": "The Fast model downloads once (about 16 MB) and stays in your browser, so later photos take only seconds. Best quality is a one-time download of about 100 MB."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The cut-out and the new background are made on your device."
      }
    ]
  },
  "image-to-text": {
    "name": "Image to Text",
    "shortName": "Image to Text",
    "tagline": "Copy the text out of a photo, screenshot or scan (OCR) in 19 languages. The image is read on your device.",
    "intro": "Image to Text reads the words in a photo, screenshot or scanned page and gives them to you as text you can copy, edit or save as a TXT file. It uses Tesseract OCR running in your browser, with English, Spanish, French, German, Portuguese, Italian, Japanese, Korean, Indonesian, Turkish, Russian, Ukrainian, Hindi, Dutch, Polish, Vietnamese, Chinese (Simplified and Traditional) and Thai. A progress bar shows how far it has got, and if the image is too blurry for a reliable result, the page says so. The image is never uploaded.",
    "seoTitle": "Image to Text Converter – Free OCR Online",
    "seoDescription": "Extract text from images, screenshots and scans with free OCR in 19 languages. Copy or download the text. Runs in your browser; nothing is uploaded.",
    "keywords": [
      "image to text",
      "extract text from image",
      "ocr online",
      "photo to text",
      "picture to text",
      "screenshot to text"
    ],
    "howToSteps": [
      {
        "title": "Add an image",
        "description": "Drop, choose or paste a photo, screenshot or scan with text."
      },
      {
        "title": "Check the language",
        "description": "The page's language is picked for you; change it if the text is in another one."
      },
      {
        "title": "Wait for the text",
        "description": "The text appears once it is read. You can correct it right in the box."
      },
      {
        "title": "Copy or download",
        "description": "Copy the text, or save it as a TXT file."
      }
    ],
    "features": [
      {
        "title": "19 languages",
        "description": "Including Chinese, Japanese, Korean, Thai, Hindi and Russian. Each language downloads 0.5 to 6 MB once."
      },
      {
        "title": "Editable result",
        "description": "Fix any word in the box before you copy or save it."
      },
      {
        "title": "Honest about quality",
        "description": "A warning appears when the image is too blurry or small to read reliably."
      },
      {
        "title": "Private",
        "description": "The image is read in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Can it read handwriting?",
        "answer": "Not reliably. It is made for printed text such as documents, screenshots, signs and labels. Neat handwriting sometimes works, but expect mistakes."
      },
      {
        "question": "How do I get the best result?",
        "answer": "Use a sharp, well-lit photo taken straight on, with the text large in the frame. Screenshots read almost perfectly."
      },
      {
        "question": "Can it read a PDF?",
        "answer": "Convert the page to an image first with PDF to JPG, then add that image here."
      },
      {
        "question": "Is my image uploaded?",
        "answer": "No. The text is read on your device; the image and the text never leave your browser."
      }
    ]
  },
  "qr-code-generator": {
    "name": "QR Code Generator",
    "shortName": "QR Generator",
    "tagline": "Make a QR code for a link, text, Wi-Fi network, email, phone number or contact, with your colors and logo, as PNG or SVG.",
    "intro": "QR Code Generator makes a QR code for a web link, plain text, Wi-Fi login, email, phone number or contact card. Choose the colors, the size and the error correction, add your logo in the middle, and download it as a PNG image or an SVG file that stays sharp at any size. Every code is checked by reading it back, so you know it scans before you print it. Codes are made in your browser, free, with no sign-up and no expiry. Add a line of text under the code, such as “Scan for the menu”, and for Wi-Fi download a printable card with the network name and password.",
    "seoTitle": "Free QR Code Generator – Logo, Colors, PNG & SVG",
    "seoDescription": "Create QR codes for links, Wi-Fi, email, phone or contacts, with your colors and logo. Download PNG or SVG. Free, no sign-up, codes never expire.",
    "keywords": [
      "qr code generator",
      "create qr code",
      "free qr code generator",
      "qr code with logo",
      "wifi qr code",
      "qr code svg"
    ],
    "howToSteps": [
      {
        "title": "Choose what it holds",
        "description": "Pick link, text, Wi-Fi, email, phone or contact."
      },
      {
        "title": "Fill in the details",
        "description": "The QR code updates as you type."
      },
      {
        "title": "Style it",
        "description": "Set the colors and size, and add a logo if you like."
      },
      {
        "title": "Download",
        "description": "Save it as PNG, or SVG for print and large sizes."
      }
    ],
    "features": [
      {
        "title": "Checked before you save",
        "description": "The code is read back automatically, and you are warned if it may not scan."
      },
      {
        "title": "Logo and colors",
        "description": "Add your logo; the strongest error correction is used to keep it readable."
      },
      {
        "title": "PNG and SVG",
        "description": "SVG stays sharp at any size, ideal for print."
      },
      {
        "title": "Never expires",
        "description": "The information is stored in the code itself, not on a server, so it works forever."
      }
    ],
    "faqs": [
      {
        "question": "Do these QR codes expire?",
        "answer": "No. They are static codes: everything is stored in the pattern itself, with no redirect through our server, so they keep working forever."
      },
      {
        "question": "Can I track scans or change the link later?",
        "answer": "No. That needs a dynamic code that sends every scan through a server, which this tool doesn't do. The upside is that no one sees who scans your code."
      },
      {
        "question": "How does the Wi-Fi code work?",
        "answer": "Phones that scan it offer to join the network with the name and password you entered. The password is stored in the code, so share it only with people you'd give it to."
      },
      {
        "question": "Which error correction should I choose?",
        "answer": "M suits most uses. H survives more damage and is used automatically with a logo; L makes the smallest code for long text."
      },
      {
        "question": "Is what I type sent anywhere?",
        "answer": "No. The code is made in your browser."
      }
    ]
  },
  "qr-code-reader": {
    "name": "QR Code Reader",
    "shortName": "QR Reader",
    "tagline": "Read a QR code from an image or your camera and see the link, Wi-Fi password or contact it holds before you open it.",
    "intro": "QR Code Reader decodes QR codes from a photo, a screenshot or your camera. It shows what the code holds before anything happens: the full web address, a Wi-Fi network and password, an email, a phone number or a contact card you can save. Links never open on their own, so you can check them first, a useful habit because QR codes are often used to send people to fake sites. Images and camera frames are read on your device. Turn on “Keep scanning” to scan many codes in a row into a list you can copy or save as a CSV file. A contact card shows every field it holds, including job title, work phone, address and note.",
    "seoTitle": "QR Code Reader Online – Scan from Image or Camera",
    "seoDescription": "Scan a QR code from an image, screenshot or camera in your browser. See the link, Wi-Fi password or contact before opening it. Free and private.",
    "keywords": [
      "qr code reader",
      "scan qr code from image",
      "qr code scanner online",
      "read qr code",
      "qr scanner",
      "decode qr code"
    ],
    "howToSteps": [
      {
        "title": "Add the code",
        "description": "Drop or choose an image with a QR code, or scan it with your camera."
      },
      {
        "title": "See what it holds",
        "description": "Links, Wi-Fi details, emails, phone numbers and contacts are shown clearly."
      },
      {
        "title": "Check before opening",
        "description": "Read the full address before you open a link."
      },
      {
        "title": "Use it",
        "description": "Copy the text, open the link, call, email or save the contact."
      }
    ],
    "features": [
      {
        "title": "Image or camera",
        "description": "Read codes in screenshots and photos, or point your camera at one."
      },
      {
        "title": "Safe by default",
        "description": "Links never open automatically; you see the full address first."
      },
      {
        "title": "Wi-Fi and contacts",
        "description": "Shows network passwords and lets you save contact cards."
      },
      {
        "title": "Private",
        "description": "Images and camera frames are processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How do I scan a QR code that is on my own screen?",
        "answer": "Take a screenshot and add it here; you don't need a second device."
      },
      {
        "question": "Why should I check links first?",
        "answer": "QR codes on posters, parking meters and emails are sometimes swapped for ones that lead to fake sites. Make sure the address is the one you expect before you open it or enter any details."
      },
      {
        "question": "The camera doesn't start. What can I do?",
        "answer": "Allow camera access for this site in your browser's settings, or take a photo of the code and add the image instead."
      },
      {
        "question": "Are my images or camera sent anywhere?",
        "answer": "No. Everything is read on your device."
      }
    ]
  },
  "barcode-generator": {
    "name": "Barcode Generator",
    "shortName": "Barcode Generator",
    "tagline": "Make Code 128, EAN, UPC, ISBN, Code 39, ITF-14, GS1-128, Data Matrix, PDF417 and Aztec barcodes as PNG or SVG. Free, and it runs on your device.",
    "intro": "Barcode Generator makes the barcodes people actually print: Code 128 for shipping and inventory labels, EAN and UPC for products, ISBN for books, Code 39 for parts and badges, ITF-14 for cartons, GS1-128 for logistics, and the 2D codes Data Matrix, PDF417 and Aztec. Type the number or text and the barcode appears straight away. Check digits are added for you and mistakes are pointed out as you type. Every barcode is read back with a scanner engine before you download it as PNG or SVG. Everything happens in your browser.",
    "seoTitle": "Barcode Generator – Free, PNG and SVG, No Sign-up",
    "seoDescription": "Make Code 128, EAN-13, UPC, ISBN, Code 39, Data Matrix, PDF417 barcodes in your browser. Check digits added, scan-tested, PNG or SVG.",
    "keywords": [
      "barcode generator",
      "free barcode generator",
      "code 128 generator",
      "barcode maker",
      "create barcode online"
    ],
    "howToSteps": [
      {
        "title": "Choose the barcode type",
        "description": "Code 128 suits most labels; pick EAN or UPC for products and ISBN for books."
      },
      {
        "title": "Type the number or text",
        "description": "The barcode appears as you type. Problems, such as a wrong check digit, are explained."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or as SVG for print."
      }
    ],
    "features": [
      {
        "title": "Checked as you type",
        "description": "Wrong lengths, letters in number-only codes and wrong check digits are pointed out before you download."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      },
      {
        "title": "Made on your device",
        "description": "Codes are drawn in your browser; nothing you type is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Which barcode type should I use?",
        "answer": "For your own labels, inventory or shipping, Code 128: it holds letters and digits and every scanner reads it. For products sold in shops, EAN-13 (or UPC-A in North America). For books, ISBN."
      },
      {
        "question": "Do I need to register the number?",
        "answer": "To sell a product in shops, yes: EAN and UPC numbers come from GS1, the organisation that runs the system. For your own stock, shelves or internal use, any number works."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "ean-barcode-generator": {
    "name": "EAN Barcode Generator",
    "shortName": "EAN Barcode",
    "tagline": "Make EAN-13 and EAN-8 product barcodes with the check digit added for you. Free, and it runs on your device.",
    "intro": "EAN-13 is the barcode on products in shops across the world, and EAN-8 is its short version for small packages. Type the first 12 digits (or 7 for EAN-8) and the check digit is worked out and added; if you type all 13, the tool confirms the last digit is right. The barcode is drawn to the standard, with the digits underneath, and read back with a scanner engine before you save it as PNG or SVG. Nothing is uploaded. A 2- or 5-digit add-on, such as a magazine’s issue number, can go to the right.",
    "seoTitle": "EAN-13 Barcode Generator – Free, Check Digit Added",
    "seoDescription": "Make EAN-13 and EAN-8 barcodes in your browser. Check digit calculated for you, scan-tested, PNG or SVG for print. Free, nothing uploaded.",
    "keywords": [
      "ean barcode generator",
      "ean-13 barcode generator",
      "ean 13 generator",
      "ean-8 barcode",
      "product barcode generator"
    ],
    "howToSteps": [
      {
        "title": "Type the EAN number",
        "description": "12 digits for EAN-13 or 7 for EAN-8; the check digit is added. Switch type in the list."
      },
      {
        "title": "Adjust the size",
        "description": "Set the bar width and height for your label."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG, or as SVG for packaging artwork."
      }
    ],
    "features": [
      {
        "title": "Check digit worked out",
        "description": "Leave the last digit off and it is calculated; type it and it is checked."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      },
      {
        "title": "Made on your device",
        "description": "Codes are drawn in your browser; nothing you type is uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Do I need to register the number?",
        "answer": "To sell a product in shops, yes: EAN and UPC numbers come from GS1, the organisation that runs the system. For your own stock, shelves or internal use, any number works."
      },
      {
        "question": "What is the difference between EAN-13 and UPC-A?",
        "answer": "They are the same system: a UPC-A number is an EAN-13 with a leading 0. Shops worldwide read both. Use UPC-A if your retailer asks for it, otherwise EAN-13."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "upc-barcode-generator": {
    "name": "UPC Barcode Generator",
    "shortName": "UPC Barcode",
    "tagline": "Make UPC-A and UPC-E product barcodes for the USA and Canada, with the check digit added. Free, and it runs on your device.",
    "intro": "UPC-A is the 12-digit barcode on products sold in the USA and Canada, and UPC-E is its compressed form for small items like cans and cosmetics. Type the first 11 digits of a UPC-A and the check digit is added; type all 12 and it is checked. UPC-E takes 6 digits, or 7 to 8 starting with 0 or 1. Each barcode is drawn to the standard, read back with a scanner engine and saved as PNG or SVG. Everything happens in your browser. A 2- or 5-digit add-on, such as a magazine’s issue number, can go to the right.",
    "seoTitle": "UPC Barcode Generator – UPC-A and UPC-E, Free",
    "seoDescription": "Make UPC-A and UPC-E barcodes in your browser with the check digit added. Scan-tested, PNG or SVG for packaging. Free, nothing uploaded.",
    "keywords": [
      "upc barcode generator",
      "upc-a generator",
      "upc code generator",
      "upc-e barcode",
      "free upc barcode"
    ],
    "howToSteps": [
      {
        "title": "Type the UPC number",
        "description": "11 digits for UPC-A, or a UPC-E number; choose the type in the list."
      },
      {
        "title": "Adjust the size",
        "description": "Set the bar width and height to fit your packaging."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG, or as SVG for print."
      }
    ],
    "features": [
      {
        "title": "Check digit worked out",
        "description": "The last digit is calculated or confirmed for you."
      },
      {
        "title": "UPC-E for small items",
        "description": "Make the short UPC-E version for cans, tubes and small boxes."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      }
    ],
    "faqs": [
      {
        "question": "Do I need to register the number?",
        "answer": "To sell a product in shops, yes: EAN and UPC numbers come from GS1, the organisation that runs the system. For your own stock, shelves or internal use, any number works."
      },
      {
        "question": "When should I use UPC-E?",
        "answer": "Only when the package is too small for UPC-A and your number can be compressed; UPC-E numbers start with 0 or 1."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "isbn-barcode-generator": {
    "name": "ISBN Barcode Generator",
    "shortName": "ISBN Barcode",
    "tagline": "Make the barcode for the back cover of a book from its ISBN-13 or ISBN-10. Free, and it runs on your device.",
    "intro": "The barcode on the back of a book is the book's ISBN written as an EAN-13. Type your ISBN-13, or an older ISBN-10 that is converted for you, and the barcode appears with the check digit verified. Type the ISBN with its hyphens, as printed on the copyright page, and the ISBN line is printed above the bars the way publishers and bookshops expect. Download it as SVG for your cover designer, or PNG. Everything happens in your browser. Add the 5-digit price add-on for US bookshops if you need it.",
    "seoTitle": "ISBN Barcode Generator – Free Book Barcode, SVG",
    "seoDescription": "Make the ISBN barcode for your book cover in your browser. ISBN-13 or ISBN-10, check digit verified, SVG for print. Free, nothing uploaded.",
    "keywords": [
      "isbn barcode generator",
      "book barcode generator",
      "isbn barcode",
      "isbn to barcode",
      "free isbn barcode"
    ],
    "howToSteps": [
      {
        "title": "Type the ISBN",
        "description": "Use the hyphens from your copyright page to print the ISBN line above the bars."
      },
      {
        "title": "Check the preview",
        "description": "The check digit is verified and the barcode is scan-tested."
      },
      {
        "title": "Download it",
        "description": "Save it as SVG for your cover designer, or PNG."
      }
    ],
    "features": [
      {
        "title": "ISBN-10 converted",
        "description": "An older ISBN-10 is turned into the ISBN-13 that the barcode needs."
      },
      {
        "title": "ISBN line above the bars",
        "description": "With hyphens, the human-readable ISBN is printed above the barcode."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      }
    ],
    "faqs": [
      {
        "question": "Where do I get an ISBN?",
        "answer": "From your country's ISBN agency, or through your publisher or self-publishing platform. This tool draws the barcode for an ISBN you already have."
      },
      {
        "question": "Can I add the price (the small barcode to the right)?",
        "answer": "Yes. Type 5 digits under Add-on: 5 followed by the US price (51299 for $12.99), or 90000 when there is no price. It is drawn to the right of the ISBN barcode, the way US bookshops expect."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "data-matrix-generator": {
    "name": "Data Matrix Generator",
    "shortName": "Data Matrix",
    "tagline": "Make Data Matrix codes for parts, labels and packaging from text or a link. Free, and it runs on your device.",
    "intro": "Data Matrix is a small square 2D code that fits a lot of information into very little space, which is why it is used on electronic parts, medicine packs, lab samples and shipping labels. Type the text, a serial number or a link and the code appears straight away, sized by the module width you choose. Phone cameras and industrial scanners read it, and every code is read back before you download it as PNG or SVG. Everything happens in your browser.",
    "seoTitle": "Data Matrix Generator – Free 2D Code, PNG and SVG",
    "seoDescription": "Make Data Matrix codes from text, serial numbers or links in your browser. Scan-tested, PNG or SVG, any size. Free, nothing uploaded.",
    "keywords": [
      "data matrix generator",
      "datamatrix code generator",
      "data matrix barcode",
      "2d barcode generator",
      "datamatrix online"
    ],
    "howToSteps": [
      {
        "title": "Type the content",
        "description": "Text, a serial number or a link."
      },
      {
        "title": "Choose the size",
        "description": "Set the module width; Data Matrix stays readable when printed very small."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG."
      }
    ],
    "features": [
      {
        "title": "Fits small spaces",
        "description": "Holds far more than a 1D barcode in a tiny square."
      },
      {
        "title": "Any language",
        "description": "Text in any language is stored so that scanners read it back correctly."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      }
    ],
    "faqs": [
      {
        "question": "Data Matrix or QR code?",
        "answer": "Both are square codes. Data Matrix stays readable at smaller sizes and is the standard on parts and medicines; QR codes are what most people's phones expect for links."
      },
      {
        "question": "Can phones read Data Matrix?",
        "answer": "Many phone scanner apps can, and Google Lens can. The built-in camera app on some phones reads only QR codes."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "pdf417-generator": {
    "name": "PDF417 Barcode Generator",
    "shortName": "PDF417",
    "tagline": "Make PDF417 barcodes, the stacked code used on tickets, ID cards and shipping documents. Free, and it runs on your device.",
    "intro": "PDF417 is the wide, stacked barcode you see on boarding passes, driving licences and shipping paperwork. It holds hundreds of characters, and scanners can still read it when part of it is damaged. Type or paste the text and the barcode appears; choose the module width to fit your layout, then download it as PNG or SVG after it has been read back with a scanner engine. Everything happens in your browser, so the data never leaves your device.",
    "seoTitle": "PDF417 Barcode Generator – Free, PNG and SVG",
    "seoDescription": "Make PDF417 barcodes in your browser for tickets, IDs and documents. Holds long text, scan-tested, PNG or SVG. Free, nothing uploaded.",
    "keywords": [
      "pdf417 generator",
      "pdf417 barcode generator",
      "pdf 417 barcode",
      "stacked barcode generator",
      "boarding pass barcode"
    ],
    "howToSteps": [
      {
        "title": "Type or paste the text",
        "description": "PDF417 holds long text, such as several fields from a form."
      },
      {
        "title": "Choose the size",
        "description": "Set the module width for your ticket or document."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG."
      }
    ],
    "features": [
      {
        "title": "Holds long text",
        "description": "Hundreds of characters in one barcode."
      },
      {
        "title": "Damage-tolerant",
        "description": "Built-in error correction keeps it readable when scuffed."
      },
      {
        "title": "Scan-tested",
        "description": "Each barcode is read back with a scanner engine, so you know it works before you print it."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      }
    ],
    "faqs": [
      {
        "question": "Can I make a driving licence barcode?",
        "answer": "PDF417 is the barcode type used, but official ID documents follow strict formats and are issued by authorities. Use this for your own tickets, labels and documents."
      },
      {
        "question": "Which scanners read PDF417?",
        "answer": "Most 2D scanners and many phone scanner apps do."
      },
      {
        "question": "How big should I print it?",
        "answer": "Keep the bars crisp and give them space: print at 100% (don't stretch it), leave a white margin around the code, and use dark bars on a light background."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "barcode-scanner": {
    "name": "Barcode Scanner",
    "shortName": "Barcode Scanner",
    "tagline": "Read EAN, UPC, Code 128, Code 39, Data Matrix, PDF417, QR and more from a photo or your camera. Free, and it runs on your device.",
    "intro": "Barcode Scanner reads barcodes from a photo, a screenshot or your camera: product codes (EAN and UPC), ISBNs on books, Code 128 and Code 39 labels, ITF cartons, GS1 DataBar, and 2D codes like Data Matrix, PDF417, Aztec and QR codes. It finds several codes in one picture and shows each one with its type, ready to copy. The camera picture and photos are processed in your browser and never uploaded. Turn on “Keep scanning” to scan many codes in a row into a list you can copy or save as a CSV file. The list counts each code, with − and + to correct it, so it also works for stock-taking; the CSV has a count column.",
    "seoTitle": "Barcode Scanner Online – Read From Photo or Camera",
    "seoDescription": "Scan EAN, UPC, Code 128, Data Matrix, PDF417 and QR codes from a photo or your camera, in your browser. Free, private, nothing uploaded.",
    "keywords": [
      "barcode scanner online",
      "scan barcode from image",
      "barcode reader",
      "read barcode from photo",
      "upc scanner"
    ],
    "howToSteps": [
      {
        "title": "Add a photo or use the camera",
        "description": "Drop a picture, paste a screenshot, or point your camera at the barcode."
      },
      {
        "title": "Read the result",
        "description": "Each barcode found is shown with its type, such as EAN-13 or Data Matrix."
      },
      {
        "title": "Copy it",
        "description": "Copy the number or text, or open a link it contains."
      }
    ],
    "features": [
      {
        "title": "Dozens of types",
        "description": "1D barcodes, 2D codes and QR codes in one scanner."
      },
      {
        "title": "Several at once",
        "description": "Finds more than one barcode in a picture."
      },
      {
        "title": "Camera or photo",
        "description": "Scan live with your camera or from any saved image."
      },
      {
        "title": "Private",
        "description": "Pictures and camera frames are read on your device and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "Why isn't my barcode found?",
        "answer": "Make sure it is in focus, well lit and fills a good part of the picture, with no strong reflections. Very small or blurred barcodes can't be read."
      },
      {
        "question": "Can it look up the product?",
        "answer": "No. It reads the number in the barcode; it doesn't search product databases, so nothing you scan is sent anywhere."
      },
      {
        "question": "Does the camera need permission?",
        "answer": "Yes, your browser asks once. The video stays on your device and stops as soon as a code is found."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. Photos and camera frames are read in your browser and stay on your device."
      }
    ]
  },
  "wifi-qr-code-generator": {
    "name": "Wi-Fi QR Code Generator",
    "shortName": "Wi-Fi QR Code",
    "tagline": "Make a QR code guests scan to join your Wi-Fi without typing the password. Free, and it runs on your device.",
    "intro": "A Wi-Fi QR code lets guests, customers and family join your network by pointing their phone camera at it: no spelling out a long password. Enter the network name and password, pick the security type, and the code appears straight away. iPhones and Android phones understand it with the built-in camera. Print it for the fridge, a café table or a meeting room. Your password is put into the code in your browser and never uploaded. Or download a printable card with the code, the network name and the password.",
    "seoTitle": "Wi-Fi QR Code Generator – Share Wi-Fi Without Password",
    "seoDescription": "Make a Wi-Fi QR code in your browser so guests join your network by scanning. Works with iPhone and Android cameras. Free, nothing uploaded.",
    "keywords": [
      "wifi qr code generator",
      "wifi qr code",
      "qr code for wifi password",
      "share wifi qr code",
      "wi-fi qr code"
    ],
    "howToSteps": [
      {
        "title": "Enter the network details",
        "description": "Network name (SSID), password and security type."
      },
      {
        "title": "Style it",
        "description": "Choose colors or add a logo if you like."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG and print it or add it to your design."
      }
    ],
    "features": [
      {
        "title": "Works with phone cameras",
        "description": "iPhone and Android cameras offer to join the network when they see it."
      },
      {
        "title": "Tested before you save",
        "description": "The QR code is read back as soon as it is made, so you know it scans."
      },
      {
        "title": "Your colors and logo",
        "description": "Pick colors and add a logo in the middle; error correction is raised so it still scans."
      },
      {
        "title": "Private",
        "description": "The code is made in your browser. Your details are not uploaded or stored."
      }
    ],
    "faqs": [
      {
        "question": "Is it safe to print my Wi-Fi password?",
        "answer": "Anyone who scans the code can join the network, just as if you told them the password. Use a guest network for public places."
      },
      {
        "question": "Which security type do I choose?",
        "answer": "WPA/WPA2/WPA3 for almost every modern router. WEP only for very old ones; Open for networks without a password."
      },
      {
        "question": "Does the QR code expire?",
        "answer": "No. The information is inside the code itself, not on a server, so it works as long as the details stay correct."
      },
      {
        "question": "Is my information stored?",
        "answer": "No. The QR code is made in your browser and nothing you type leaves your device."
      }
    ]
  },
  "whatsapp-qr-code-generator": {
    "name": "WhatsApp QR Code Generator",
    "shortName": "WhatsApp QR",
    "tagline": "Make a QR code that opens a WhatsApp chat with your number, with a message ready to send. Free, and it runs on your device.",
    "intro": "A WhatsApp QR code lets customers start a chat with you without saving your number first. Enter your phone number with its country code and, if you like, a message that will be typed in for them, such as 'Hi, I'd like to book a table'. Scanning the code opens WhatsApp on that chat. Put it on your shop window, menu, flyer or business card. The code is made in your browser and nothing is uploaded.",
    "seoTitle": "WhatsApp QR Code Generator – Free Chat Link QR",
    "seoDescription": "Make a QR code that opens a WhatsApp chat with your number and a ready message. For shops, menus and cards. Free, nothing uploaded.",
    "keywords": [
      "whatsapp qr code generator",
      "whatsapp qr code",
      "qr code for whatsapp",
      "whatsapp chat link qr",
      "wa.me qr code"
    ],
    "howToSteps": [
      {
        "title": "Enter your number",
        "description": "With the country code, such as +44 7700 900123."
      },
      {
        "title": "Add a message",
        "description": "Optional: text that is typed in for the person who scans it."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG and print it or add it to your design."
      }
    ],
    "features": [
      {
        "title": "No number saving",
        "description": "People chat with you without adding you to their contacts first."
      },
      {
        "title": "Ready-made message",
        "description": "Start the conversation with your own words."
      },
      {
        "title": "Tested before you save",
        "description": "The QR code is read back as soon as it is made, so you know it scans."
      },
      {
        "title": "Your colors and logo",
        "description": "Pick colors and add a logo in the middle; error correction is raised so it still scans."
      }
    ],
    "faqs": [
      {
        "question": "Does it work with WhatsApp Business?",
        "answer": "Yes. It opens a chat with whichever WhatsApp account uses that number."
      },
      {
        "question": "Why do I need the country code?",
        "answer": "WhatsApp links use the full international number, so the code works from any country."
      },
      {
        "question": "Does the QR code expire?",
        "answer": "No. The information is inside the code itself, not on a server, so it works as long as the details stay correct."
      },
      {
        "question": "Is my information stored?",
        "answer": "No. The QR code is made in your browser and nothing you type leaves your device."
      }
    ]
  },
  "vcard-qr-code-generator": {
    "name": "vCard QR Code Generator",
    "shortName": "vCard QR Code",
    "tagline": "Make a QR code that saves your name, phone, email and website to a phone's contacts. Free, and it runs on your device.",
    "intro": "A vCard QR code turns a business card into one scan: people point their camera at it and their phone offers to save you as a contact, with your name, phone number, email, company and website filled in. Enter your details, style the code with your colors or logo, and download it for your business card, email signature, badge or booth. The details go into the code in your browser and are not stored anywhere. First and last name are saved separately, and you can add a job title, work phone, address and a note.",
    "seoTitle": "vCard QR Code Generator – Business Card QR, Free",
    "seoDescription": "Make a vCard QR code that saves your contact details in one scan. For business cards and badges. Colors and logo, free, nothing uploaded.",
    "keywords": [
      "vcard qr code generator",
      "business card qr code",
      "contact qr code",
      "vcard qr code",
      "qr code for contact details"
    ],
    "howToSteps": [
      {
        "title": "Enter your details",
        "description": "Name, phone, email, company and website."
      },
      {
        "title": "Style it",
        "description": "Choose colors or add your logo."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG and print it or add it to your design."
      }
    ],
    "features": [
      {
        "title": "Saves in one scan",
        "description": "Phones offer to add the contact with every field filled in."
      },
      {
        "title": "Tested before you save",
        "description": "The QR code is read back as soon as it is made, so you know it scans."
      },
      {
        "title": "Your colors and logo",
        "description": "Pick colors and add a logo in the middle; error correction is raised so it still scans."
      },
      {
        "title": "Private",
        "description": "The code is made in your browser. Your details are not uploaded or stored."
      }
    ],
    "faqs": [
      {
        "question": "Do people need an app?",
        "answer": "No. The built-in camera on iPhones and most Android phones recognises contact QR codes."
      },
      {
        "question": "Can I change my details later?",
        "answer": "The details are inside the code, so make a new code when they change."
      },
      {
        "question": "Does the QR code expire?",
        "answer": "No. The information is inside the code itself, not on a server, so it works as long as the details stay correct."
      },
      {
        "question": "Is my information stored?",
        "answer": "No. The QR code is made in your browser and nothing you type leaves your device."
      }
    ]
  },
  "payment-qr-code-generator": {
    "name": "Payment QR Code Generator",
    "shortName": "Payment QR",
    "tagline": "Make a QR code for UPI payments in India or SEPA bank transfers in Europe. Free, and it runs on your device.",
    "intro": "A payment QR code lets people pay you by scanning instead of typing account details. Choose UPI, the system behind Google Pay, PhonePe, Paytm and BHIM in India, or a SEPA transfer, the EPC QR code that many banking apps in Europe read. Enter your account and, if you like, a fixed amount and a note; the details are checked (UPI ID format, IBAN check digits) before the code is made. Nothing is uploaded, and no money passes through this site.",
    "seoTitle": "Payment QR Code Generator – UPI and SEPA, Free",
    "seoDescription": "Make a UPI payment QR code or a SEPA (EPC) bank transfer QR code in your browser. Account details checked. Free, nothing uploaded.",
    "keywords": [
      "payment qr code generator",
      "upi qr code generator",
      "sepa qr code generator",
      "epc qr code",
      "bank transfer qr code"
    ],
    "howToSteps": [
      {
        "title": "Choose UPI or SEPA",
        "description": "UPI for India; SEPA transfer for euro bank accounts in Europe."
      },
      {
        "title": "Enter the account",
        "description": "Your UPI ID or IBAN and name, plus an optional amount and note."
      },
      {
        "title": "Download it",
        "description": "Save it as PNG or SVG and print it or add it to your design."
      }
    ],
    "features": [
      {
        "title": "Account details checked",
        "description": "UPI IDs are checked for their format and IBANs for their check digits."
      },
      {
        "title": "Optional fixed amount",
        "description": "Leave it empty to let the payer type the amount."
      },
      {
        "title": "Tested before you save",
        "description": "The QR code is read back as soon as it is made, so you know it scans."
      },
      {
        "title": "Private",
        "description": "The code is made in your browser. Your details are not uploaded or stored."
      }
    ],
    "faqs": [
      {
        "question": "Which apps read it?",
        "answer": "UPI codes open in UPI apps such as Google Pay, PhonePe, Paytm and BHIM. SEPA (EPC) codes are read by many banking apps in Germany, Austria, the Netherlands, Belgium, Finland and other SEPA countries; not every bank supports them."
      },
      {
        "question": "Is it safe?",
        "answer": "The code only fills in the payment details; the payer still confirms the payment in their own app. Check the details carefully before you print the code."
      },
      {
        "question": "Does the QR code expire?",
        "answer": "No. The information is inside the code itself, not on a server, so it works as long as the details stay correct."
      },
      {
        "question": "Is my information stored?",
        "answer": "No. The QR code is made in your browser and nothing you type leaves your device."
      }
    ]
  },
  "bulk-qr-code-generator": {
    "name": "Bulk QR Code Generator",
    "shortName": "Bulk QR Codes",
    "tagline": "Make hundreds of QR codes at once from a list or CSV and download them in one ZIP. Free, and it runs on your device.",
    "intro": "Bulk QR Code Generator turns a list into QR codes: links for every product page, codes for every table, asset tags for a whole stock room. Paste one link or text per line, or load a CSV file, and optionally put a file name before each one so the files are easy to match. Choose PNG or SVG and a size, then download them all in one ZIP. Up to 1,000 codes are made in your browser; your list is never uploaded. Or put them all on a printable A4 or US Letter sheet, with each name under its code, ready to cut out. Pick the code and background colours, the error correction and the margin, the same as for a single code.",
    "seoTitle": "Bulk QR Code Generator – Free, CSV to ZIP",
    "seoDescription": "Make up to 1,000 QR codes at once from a list or CSV in your browser. Your own file names, PNG or SVG, one ZIP. Free, nothing uploaded.",
    "keywords": [
      "bulk qr code generator",
      "batch qr code generator",
      "qr code generator from csv",
      "multiple qr codes",
      "mass qr code generator"
    ],
    "howToSteps": [
      {
        "title": "Paste your list",
        "description": "One link or text per line, or load a CSV or text file."
      },
      {
        "title": "Name the files",
        "description": "Optionally start each line with a file name and a comma."
      },
      {
        "title": "Download the ZIP",
        "description": "Choose PNG or SVG and a size, then save all the codes at once."
      }
    ],
    "features": [
      {
        "title": "Up to 1,000 codes",
        "description": "Make a whole batch in one go."
      },
      {
        "title": "Your file names",
        "description": "Name each file so it matches your product, table or asset."
      },
      {
        "title": "PNG or SVG",
        "description": "Images for documents, or vectors for print."
      },
      {
        "title": "Private",
        "description": "Your list is processed in your browser and never uploaded."
      }
    ],
    "faqs": [
      {
        "question": "How do I add file names?",
        "answer": "Tick the option and write each line as name, content (for example: table-4, https://example.com/menu). Without names, files are numbered."
      },
      {
        "question": "Can I make Wi-Fi or contact codes in bulk?",
        "answer": "Yes, if each line holds the full code content, such as WIFI:T:WPA;S:Name;P:password;;. For one-off codes, the single QR generators fill this in for you."
      },
      {
        "question": "Is there a limit?",
        "answer": "1,000 codes per batch. Make several batches for more."
      },
      {
        "question": "Is my information stored?",
        "answer": "No. The QR code is made in your browser and nothing you type leaves your device."
      }
    ]
  },
  "bulk-barcode-generator": {
    "name": "Bulk Barcode Generator",
    "shortName": "Bulk Barcodes",
    "tagline": "Make hundreds of barcodes at once from a list or CSV, checked and saved in one ZIP. Free, and it runs on your device.",
    "intro": "Bulk Barcode Generator makes a barcode for every line of a list: product codes for a catalogue, Code 128 labels for a warehouse, ISBNs for a book series. Choose the barcode type, paste the numbers or load a CSV, and each line is checked as you type: wrong lengths, letters in number-only codes and wrong check digits are listed by line, and missing check digits are added. Download the valid ones as PNG or SVG in one ZIP. Up to 1,000 barcodes are made in your browser and nothing is uploaded. Or put them all on a printable A4 or US Letter sheet, with each name under its code, ready to cut out. On the sheet, barcodes print at their standard size; if one is too wide for its column, you are told how many were shrunk and how many per row fit them full size.",
    "seoTitle": "Bulk Barcode Generator – CSV to ZIP, Free",
    "seoDescription": "Make up to 1,000 barcodes at once from a list or CSV: Code 128, EAN, UPC, ISBN, Data Matrix and more. Checked, PNG or SVG ZIP. Free.",
    "keywords": [
      "bulk barcode generator",
      "batch barcode generator",
      "barcode generator from csv",
      "multiple barcodes",
      "mass barcode generator"
    ],
    "howToSteps": [
      {
        "title": "Choose the barcode type",
        "description": "Code 128, EAN-13, UPC-A, ISBN, Data Matrix and more."
      },
      {
        "title": "Paste your list",
        "description": "One number or text per line, optionally with a file name first; problems are listed by line."
      },
      {
        "title": "Download the ZIP",
        "description": "Choose PNG or SVG, then save every valid barcode at once."
      }
    ],
    "features": [
      {
        "title": "Checked as you type",
        "description": "Wrong lengths, letters in number-only codes and wrong check digits are pointed out before you download."
      },
      {
        "title": "Check digits added",
        "description": "EAN, UPC, ITF-14 and ISBN numbers get their check digit when it is left off."
      },
      {
        "title": "Your file names",
        "description": "Name each file after its product or item."
      },
      {
        "title": "PNG or SVG",
        "description": "PNG for documents and labels, SVG for print and design software at any size."
      }
    ],
    "faqs": [
      {
        "question": "What happens to lines with problems?",
        "answer": "They are listed with the reason and left out of the ZIP; the rest are made."
      },
      {
        "question": "Do I need to register the number?",
        "answer": "To sell a product in shops, yes: EAN and UPC numbers come from GS1, the organisation that runs the system. For your own stock, shelves or internal use, any number works."
      },
      {
        "question": "Is there a limit?",
        "answer": "1,000 barcodes per batch. Make several batches for more."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. The code is made in your browser, and what you type stays on your device."
      }
    ]
  },
  "word-to-pdf": {
    "name": "Word to PDF",
    "shortName": "Word → PDF",
    "tagline": "Convert Word documents to PDF with the layout, fonts and images kept. Free, with no sign-up and no watermark.",
    "intro": "Word to PDF turns Word documents into a PDF that looks the same on every device and is ready to email, print or upload to a portal. It accepts DOC, DOCX, ODT, RTF or TXT. Headers, footers, page numbers, tables and images are kept. The conversion uses LibreOffice on our server: your file is sent over an encrypted connection and deleted as soon as the PDF comes back.",
    "seoTitle": "Word to PDF Converter – Free, No Sign-Up",
    "seoDescription": "Convert Word documents to PDF online for free. Keeps layout, fonts and images. No sign-up, no watermark; files are deleted right after.",
    "keywords": [
      "word to pdf",
      "convert word to pdf",
      "docx to pdf",
      "doc to pdf",
      "word to pdf converter free",
      "save word as pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your file",
        "description": "Drop or choose a file in DOC, DOCX, ODT, RTF or TXT format, up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Click Convert to PDF. Headings, links, tables, headers and footers come along; it usually takes a few seconds."
      },
      {
        "title": "Download the PDF",
        "description": "The PDF downloads automatically; you can download it again from the button."
      }
    ],
    "features": [
      {
        "title": "Headings become bookmarks",
        "description": "Word headings turn into PDF bookmarks you can click to jump to a section, and links stay clickable."
      },
      {
        "title": "Same line breaks",
        "description": "Calibri, Cambria, Arial and Times are replaced by fonts with exactly the same widths, so text wraps and pages break as in Word."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is stored after the conversion."
      },
      {
        "title": "Free",
        "description": "No sign-up, no watermark, no daily limit."
      }
    ],
    "faqs": [
      {
        "question": "Will my PDF look exactly like the original?",
        "answer": "Usually, yes. Calibri, Cambria, Arial and Times are swapped for fonts with the same character widths, so text wraps the same way. A rare font that isn’t on our server is replaced by a similar one and can move a line, so check the PDF before sending it."
      },
      {
        "question": "Do tracked changes and comments appear in the PDF?",
        "answer": "The document is converted as it shows when opened, so accept or reject tracked changes first. Comments are added as PDF comments, the notes shown in a PDF reader’s comment panel, so delete them first if they shouldn’t be shared."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "excel-to-pdf": {
    "name": "Excel to PDF",
    "shortName": "Excel → PDF",
    "tagline": "Convert Excel spreadsheets to PDF with the layout, fonts and images kept. Free, with no sign-up and no watermark.",
    "intro": "Excel to PDF turns Excel spreadsheets into a PDF that looks the same on every device and is ready to email, print or upload to a portal. It accepts XLS, XLSX, ODS or CSV. Every sheet with content becomes part of the PDF, using the page setup saved in the file. The conversion uses LibreOffice on our server: your file is sent over an encrypted connection and deleted as soon as the PDF comes back.",
    "seoTitle": "Excel to PDF Converter – Free, No Sign-Up",
    "seoDescription": "Convert Excel spreadsheets to PDF online for free. Keeps layout, fonts and images. No sign-up, no watermark; files are deleted right after.",
    "keywords": [
      "excel to pdf",
      "convert excel to pdf",
      "xlsx to pdf",
      "xls to pdf",
      "spreadsheet to pdf",
      "csv to pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your file",
        "description": "Drop or choose a file in XLS, XLSX, ODS or CSV format, up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Tick Fit each sheet on one page if you want every sheet on a single page, then click Convert to PDF."
      },
      {
        "title": "Download the PDF",
        "description": "The PDF downloads automatically; you can download it again from the button."
      }
    ],
    "features": [
      {
        "title": "Hidden data stays out",
        "description": "Hidden sheets and hidden columns are left out, and a print area set in the spreadsheet is respected."
      },
      {
        "title": "Each sheet on one page",
        "description": "Tick Fit each sheet on one page to scale every sheet down to a single page, the way Excel’s own fit-to-page print setting does."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is stored after the conversion."
      },
      {
        "title": "Free",
        "description": "No sign-up, no watermark, no daily limit."
      }
    ],
    "faqs": [
      {
        "question": "Will my PDF look exactly like the original?",
        "answer": "Mostly, yes. The PDF follows the page setup saved in the spreadsheet (paper size, orientation, margins and page breaks), and fonts such as Calibri are swapped for ones with the same widths. Very wide sheets are split across pages unless you fit each sheet on one page."
      },
      {
        "question": "Why is my sheet split across several pages?",
        "answer": "The PDF follows the print settings saved in the spreadsheet. To get each sheet on one page, tick “Fit each sheet on one page”: each sheet is scaled down to fit one page, so large sheets print small. Hidden sheets and columns stay out either way, and a print area is respected."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "powerpoint-to-pdf": {
    "name": "PowerPoint to PDF",
    "shortName": "PPT → PDF",
    "tagline": "Convert PowerPoint presentations to PDF with the layout, fonts and images kept. Free, with no sign-up and no watermark.",
    "intro": "PowerPoint to PDF turns PowerPoint presentations into a PDF that looks the same on every device and is ready to email, print or upload to a portal. It accepts PPT, PPTX or ODP. Each slide becomes one PDF page. The conversion uses LibreOffice on our server: your file is sent over an encrypted connection and deleted as soon as the PDF comes back.",
    "seoTitle": "PowerPoint to PDF Converter – Free, No Sign-Up",
    "seoDescription": "Convert PowerPoint presentations to PDF online for free. Keeps layout, fonts and images. No sign-up, no watermark; files are deleted right after.",
    "keywords": [
      "powerpoint to pdf",
      "ppt to pdf",
      "pptx to pdf",
      "convert powerpoint to pdf",
      "slides to pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your file",
        "description": "Drop or choose a file in PPT, PPTX or ODP format, up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Click Convert to PDF. Every visible slide becomes a page, and hidden slides are skipped."
      },
      {
        "title": "Download the PDF",
        "description": "The PDF downloads automatically; you can download it again from the button."
      }
    ],
    "features": [
      {
        "title": "One slide per page",
        "description": "Each visible slide becomes one PDF page in the presentation’s own shape; hidden slides are left out."
      },
      {
        "title": "Text stays in its boxes",
        "description": "Common Office fonts are replaced by ones with the same widths, so titles and bullet points don’t spill out of their boxes."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is stored after the conversion."
      },
      {
        "title": "Free",
        "description": "No sign-up, no watermark, no daily limit."
      }
    ],
    "faqs": [
      {
        "question": "Will my PDF look exactly like the original?",
        "answer": "Usually, yes. Each slide becomes one page with its pictures, shapes and text in place, and common Office fonts are replaced by ones with the same widths. A rare font can be swapped for a similar one and make a line wrap differently, so check the PDF."
      },
      {
        "question": "Are animations and videos kept?",
        "answer": "No. A PDF shows each slide as a still page, so animations, transitions and embedded videos are left out. Hidden slides are left out too."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "pdf-to-word": {
    "name": "PDF to Word",
    "shortName": "PDF → Word",
    "tagline": "Turn a PDF into an editable Word document (DOCX). Free, with no sign-up.",
    "intro": "PDF to Word converts a PDF into a DOCX file you can edit in Word, Google Docs or LibreOffice. It works best on PDFs that were created from a text document, such as exported reports, letters and forms; text, paragraphs and images come across as editable content. Complex layouts such as magazines, columns and forms can need some tidying afterwards. Scanned PDFs are only pictures of text, so run them through OCR PDF first. The conversion uses pdf2docx and LibreOffice on our server, and the file is deleted right after. For scanned pages that have been through OCR, the Word file holds their text; pictures on those pages are left out.",
    "seoTitle": "PDF to Word Converter – Editable DOCX, Free",
    "seoDescription": "Convert PDF to an editable Word DOCX file online for free. Best for text PDFs; files are deleted right after. No sign-up.",
    "keywords": [
      "pdf to word",
      "convert pdf to word",
      "pdf to docx",
      "pdf to word editable",
      "pdf to doc free"
    ],
    "howToSteps": [
      {
        "title": "Choose your PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Click Convert to Word. The PDF is converted on our server."
      },
      {
        "title": "Edit the document",
        "description": "Open the downloaded DOCX in Word, Google Docs or LibreOffice."
      }
    ],
    "features": [
      {
        "title": "Editable text",
        "description": "Paragraphs and headings become normal, editable text."
      },
      {
        "title": "Images kept",
        "description": "Pictures in the PDF are placed in the document."
      },
      {
        "title": "Works with Word and Docs",
        "description": "The DOCX opens in Microsoft Word, Google Docs and LibreOffice."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is kept after the conversion."
      }
    ],
    "faqs": [
      {
        "question": "Why does my document look different from the PDF?",
        "answer": "PDFs store exact positions, while Word documents flow text. Simple documents convert well; columns, text boxes and complex forms may need adjusting after conversion."
      },
      {
        "question": "Can it convert a scanned PDF?",
        "answer": "A scanned PDF contains pictures of text, not text. Run it through OCR PDF first, then convert the searchable PDF to Word. Photos and charts on the scanned pages come across as pictures; a small logo beside text and handwritten signatures are left out."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "pdf-to-excel": {
    "name": "PDF to Excel",
    "shortName": "PDF → Excel",
    "tagline": "Turn the tables in a PDF into an Excel spreadsheet (XLSX), with numbers and dates as real values. Free, with no sign-up.",
    "intro": "PDF to Excel finds the tables in a PDF and puts them in an XLSX spreadsheet you can sort, filter and calculate with in Excel, Google Sheets or LibreOffice. It handles tables with lines and tables made only of aligned text, such as bank statements and reports, and joins a table that continues over several pages into one, without its repeated header. Numbers, amounts and percentages become real numbers that keep their look, and dates become real dates when the column makes the order of day and month clear. A PDF without tables gives one row per line of text. Scanned PDFs are only pictures of pages, so run them through OCR PDF first. The conversion runs on our server, and the file is deleted right after.",
    "seoTitle": "PDF to Excel Converter – Tables to XLSX, Free",
    "seoDescription": "Convert PDF tables to an editable Excel XLSX file for free. Bank statements and reports, with numbers kept as numbers. No sign-up.",
    "keywords": ["pdf to excel", "convert pdf to excel", "pdf to xlsx", "pdf table to excel", "bank statement pdf to excel"],
    "howToSteps": [
      { "title": "Choose your PDF", "description": "Drop or choose a PDF up to 30 MB." },
      { "title": "Convert", "description": "Click Convert to Excel. If you like, put each table on its own sheet first." },
      { "title": "Use the spreadsheet", "description": "Open the downloaded XLSX in Excel, Google Sheets or LibreOffice." },
    ],
    "features": [
      { "title": "Real numbers and dates", "description": "Amounts and percentages work in formulas, and dates can be sorted." },
      { "title": "Tables over several pages", "description": "A table that continues on the next page stays one table, without the repeated header." },
      { "title": "With or without lines", "description": "Finds tables with borders and tables made only of aligned columns of text." },
      { "title": "Files deleted right away", "description": "Nothing is kept after the conversion." },
    ],
    "faqs": [
      { "question": "Will the numbers work in formulas?", "answer": "Yes. Amounts such as 1,234.56, (45.00) or 12% become numbers that look the same, so you can add them up and sort them. Codes with leading zeros, such as 0042, and long account numbers stay text, so nothing is lost." },
      { "question": "Can it convert a scanned PDF?", "answer": "A scanned PDF contains pictures of text, not text. Run it through OCR PDF first, then convert the searchable PDF to Excel." },
      { "question": "What happens to dates?", "answer": "Dates become real dates when the column makes the order clear: 2025-03-17, or 17/03/2025 when some day in the column is above 12. A column with only dates such as 01/02/2025, which can be read two ways, stays text, so no date is changed by mistake." },
      { "question": "Is my file uploaded?", "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser." },
      { "question": "Is there a size limit?", "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes." },
    ],
  },
  "compress-pdf": {
    "name": "Compress PDF",
    "shortName": "Compress PDF",
    "tagline": "Make a PDF smaller for email and upload forms, with three quality levels or your own settings. Free, with no sign-up.",
    "intro": "Compress PDF reduces the file size of a PDF so it fits email attachments and the size limits of upload portals. It works best on PDFs with photos and scans, whose images are re-compressed and scaled down; choose Smallest for screens and email, Balanced for most uses, or High quality to keep detail for printing. The result shows how much smaller the file became, and if a PDF is already compact you get the original back rather than a bigger file. Compression uses Ghostscript on our server, and the file is deleted right after. PDFs with fillable forms keep their fields but shrink less. Choose Custom to set the image resolution and quality yourself, and tick Black and white to turn every colour grey.",
    "seoTitle": "Compress PDF – Reduce PDF File Size, Free",
    "seoDescription": "Reduce PDF file size online for free with three quality levels. Shows the saving; files are deleted right after. No sign-up.",
    "keywords": [
      "compress pdf",
      "reduce pdf size",
      "pdf compressor",
      "make pdf smaller",
      "compress pdf to 1mb",
      "shrink pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Pick a level",
        "description": "Smallest, Balanced or High quality. Or Custom, to set the resolution and quality yourself."
      },
      {
        "title": "Compress and download",
        "description": "See the size before and after, and save the smaller PDF."
      }
    ],
    "features": [
      {
        "title": "Three quality levels",
        "description": "From email-sized files to print-quality documents."
      },
      {
        "title": "Never bigger",
        "description": "If a PDF can't be made smaller, you get the original back."
      },
      {
        "title": "Real compression",
        "description": "Images are re-compressed and duplicate content is merged, which browser tools can't do."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is kept after compression."
      }
    ],
    "faqs": [
      {
        "question": "How much smaller will my PDF get?",
        "answer": "It depends on the content. Scans and photo-heavy PDFs often shrink by 50–90%. Text-only PDFs are already small and may barely change."
      },
      {
        "question": "Will the text stay sharp?",
        "answer": "Yes. Text and vector graphics are kept as they are; only images are re-compressed."
      },
      {
        "question": "My PDF must be under a specific size. What do I do?",
        "answer": "Try Smallest first. If it is still too big, choose Custom with a lower resolution and quality, or tick Black and white. You can also split the PDF into parts with Split PDF and compress each part."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "protect-pdf": {
    "name": "Protect PDF",
    "shortName": "Protect PDF",
    "tagline": "Add a password to a PDF with AES-256 encryption. Free, with no sign-up.",
    "intro": "Protect PDF locks a PDF with a password, so it can't be opened without it. Use it before emailing bank statements, payslips, ID documents or contracts. The PDF is encrypted with AES-256, the strongest encryption PDF readers support, and opens normally in Acrobat, browsers and phone apps once the password is entered. Choose a password of at least six characters and keep it safe: nobody can recover it. The encryption runs with qpdf on our server; the file and the password are deleted right after. You can also stop people printing, copying or changing it.",
    "seoTitle": "Protect PDF with Password – AES-256, Free",
    "seoDescription": "Add a password to a PDF with AES-256 encryption online for free. The file and password are deleted right after. No sign-up.",
    "keywords": [
      "protect pdf",
      "password protect pdf",
      "encrypt pdf",
      "lock pdf",
      "add password to pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Set a password",
        "description": "Type it twice; use at least six characters."
      },
      {
        "title": "Protect and download",
        "description": "Save the locked PDF and keep the password somewhere safe."
      }
    ],
    "features": [
      {
        "title": "AES-256 encryption",
        "description": "The strongest PDF encryption, supported by all modern readers."
      },
      {
        "title": "Opens everywhere",
        "description": "Acrobat, browsers and phone apps ask for the password."
      },
      {
        "title": "Password never stored",
        "description": "It is used once to encrypt the file, then discarded."
      },
      {
        "title": "Free",
        "description": "No sign-up and no watermark."
      }
    ],
    "faqs": [
      {
        "question": "What if I forget the password?",
        "answer": "It can't be recovered, by us or anyone else. Keep a copy of the unprotected original, or store the password somewhere safe."
      },
      {
        "question": "Can I remove the password later?",
        "answer": "Yes. Use Unlock PDF with the correct password."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "unlock-pdf": {
    "name": "Unlock PDF",
    "shortName": "Unlock PDF",
    "tagline": "Remove the password from a PDF you can open, so it no longer asks for it. Free, with no sign-up.",
    "intro": "Unlock PDF removes the password from a PDF when you know it, so the file opens without asking every time and can be edited, merged or signed with the other tools on this site. It also removes restrictions on printing and copying that some PDFs carry. You must enter the correct password: this tool does not guess or crack passwords. Unlocking runs with qpdf on our server; the file and the password are deleted right after.",
    "seoTitle": "Unlock PDF – Remove PDF Password, Free",
    "seoDescription": "Remove the password from a PDF you can open, online and free. The file and password are deleted right after. No sign-up.",
    "keywords": [
      "unlock pdf",
      "remove pdf password",
      "decrypt pdf",
      "pdf password remover",
      "unlock secured pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your PDF",
        "description": "Drop or choose the protected PDF."
      },
      {
        "title": "Enter the password",
        "description": "Type the password that opens the PDF."
      },
      {
        "title": "Unlock and download",
        "description": "Save a copy without the password."
      }
    ],
    "features": [
      {
        "title": "No more password prompts",
        "description": "The unlocked copy opens directly."
      },
      {
        "title": "Edit it here",
        "description": "Merge, sign or organize the unlocked PDF with the other tools."
      },
      {
        "title": "Restrictions removed",
        "description": "Printing and copying limits are lifted too."
      },
      {
        "title": "Password never stored",
        "description": "It is used once, then discarded with the file."
      }
    ],
    "faqs": [
      {
        "question": "Can it unlock a PDF if I don't know the password?",
        "answer": "No. You need the password that opens the file. This tool does not guess or crack passwords. If the PDF opens without a password and only blocks printing or copying, leave the password empty: those restrictions are removed."
      },
      {
        "question": "Why does it say the password is wrong?",
        "answer": "Check capital letters and spaces. Bank statements often use a combination such as part of your name and date of birth; the sender usually explains the format."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "ocr-pdf": {
    "name": "OCR PDF",
    "shortName": "OCR PDF",
    "tagline": "Make a scanned PDF searchable and selectable by recognizing its text. Free, with no sign-up.",
    "intro": "OCR PDF recognizes the text in a scanned PDF and adds it as an invisible layer, so you can search, select and copy the text while the pages look exactly the same. It is useful for scanned contracts, receipts, books and old documents. Choose the document's language for the best results; pages that already contain text are left as they are. Recognition uses Tesseract and OCRmyPDF on our server, and the file is deleted right after. Scanned pages that are tilted, such as a phone photo of a page, are turned straight first (up to 15°), which makes the text far more accurate; untick Straighten tilted pages to keep every page exactly as it was.",
    "seoTitle": "OCR PDF – Make Scanned PDFs Searchable, Free",
    "seoDescription": "Make scanned PDFs searchable and copyable with OCR, online and free. 19 languages; files are deleted right after.",
    "keywords": [
      "ocr pdf",
      "searchable pdf",
      "scanned pdf to text",
      "pdf ocr online",
      "make pdf searchable",
      "recognize text in pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your scanned PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Pick the language",
        "description": "Choose the language the document is written in, or two if it mixes them."
      },
      {
        "title": "Make it searchable",
        "description": "Download the PDF with selectable, searchable text."
      }
    ],
    "features": [
      {
        "title": "Looks the same",
        "description": "The text layer is invisible; the scan is unchanged."
      },
      {
        "title": "19 languages",
        "description": "English, German, Spanish, French, Portuguese, Italian, Dutch, Polish, Russian, Ukrainian, Japanese, Korean, Chinese (Simplified and Traditional), Thai, Hindi, Vietnamese, Indonesian and Turkish. Two at once for pages that mix them."
      },
      {
        "title": "Skips text pages",
        "description": "Pages that already have text are not processed again."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is kept after recognition."
      }
    ],
    "faqs": [
      {
        "question": "How accurate is it?",
        "answer": "Clean scans at 300 dpi give very good results, and pages tilted up to 15° are turned straight first. Handwriting, low-resolution photos and unusual fonts are recognized less reliably."
      },
      {
        "question": "Can I convert the result to Word?",
        "answer": "Yes. Once the PDF is searchable, PDF to Word can turn its text into an editable document."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "pdf-to-pdfa": {
    "name": "PDF to PDF/A",
    "shortName": "PDF → PDF/A",
    "tagline": "Convert a PDF to PDF/A for long-term archiving and official portals. Free, with no sign-up.",
    "intro": "PDF to PDF/A converts a PDF into PDF/A-2b, the archival version of PDF that embeds fonts and color information so the document looks the same in decades. Some courts, tax portals, universities and government sites only accept PDF/A uploads. The conversion uses OCRmyPDF and Ghostscript on our server, and the file is deleted right after. Links and most fillable form fields are kept; fields that can’t meet the standard, such as hidden ones or signatures, become fixed content on the page. You can choose PDF/A-1b or PDF/A-3b instead.",
    "seoTitle": "PDF to PDF/A Converter – PDF/A-2b, Free",
    "seoDescription": "Convert PDF to PDF/A-2b for archiving and official portals, online and free. Files are deleted right after. No sign-up.",
    "keywords": [
      "pdf to pdfa",
      "convert pdf to pdf/a",
      "pdf/a converter",
      "pdfa-2b",
      "archive pdf"
    ],
    "howToSteps": [
      {
        "title": "Choose your PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Click Convert to PDF/A."
      },
      {
        "title": "Download",
        "description": "Upload the PDF/A file wherever it is required."
      }
    ],
    "features": [
      {
        "title": "PDF/A-2b",
        "description": "The widely accepted archival standard."
      },
      {
        "title": "Fonts embedded",
        "description": "Text looks the same on any computer."
      },
      {
        "title": "Looks unchanged",
        "description": "Pages keep their content and layout."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is kept after conversion."
      }
    ],
    "faqs": [
      {
        "question": "Which PDF/A version do I get?",
        "answer": "PDF/A-2b by default, which most portals accept. If a portal or archive asks for PDF/A-1b or PDF/A-3b, choose that level before converting."
      },
      {
        "question": "Why is the PDF/A file bigger?",
        "answer": "PDF/A must embed every font and color profile so the document stays readable on its own, which adds size."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "repair-pdf": {
    "name": "Repair PDF",
    "shortName": "Repair PDF",
    "tagline": "Fix a damaged PDF that won't open or shows errors. Free, with no sign-up.",
    "intro": "Repair PDF rebuilds the internal structure of a damaged PDF, the kind that won't open, shows an error, or opens with missing pages after an interrupted download or a faulty export. It rewrites the file so PDF readers can read it again, and recovers what can be recovered. Heavily corrupted files can't always be saved. Repair runs on our server with qpdf, and with MuPDF for files qpdf can't read, and the file is deleted right after.",
    "seoTitle": "Repair PDF – Fix Damaged PDF Files, Free",
    "seoDescription": "Fix damaged or corrupted PDF files that won't open, online and free. Files are deleted right after. No sign-up.",
    "keywords": [
      "repair pdf",
      "fix corrupted pdf",
      "pdf repair online",
      "damaged pdf",
      "pdf won't open"
    ],
    "howToSteps": [
      {
        "title": "Choose the damaged PDF",
        "description": "Drop or choose the PDF that won't open properly."
      },
      {
        "title": "Repair",
        "description": "Click Repair PDF to rebuild its structure."
      },
      {
        "title": "Download",
        "description": "Open the repaired copy in your PDF reader."
      }
    ],
    "features": [
      {
        "title": "Rebuilds the structure",
        "description": "Fixes broken cross-reference tables and file structure."
      },
      {
        "title": "Keeps what it can",
        "description": "Readable pages and content are kept."
      },
      {
        "title": "Fast",
        "description": "Most files are repaired in seconds."
      },
      {
        "title": "Files deleted right away",
        "description": "Nothing is kept after repair."
      }
    ],
    "faqs": [
      {
        "question": "Can every PDF be repaired?",
        "answer": "No. If parts of the file are missing or overwritten, they can't be recovered. Try downloading or exporting the original again if you can."
      },
      {
        "question": "Why does it say the file isn't a PDF?",
        "answer": "The file doesn't start like a PDF at all, so it may be a different kind of file or damaged beyond repair."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      },
      {
        "question": "Is there a size limit?",
        "answer": "Files can be up to 30 MB. Very large or complex files can take up to a couple of minutes."
      }
    ]
  },
  "social-media-image-resizer": {
    "name": "Social Media Image Resizer",
    "shortName": "Social Resizer",
    "tagline": "Resize a picture for Instagram, YouTube, Facebook, LinkedIn, Pinterest, X and TikTok. Free, and it runs on your device.",
    "intro": "Social Media Image Resizer gives one picture the exact size each network asks for. Pick a size from the list, drag the picture until the right part is in frame, and download it. If a picture doesn't suit the shape, show all of it on a blurred copy of itself or a color you choose. Your picture stays on your device. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "Social Media Image Resizer – All Sizes, Free, No Upload",
    "seoDescription": "Resize images for Instagram, YouTube, Facebook, LinkedIn, Pinterest, X and TikTok. Drag to position, then download. Free, no sign-up, no upload.",
    "keywords": ["social media image resizer", "resize image for social media", "social media image sizes", "instagram facebook image size", "image resizer for social media"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a JPG, PNG, WebP, HEIC or TIFF." },
      { "title": "Pick a size and position it", "description": "Choose the network and format, then drag the picture or use the sliders." },
      { "title": "Download", "description": "Save it as JPG, PNG or WebP at exactly that size." }
    ],
    "features": [
      { "title": "16 ready-made sizes", "description": "Posts, stories, thumbnails, banners and covers for the major networks." },
      { "title": "Fill or show it all", "description": "Crop to fill the frame, or keep the whole picture on a blurred or colored background." },
      { "title": "Private", "description": "Everything happens in your browser. Your picture is never uploaded." }
    ],
    "faqs": [
      { "question": "Are these the current sizes?", "answer": "They are the sizes the networks publish, as far as we know. Networks change them from time to time, so if an upload looks wrong, check the network's help pages." },
      { "question": "Will my picture lose quality?", "answer": "Shrinking keeps it sharp. If your picture is smaller than the size you pick, it has to be enlarged and may look soft; the tool warns you when that happens." },
      { "question": "What does \"Show it all\" do?", "answer": "It fits the whole picture inside the frame and fills the space around it with a blurred copy of the picture or a color you choose, so nothing is cropped." },
      { "question": "Is my picture uploaded?", "answer": "No. It is processed on your device and stays there." }
    ]
  },
  "instagram-post-resizer": {
    "name": "Instagram Post Resizer",
    "shortName": "Instagram Post",
    "tagline": "Fit a picture to Instagram's square, portrait, tall or landscape post size. Free, and it runs on your device.",
    "intro": "Instagram Post Resizer makes a picture the right shape before you post it, so Instagram doesn't crop it for you. Choose square (1080 × 1080), portrait (1080 × 1350), tall (1080 × 1440) or landscape (1080 × 566), then drag the picture until the part you care about is in frame. To post a wide photo without cropping, show all of it on a blurred background. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "Instagram Post Resizer – Square, Portrait, 3:4, Free",
    "seoDescription": "Resize photos for Instagram posts: square 1080×1080, portrait 1080×1350, tall 3:4 or landscape. Drag to position, no surprises. Free, no upload.",
    "keywords": ["instagram post size", "resize image for instagram", "instagram photo resizer", "instagram 1080x1350", "instagram 3:4 size"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose the photo you want to post." },
      { "title": "Choose the shape", "description": "Pick square, portrait, tall or landscape, then drag the photo into place." },
      { "title": "Download and post", "description": "Save it and upload it to Instagram as usual." }
    ],
    "features": [
      { "title": "All the post shapes", "description": "Square, portrait 4:5, tall 3:4 and landscape, at 1080 pixels wide." },
      { "title": "No forced cropping", "description": "Show the whole photo on a blurred or colored background if you don't want to lose any of it." },
      { "title": "Private", "description": "Your photo is processed on your device and never uploaded." }
    ],
    "faqs": [
      { "question": "What size should an Instagram post be?", "answer": "1080 pixels wide. Instagram keeps photos uncropped between a wide 1.91:1 (1080 × 566) and a tall 3:4 (1080 × 1440). Square is 1080 × 1080, and 1080 × 1350 is a popular portrait size." },
      { "question": "How do I post a whole photo without cropping?", "answer": "Choose \"Show it all\". The whole photo sits inside the frame on a blurred copy of itself or a color you pick." },
      { "question": "Which format should I save as?", "answer": "JPG suits photos. PNG suits graphics with text, though the file is larger." }
    ]
  },
  "instagram-story-resizer": {
    "name": "Instagram Story Resizer",
    "shortName": "Instagram Story",
    "tagline": "Make a picture 1080 × 1920 for Stories, Reels and TikTok. Free, and it runs on your device.",
    "intro": "Instagram Story Resizer turns any picture into the tall 1080 × 1920 shape used by Stories, Reels and TikTok. A dashed guide shows where the app's own buttons and caption sit, so you can keep faces and text clear of them. Wide photos can sit whole on a blurred copy of themselves instead of being cropped. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "Instagram Story Size Resizer – 1080×1920, Free",
    "seoDescription": "Resize any picture to 1080×1920 for Instagram Stories, Reels and TikTok, with a safe-area guide. Free, no sign-up, your picture isn't uploaded.",
    "keywords": ["instagram story size", "resize image for instagram story", "1080x1920 image", "reels cover size", "tiktok image size"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a photo or graphic." },
      { "title": "Position it", "description": "Drag it into place, keeping anything important inside the dashed safe area." },
      { "title": "Download", "description": "Save it at 1080 × 1920, ready to add to your story." }
    ],
    "features": [
      { "title": "Safe-area guide", "description": "Shows what the app's buttons and caption cover. The guide isn't saved in the picture." },
      { "title": "Blurred background", "description": "A wide photo fits whole, with a blurred copy of itself filling the rest." },
      { "title": "Private", "description": "Your picture stays on your device." }
    ],
    "faqs": [
      { "question": "What size is an Instagram Story?", "answer": "1080 × 1920 pixels, a 9:16 shape. Reels and TikTok use the same shape." },
      { "question": "What is the safe area?", "answer": "The middle of the frame. About 250 pixels at the top and about 340 at the bottom can be covered by your profile name, buttons and caption, so avoid putting text there." },
      { "question": "Will the dashed box show in my picture?", "answer": "No. It only appears in the preview and is never saved." }
    ]
  },
  "youtube-thumbnail-maker": {
    "name": "YouTube Thumbnail Maker",
    "shortName": "YouTube Thumbnail",
    "tagline": "Turn a picture into a 16:9 YouTube thumbnail that stays within YouTube's upload limits. Free, and it runs on your device.",
    "intro": "YouTube Thumbnail Maker frames a picture in the 16:9 shape YouTube asks for. Choose 1280 × 720, which stays under the 2 MB limit for uploading from a phone, or 3840 × 2160, the large size YouTube recommends, for uploading from a computer. Drag the picture to frame it, zoom in on what matters, and download it. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "YouTube Thumbnail Maker – 16:9, Up to 4K, Free",
    "seoDescription": "Make a 16:9 YouTube thumbnail from any picture: 1280×720 under 2 MB for phones, or 4K. Drag to frame, zoom, download. Free, no sign-up, no upload.",
    "keywords": ["youtube thumbnail maker", "youtube thumbnail size", "1280x720 thumbnail", "resize image for youtube thumbnail", "youtube thumbnail 2mb"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a screenshot or photo." },
      { "title": "Choose a size and frame it", "description": "Pick 1280 × 720 or 4K, then drag and zoom until the subject fills the frame." },
      { "title": "Download", "description": "Save the file and upload it in YouTube Studio." }
    ],
    "features": [
      { "title": "Two sizes", "description": "1280 × 720 for a small file, or 3840 × 2160, the size YouTube recommends." },
      { "title": "Within the upload limits", "description": "JPG and WebP files stay under 2 MB at 1280 × 720 and under 50 MB at 4K." },
      { "title": "Private", "description": "Your picture is processed on your device and never uploaded." }
    ],
    "faqs": [
      { "question": "What size is a YouTube thumbnail?", "answer": "YouTube asks for a 16:9 picture as large as possible: it recommends 3840 × 2160 pixels, with a minimum width of 640 pixels." },
      { "question": "What is the file size limit?", "answer": "2 MB when you upload from a phone and 50 MB from a computer." },
      { "question": "Which size should I choose?", "answer": "1280 × 720 works everywhere and is plenty for most pictures. Choose 4K if your picture is at least that large; enlarging a smaller picture adds no detail." },
      { "question": "Can I add text to the thumbnail?", "answer": "Yes. Turn on “Put text on the picture” to write a title: choose the font, size, colour, an outline or a box behind it, and drag it into place. You can add several texts. The shaded corner shows where YouTube puts the video length." }
    ]
  },
  "youtube-banner-maker": {
    "name": "YouTube Banner Maker",
    "shortName": "YouTube Banner",
    "tagline": "Make a 2560 × 1440 YouTube channel banner, with a guide for what every device shows. Free, and it runs on your device.",
    "intro": "YouTube Banner Maker sizes a picture to the 2560 × 1440 YouTube recommends for channel art. Phones and computers only show a strip through the middle, while TVs show all of it, so a dashed guide marks the strip that's always visible. Keep your name and logo inside it. The file is kept under YouTube's 6 MB limit. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "YouTube Banner Maker – 2560×1440 with Safe Area, Free",
    "seoDescription": "Make a 2560×1440 YouTube channel banner with a safe-area guide showing what phones and computers display. Free, no sign-up, no upload.",
    "keywords": ["youtube banner maker", "youtube banner size", "youtube channel art size", "2560x1440 banner", "youtube banner safe area"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Choose a wide, high-resolution picture." },
      { "title": "Position it", "description": "Drag it so the important part sits inside the dashed strip." },
      { "title": "Download", "description": "Save it and upload it under Customization in YouTube Studio." }
    ],
    "features": [
      { "title": "Safe-area guide", "description": "Marks the 1546 × 423 strip every device shows. It isn't saved in the picture." },
      { "title": "Under the upload limit", "description": "JPG and WebP files are kept under 6 MB automatically." },
      { "title": "Private", "description": "Your picture stays on your device." }
    ],
    "faqs": [
      { "question": "What size is a YouTube banner?", "answer": "YouTube recommends 2560 × 1440 pixels. The area safe on all devices is the middle 1546 × 423 pixels." },
      { "question": "Why is my banner cropped on my phone?", "answer": "Each device shows a different part of it. Phones and computers show only the middle strip, so keep text and logos there." },
      { "question": "My picture looks soft. Why?", "answer": "2560 pixels wide is large, and smaller pictures have to be enlarged. Start from the highest-resolution picture you have." }
    ]
  },
  "facebook-cover-maker": {
    "name": "Facebook Cover Maker",
    "shortName": "Facebook Cover",
    "tagline": "Make a picture the right size for a Facebook cover or post. Free, and it runs on your device.",
    "intro": "Facebook Cover Maker fits a picture to the 851 × 315 size Facebook recommends for covers. Facebook shows covers in different shapes on computers and phones, so keep faces and text near the middle. It also has the common 1200 × 630 size for link and image posts. Drag the picture until it sits right, then download it. You can also add text, such as a title or a name, with your choice of font, colour and outline. Show the safe area marks roughly the part that phones show.",
    "seoTitle": "Facebook Cover Maker – 851×315 Photo Size, Free",
    "seoDescription": "Resize a picture for a Facebook cover (851×315) or post (1200×630). Drag to position, then download. Free, no sign-up, no upload.",
    "keywords": ["facebook cover photo size", "facebook cover maker", "resize image for facebook cover", "851x315", "facebook post image size"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a wide picture." },
      { "title": "Choose and position", "description": "Pick cover or post, then drag the picture into place." },
      { "title": "Download", "description": "Save it and upload it to your profile or page." }
    ],
    "features": [
      { "title": "Facebook's recommended size", "description": "851 × 315 pixels for covers." },
      { "title": "Cover and post sizes", "description": "851 × 315 for covers and 1200 × 630 for posts." },
      { "title": "Private", "description": "Your picture is never uploaded." }
    ],
    "faqs": [
      { "question": "What size is a Facebook cover photo?", "answer": "Facebook says 851 × 315 pixels loads fastest, as an sRGB JPG under 100 KB. The minimum is 400 × 150 pixels." },
      { "question": "Why does my cover look different on my phone?", "answer": "Facebook shows covers in a different shape on phones (2.4:1), and your profile picture overlaps the cover slightly. Keep faces and text near the middle, and check it on both after uploading." },
      { "question": "How do I get under 100 KB?", "answer": "Save as JPG and lower the quality until the size shown is under 100 KB. Under 100 KB is Facebook's advice for quick loading, not a limit." }
    ]
  },
  "linkedin-banner-maker": {
    "name": "LinkedIn Banner Maker",
    "shortName": "LinkedIn Banner",
    "tagline": "Make a 1584 × 396 LinkedIn profile banner from any picture. Free, and it runs on your device.",
    "intro": "LinkedIn Banner Maker cuts a picture to the very wide 1584 × 396 shape of a LinkedIn profile banner. Drag the picture up and down to choose the strip you want, and zoom in if needed. It also has the 1200 × 627 size for link and image posts. Your profile photo covers part of the lower left of the banner, so keep important details away from there. You can also add text, such as a title or a name, with your choice of font, colour and outline. Turn on Show the safe area to see roughly where the photo sits.",
    "seoTitle": "LinkedIn Banner Maker – 1584×396 Background, Free",
    "seoDescription": "Make a 1584×396 LinkedIn profile banner or a 1200×627 post image from any picture. Drag to position. Free, no sign-up, no upload.",
    "keywords": ["linkedin banner size", "linkedin background photo size", "linkedin banner maker", "1584x396", "linkedin cover image"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a picture." },
      { "title": "Choose the strip", "description": "Drag up and down until the part you want is in frame." },
      { "title": "Download", "description": "Save it and add it to your LinkedIn profile." }
    ],
    "features": [
      { "title": "Banner and post sizes", "description": "1584 × 396 for profile banners and 1200 × 627 for posts." },
      { "title": "Drag or use sliders", "description": "Position the picture by pointer, touch or keyboard." },
      { "title": "Private", "description": "Your picture stays on your device." }
    ],
    "faqs": [
      { "question": "What size is a LinkedIn banner?", "answer": "1584 × 396 pixels for a personal profile, a 4:1 shape." },
      { "question": "What does my profile photo cover?", "answer": "It overlaps the lower left of the banner, so avoid placing text or faces there." },
      { "question": "Does this work for company pages?", "answer": "Company pages use a different shape, so this banner would be cropped there." }
    ]
  },
  "pinterest-pin-resizer": {
    "name": "Pinterest Pin Resizer",
    "shortName": "Pinterest Pin",
    "tagline": "Resize a picture to Pinterest's tall 1000 × 1500 pin shape. Free, and it runs on your device.",
    "intro": "Pinterest Pin Resizer makes a picture 1000 × 1500, the tall 2:3 shape Pinterest recommends for pins. Crop to fill the frame and drag to choose what shows, or keep a wide photo whole on a blurred or colored background. You can also add text, such as a title or a name, with your choice of font, colour and outline.",
    "seoTitle": "Pinterest Pin Size Resizer – 1000×1500, Free",
    "seoDescription": "Resize images to 1000×1500 for Pinterest pins. Crop to fill or keep the whole picture on a background. Free, no sign-up, no upload.",
    "keywords": ["pinterest pin size", "pinterest image size", "resize image for pinterest", "1000x1500", "pinterest pin maker"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a photo or graphic." },
      { "title": "Fit it", "description": "Fill the frame and drag, or show the whole picture on a background." },
      { "title": "Download", "description": "Save the 1000 × 1500 file and pin it." }
    ],
    "features": [
      { "title": "The recommended shape", "description": "1000 × 1500 pixels, a 2:3 shape." },
      { "title": "Keep wide photos whole", "description": "Show all of it on a blurred copy of itself or a color." },
      { "title": "Private", "description": "Your picture is processed on your device." }
    ],
    "faqs": [
      { "question": "What size should a Pinterest pin be?", "answer": "Pinterest recommends a 2:3 shape, such as 1000 × 1500 pixels." },
      { "question": "Can I use a landscape photo?", "answer": "Yes. Choose \"Show it all\" to keep the whole photo, or fill the frame and pick the part to keep." },
      { "question": "Is my picture uploaded?", "answer": "No. It stays on your device." }
    ]
  },
  "open-graph-image-maker": {
    "name": "Open Graph Image Maker",
    "shortName": "Open Graph Image",
    "tagline": "Make the 1200 × 630 picture shown when a link is shared. Free, and it runs on your device.",
    "intro": "Open Graph Image Maker prepares the picture that appears when someone shares your page on social media or in a chat app. It sizes any picture to the widely used 1200 × 630. Once it's on your site, point your page's og:image tag at it. You can also add text, such as a title or a name, with your choice of font, colour and outline. Show the safe area marks the middle square that some chat apps show.",
    "seoTitle": "Open Graph Image Maker – 1200×630 og:image, Free",
    "seoDescription": "Make a 1200×630 Open Graph image for link previews on social media and chat apps. Drag to position, download. Free, no sign-up, no upload.",
    "keywords": ["open graph image size", "og image generator", "og:image size", "1200x630", "link preview image"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a picture or graphic." },
      { "title": "Position it", "description": "Drag and zoom until it looks right." },
      { "title": "Download and link it", "description": "Upload the file to your site and set it as your page's og:image." }
    ],
    "features": [
      { "title": "The usual preview size", "description": "1200 × 630 pixels, used by the major networks and chat apps." },
      { "title": "Small files", "description": "Saved with efficient encoders, so previews load quickly." },
      { "title": "Private", "description": "Your picture is never uploaded." }
    ],
    "faqs": [
      { "question": "What is an Open Graph image?", "answer": "The picture shown in the preview card when a link to your page is shared. You set it with an og:image tag in the page's HTML." },
      { "question": "What size should it be?", "answer": "1200 × 630 pixels is the common choice, a shape of about 1.91:1." },
      { "question": "How do I use the file?", "answer": "Upload it to your website and add <meta property=\"og:image\" content=\"the full URL of the image\"> to your page." }
    ]
  },
  "pixels-to-inches": {
    "name": "Pixels to Inches",
    "shortName": "Pixels → Inches",
    "tagline": "Convert pixels to inches at any DPI. Free, and nothing to install.",
    "intro": "Pixels to Inches tells you how large a number of pixels comes out in inches. A pixel has no fixed size, so the answer depends on DPI, the number of pixels per inch: divide the pixels by the DPI. Type a value in any box and the others follow, including centimeters and millimeters.",
    "seoTitle": "Pixels to Inches Converter – Any DPI, Free",
    "seoDescription": "Convert pixels to inches at 72, 96, 150, 300 or any DPI, with centimeters and millimeters too. Free, instant, no sign-up.",
    "keywords": ["pixels to inches", "px to inches", "convert pixels to inches", "how many inches is 1000 pixels", "pixels to inches 300 dpi"],
    "howToSteps": [
      { "title": "Enter the pixels", "description": "Type the number of pixels." },
      { "title": "Choose a DPI", "description": "Pick a common value or type your own." },
      { "title": "Read the result", "description": "See inches, centimeters and millimeters straight away." }
    ],
    "features": [
      { "title": "Works in every direction", "description": "Type in any box and the others update." },
      { "title": "Any DPI", "description": "Common values one tap away, or type your own." },
      { "title": "Handy table", "description": "Common values at your chosen DPI." }
    ],
    "faqs": [
      { "question": "How do I convert pixels to inches?", "answer": "Divide the pixels by the DPI. For example, 3000 pixels at 300 DPI is 3000 ÷ 300 = 10 inches." },
      { "question": "How many pixels are in an inch?", "answer": "As many as the DPI: 96 at 96 DPI, 300 at 300 DPI. A pixel has no fixed physical size." },
      { "question": "Which DPI should I use?", "answer": "Use 300 for quality prints and 150 for everyday prints. For screens, 96 is the usual web assumption, and 72 is an older convention." }
    ]
  },
  "inches-to-pixels": {
    "name": "Inches to Pixels",
    "shortName": "Inches → Pixels",
    "tagline": "Find how many pixels a printed size needs at any DPI. Free, and nothing to install.",
    "intro": "Inches to Pixels tells you how many pixels you need to fill a size in inches. Multiply the inches by the DPI: a 6-inch print at 300 DPI needs 1800 pixels. It's handy for checking whether a photo is big enough to print, and for setting up a document at the right size.",
    "seoTitle": "Inches to Pixels Converter – Any DPI, Free",
    "seoDescription": "Convert inches to pixels at 72, 96, 150, 300 or any DPI and see how many pixels a print needs. Free, instant, no sign-up.",
    "keywords": ["inches to pixels", "inch to px", "convert inches to pixels", "how many pixels is 8 inches", "inches to pixels 300 dpi"],
    "howToSteps": [
      { "title": "Enter the inches", "description": "Type the size in inches." },
      { "title": "Choose a DPI", "description": "300 for quality prints; or type your own." },
      { "title": "Read the pixels", "description": "See the pixels needed, plus centimeters and millimeters." }
    ],
    "features": [
      { "title": "Print planning", "description": "See at once how many pixels a print needs." },
      { "title": "Works in every direction", "description": "Type in any box and the others update." },
      { "title": "Handy table", "description": "Common sizes at your chosen DPI." }
    ],
    "faqs": [
      { "question": "How do I convert inches to pixels?", "answer": "Multiply the inches by the DPI. For example, 8 inches at 300 DPI is 8 × 300 = 2400 pixels." },
      { "question": "How many pixels do I need for a 4 × 6 photo?", "answer": "At 300 DPI, 1200 × 1800 pixels." },
      { "question": "What if my photo has fewer pixels?", "answer": "It can still print, but at a lower DPI, so it may look less sharp. Below about 150 DPI, softness is usually visible up close." }
    ]
  },
  "pixels-to-cm": {
    "name": "Pixels to CM",
    "shortName": "Pixels → CM",
    "tagline": "Convert pixels to centimeters at any DPI. Free, and nothing to install.",
    "intro": "Pixels to CM tells you how long a number of pixels comes out in centimeters. Divide the pixels by the DPI, then multiply by 2.54, since an inch is 2.54 cm. Type a value in any box and inches and millimeters update too.",
    "seoTitle": "Pixels to CM Converter – Any DPI, Free",
    "seoDescription": "Convert pixels to centimeters at 72, 96, 150, 300 or any DPI, with inches and millimeters too. Free, instant, no sign-up.",
    "keywords": ["pixels to cm", "px to cm", "convert pixels to centimeters", "pixels to cm 300 dpi", "how many cm is 1000 pixels"],
    "howToSteps": [
      { "title": "Enter the pixels", "description": "Type the number of pixels." },
      { "title": "Choose a DPI", "description": "Pick a common value or type your own." },
      { "title": "Read the result", "description": "See centimeters, inches and millimeters straight away." }
    ],
    "features": [
      { "title": "Works in every direction", "description": "Type in any box and the others update." },
      { "title": "Any DPI", "description": "Common values one tap away, or type your own." },
      { "title": "Handy table", "description": "Common values at your chosen DPI." }
    ],
    "faqs": [
      { "question": "How do I convert pixels to centimeters?", "answer": "Centimeters = pixels ÷ DPI × 2.54. For example, 1000 pixels at 300 DPI is about 8.47 cm." },
      { "question": "How many pixels are in a centimeter?", "answer": "DPI ÷ 2.54. That is about 118 pixels per cm at 300 DPI, and about 38 at 96 DPI." },
      { "question": "Why do I need a DPI?", "answer": "A pixel has no fixed size. DPI says how many are packed into each inch when printed or displayed." }
    ]
  },
  "cm-to-pixels": {
    "name": "CM to Pixels",
    "shortName": "CM → Pixels",
    "tagline": "Find how many pixels a size in centimeters needs at any DPI. Free, and nothing to install.",
    "intro": "CM to Pixels tells you how many pixels fill a size in centimeters. Divide by 2.54 to get inches, then multiply by the DPI: 10 cm at 300 DPI is about 1181 pixels. It's useful when a form or print shop gives sizes in centimeters.",
    "seoTitle": "CM to Pixels Converter – Any DPI, Free",
    "seoDescription": "Convert centimeters to pixels at 72, 96, 150, 300 or any DPI and see how many pixels a print needs. Free, instant, no sign-up.",
    "keywords": ["cm to pixels", "cm to px", "convert centimeters to pixels", "cm to pixels 300 dpi", "how many pixels is 10 cm"],
    "howToSteps": [
      { "title": "Enter the centimeters", "description": "Type the size in centimeters." },
      { "title": "Choose a DPI", "description": "300 for quality prints; or type your own." },
      { "title": "Read the pixels", "description": "See the pixels needed, plus inches and millimeters." }
    ],
    "features": [
      { "title": "Print planning", "description": "See at once how many pixels a size needs." },
      { "title": "Works in every direction", "description": "Type in any box and the others update." },
      { "title": "Handy table", "description": "Common sizes at your chosen DPI, including A4 widths." }
    ],
    "faqs": [
      { "question": "How do I convert centimeters to pixels?", "answer": "Pixels = cm ÷ 2.54 × DPI. For example, 21 cm at 300 DPI is about 2480 pixels." },
      { "question": "How many pixels is A4 at 300 DPI?", "answer": "A4 is 21 × 29.7 cm, which is about 2480 × 3508 pixels at 300 DPI." },
      { "question": "What about a form that asks for 3.5 × 4.5 cm?", "answer": "At 300 DPI that is about 413 × 531 pixels. Passport Photo Maker can create it for you." }
    ]
  },
  "resolution-calculator": {
    "name": "Resolution Calculator",
    "shortName": "Resolution",
    "tagline": "See how large a picture prints at each DPI, plus its megapixels and aspect ratio. Free, and nothing to install.",
    "intro": "Resolution Calculator answers the question \"how big can I print this?\". Enter a picture's width and height in pixels to see its print size at each common DPI, along with its megapixels and aspect ratio. As a rough guide, 300 DPI looks sharp in your hand, while large posters seen from afar can use less.",
    "seoTitle": "Image Resolution Calculator – Print Size, DPI, Free",
    "seoDescription": "Enter an image's pixel size to see its print size at each DPI, its megapixels and aspect ratio. Free, instant, no sign-up.",
    "keywords": ["image resolution calculator", "print size calculator", "dpi calculator", "how big can i print", "megapixel to print size"],
    "howToSteps": [
      { "title": "Enter the pixel size", "description": "Type the picture's width and height in pixels." },
      { "title": "Choose a DPI", "description": "Pick the print quality you're aiming for." },
      { "title": "Read the results", "description": "See the print size in inches and centimeters, megapixels and aspect ratio." }
    ],
    "features": [
      { "title": "Print size at every DPI", "description": "A table from 72 to 600 DPI, in inches and centimeters." },
      { "title": "Megapixels and shape", "description": "See the megapixel count and the aspect ratio, such as 4:3 or 16:9." },
      { "title": "Nothing to upload", "description": "It only needs the numbers." }
    ],
    "faqs": [
      { "question": "How big can I print a 12-megapixel photo?", "answer": "A 4000 × 3000 photo prints at about 13.3 × 10 inches (34 × 25 cm) at 300 DPI." },
      { "question": "What DPI do I need for printing?", "answer": "300 DPI is the usual aim for photos seen up close. 150 DPI is fine for many everyday prints, and large posters seen from a distance can go lower." },
      { "question": "Where do I find my picture's pixel size?", "answer": "In your computer's file properties, or use Image Analyzer on this site." }
    ]
  },
  "color-blindness-simulator": {
    "name": "Color Blindness Simulator",
    "shortName": "Color Blindness",
    "tagline": "See how a picture, chart or design looks with each type of color blindness. Free, and it runs on your device.",
    "intro": "Color Blindness Simulator shows how a picture may look to people with color vision deficiency, which affects roughly 1 in 12 men and 1 in 200 women. Use it to check that charts, maps, buttons and designs still make sense when red and green, or blue and yellow, are hard to tell apart. It covers seven types, based on a published scientific model.",
    "seoTitle": "Color Blindness Simulator – Test Images, Free",
    "seoDescription": "See how an image looks with deuteranopia, protanopia, tritanopia and other color blindness types. Free, no sign-up, your image isn't uploaded.",
    "keywords": ["color blindness simulator", "colorblind test image", "deuteranopia simulator", "protanopia simulator", "check design for color blindness"],
    "howToSteps": [
      { "title": "Add your picture", "description": "Drop or choose a chart, screenshot, design or photo." },
      { "title": "Choose a type", "description": "Switch between the types, and back to the original to compare." },
      { "title": "Download if you like", "description": "Save the simulated picture as a PNG to share with your team." }
    ],
    "features": [
      { "title": "Seven types", "description": "Red, green and blue weakness and absence, plus no color at all." },
      { "title": "Based on research", "description": "Uses the model of Machado, Oliveira and Fernandes (2009)." },
      { "title": "Private", "description": "Your picture is processed on your device and never uploaded." }
    ],
    "faqs": [
      { "question": "Which type is most common?", "answer": "Deuteranomaly, a reduced sensitivity to green, is by far the most common." },
      { "question": "Is this exactly what a color-blind person sees?", "answer": "It's a close estimate. Color vision varies from person to person, and severity differs, so treat it as a guide and test with real users when it matters." },
      { "question": "Is this a test for color blindness?", "answer": "No. It shows how pictures may appear; it can't diagnose anything. An eye care professional can test your color vision." },
      { "question": "How do I make my design work for everyone?", "answer": "Don't rely on color alone. Add labels, patterns or icons, and choose colors that differ in lightness as well as hue." }
    ]
  },
  "morse-code-translator": {
    "name": "Morse Code Translator",
    "shortName": "Morse Code",
    "tagline": "Translate text to Morse code and Morse back to text, hear it, and save it as audio or an image. Free, on your device.",
    "intro": "Morse Code Translator turns text into International Morse code and Morse back into text as you type. Play it as sound at the speed and pitch you choose, then download it as a WAV audio file or as a picture of the dots and dashes for a card, poster or puzzle. It uses the international standard (ITU) for letters, digits and punctuation.",
    "seoTitle": "Morse Code Translator – Text to Morse, Audio, Image",
    "seoDescription": "Translate text to Morse code and back, play it as sound, and download WAV audio or a PNG image. Free, no sign-up, works in your browser.",
    "keywords": [
      "morse code translator",
      "text to morse code",
      "morse code to text",
      "morse code audio",
      "morse code generator"
    ],
    "howToSteps": [
      {
        "title": "Type or paste",
        "description": "Type text in the top box, or paste Morse code in either box; the other one updates."
      },
      {
        "title": "Listen",
        "description": "Press Play sound, and set the speed and tone to your liking."
      },
      {
        "title": "Download",
        "description": "Save the Morse as a WAV audio file or as a PNG picture of the dots and dashes."
      }
    ],
    "features": [
      {
        "title": "Both directions",
        "description": "Text to Morse and Morse to text, updated as you type."
      },
      {
        "title": "International standard",
        "description": "Letters, digits and punctuation as defined by the ITU."
      },
      {
        "title": "Sound and picture",
        "description": "Play it, download a WAV file, or save a PNG of the code."
      }
    ],
    "faqs": [
      {
        "question": "How do I write Morse code here?",
        "answer": "Use dots (.) and dashes (-). Put a space between letters and a slash (/) between words, for example ... --- ... for SOS."
      },
      {
        "question": "What speed should I use?",
        "answer": "About 5 to 10 words per minute suits beginners; experienced operators often send 20 or more. The speed follows the international PARIS standard."
      },
      {
        "question": "Which characters does Morse have?",
        "answer": "Letters A to Z, digits 0 to 9 and common punctuation. Accented letters are written without the accent, and characters Morse has no code for are listed and left out."
      },
      {
        "question": "Is my text uploaded?",
        "answer": "No. Translation, sound and downloads all happen on your device."
      }
    ]
  },
  "hide-text-in-image": {
    "name": "Hide Text in Image",
    "shortName": "Hide Text",
    "tagline": "Hide a secret message inside a picture, with an optional password, and read it back later. Free, on your device.",
    "intro": "Hide Text in Image writes a message into the pixels of a picture (steganography). The picture looks the same, because each color value changes by 1 at most, but the message can be read back here with the same tool. Add a password to encrypt it with AES-256. The result is a PNG, because only a lossless file keeps the message: a JPG copy, a resize, or a chat app that recompresses pictures wipes it out.",
    "seoTitle": "Hide Text in Image – Steganography Online, Free",
    "seoDescription": "Hide a secret message in a picture and read it back, with optional password encryption. Free, no sign-up, your image isn't uploaded.",
    "keywords": [
      "hide text in image",
      "steganography online",
      "hide message in picture",
      "image steganography tool",
      "decode hidden message in image"
    ],
    "howToSteps": [
      {
        "title": "Add a picture",
        "description": "Choose Hide a message, then drop or choose a photo."
      },
      {
        "title": "Write the message",
        "description": "Type your message and, if you like, a password."
      },
      {
        "title": "Download and share the PNG",
        "description": "Send the PNG as a file. To read it, open it here and choose Read a message."
      }
    ],
    "features": [
      {
        "title": "Looks the same",
        "description": "Each color value changes by 1 at most, which the eye can't see."
      },
      {
        "title": "Optional password",
        "description": "AES-256 encryption; without the password the message can't be read."
      },
      {
        "title": "Checked before download",
        "description": "The saved PNG is read back to make sure the message survived."
      }
    ],
    "faqs": [
      {
        "question": "Why did my message disappear?",
        "answer": "The picture was changed after saving: converted to JPG, resized, or recompressed by a chat or social app. Share the PNG as a file, or in a zip, so it arrives unchanged."
      },
      {
        "question": "How long can the message be?",
        "answer": "About 3 bytes per 8 pixels: a 12-megapixel photo holds several megabytes, far more than any text. The tool shows how much space is left."
      },
      {
        "question": "Is it secure?",
        "answer": "With a password, the message is encrypted with AES-256, so only someone with the password can read it. Without one, anyone using a steganography tool like this could find it. Hiding a message is not the same as strong secrecy, so use a password for anything private."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. Hiding, encryption and reading all happen on your device."
      }
    ]
  },
  "halftone-dither-effect": {
    "name": "Halftone and Dither Effect",
    "shortName": "Halftone & Dither",
    "tagline": "Turn a photo into newspaper-style halftone dots or a retro dithered picture. Free, and it runs on your device.",
    "intro": "Halftone and Dither Effect gives a photo the look of print or early computers. Halftone redraws it as dots that grow with the darkness, in black or in the four printing inks (CMYK) at their classic screen angles. Dither reduces it to a few colors and spreads the tones with Floyd–Steinberg, Atkinson or an ordered Bayer pattern, with palettes from black and white to Game Boy green. Adjust the detail, brightness and contrast, then download a full-size PNG.",
    "seoTitle": "Halftone and Dither Effect – Photo to Dots, Free",
    "seoDescription": "Turn a photo into halftone dots or a dithered picture: Floyd–Steinberg, Atkinson, Bayer, Game Boy and CGA palettes. Free, no upload.",
    "keywords": [
      "halftone effect",
      "dither image",
      "photo to halftone",
      "floyd steinberg dithering online",
      "game boy filter"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "Drop or choose a JPG, PNG, WebP, HEIC or TIFF."
      },
      {
        "title": "Choose the look",
        "description": "Pick Halftone dots or Dither, then the colors, detail and contrast."
      },
      {
        "title": "Download",
        "description": "Save the full-size result as a PNG."
      }
    ],
    "features": [
      {
        "title": "Real print screens",
        "description": "CMYK dots at the 15°, 75°, 0° and 45° angles presses use."
      },
      {
        "title": "Classic dithering",
        "description": "Floyd–Steinberg, Atkinson and ordered Bayer, with retro palettes."
      },
      {
        "title": "Full resolution",
        "description": "The preview is quick; the download is made at full size."
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between halftone and dither?",
        "answer": "Halftone prints tones as dots of different sizes on a regular grid, like a newspaper. Dither uses pixels of a few fixed colors and spreads them so the eye mixes them into in-between tones."
      },
      {
        "question": "Which dithering method should I choose?",
        "answer": "Floyd–Steinberg gives the smoothest tones. Atkinson, used on early Macs, has crisper highlights and shadows. Ordered (Bayer) makes a regular crosshatch pattern."
      },
      {
        "question": "Why does the result look different when zoomed out?",
        "answer": "Dots and dither patterns blend together at a distance; that's how they show tones. Fewer dots across, or a larger pixel size, keep the pattern visible."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. The effect is made on your device."
      }
    ]
  },
  "contact-sheet-maker": {
    "name": "Contact Sheet Maker",
    "shortName": "Contact Sheet",
    "tagline": "Lay out many photos as labelled thumbnails on printable pages, as a PDF or images. Free, and it runs on your device.",
    "intro": "Contact Sheet Maker puts a set of photos on one page, or as many as needed, as thumbnails with their file names, like a photographer's proof sheet. Use it to review a shoot, pick favorites with a client, catalog products or print an overview. Choose A4 or Letter, portrait or landscape, and how many photos per row; pages are made at 300 DPI for printing. Download a multi-page PDF, or PNG or JPG images.",
    "seoTitle": "Contact Sheet Maker – Make a Photo Contact Sheet, Free",
    "seoDescription": "Make a contact sheet of many photos with file names, on A4 or Letter pages at 300 DPI, as a PDF or images. Free, no sign-up, no upload.",
    "keywords": [
      "contact sheet maker",
      "photo contact sheet",
      "thumbnail sheet",
      "print photos as thumbnails",
      "proof sheet",
      "what is a contact sheet",
      "how to make a contact sheet",
      "contact sheet template"
    ],
    "howToSteps": [
      {
        "title": "Add your photos",
        "description": "Drop or choose as many photos as you like, and drag them into order."
      },
      {
        "title": "Set up the page",
        "description": "Choose the paper, orientation, photos per row, file names and an optional title."
      },
      {
        "title": "Download",
        "description": "Save a PDF with all pages, or PNG or JPG images of each page."
      }
    ],
    "features": [
      {
        "title": "Printable",
        "description": "A4 or Letter pages at 300 DPI, with margins for any printer."
      },
      {
        "title": "Labelled",
        "description": "File names under each photo, page numbers and an optional title."
      },
      {
        "title": "Uncropped",
        "description": "Each photo is shown whole, fitted into its frame."
      }
    ],
    "faqs": [
      {
        "question": "What is a contact sheet?",
        "answer": "A page of small prints of every photo from a shoot or a roll of film, so you can compare them side by side and pick the best. Film photographers made them by laying the negatives directly on photo paper, which is where the name comes from. Today a contact sheet is usually a printed page or a PDF of thumbnails, often with each file name underneath."
      },
      {
        "question": "How do I make a contact sheet without Photoshop or Lightroom?",
        "answer": "Add your photos here, choose the paper and how many photos per row, and download the PDF. No software or account is needed. If you do use Adobe apps, Photoshop makes them with File › Automate › Contact Sheet II, Lightroom Classic in the Print module, and Bridge in its Output workspace."
      },
      {
        "question": "Can I use it as a contact sheet template?",
        "answer": "Yes. Instead of filling in a template by hand, you set the paper size, orientation, photos per row, file names and title, and the tool lays out the photos for you. Add more photos and pages are added automatically."
      },
      {
        "question": "How many photos can I add?",
        "answer": "As many as your device can open; pages are added as needed. Very large sets of big photos take longer and use more memory."
      },
      {
        "question": "Are the photos cropped?",
        "answer": "No. Each photo is fitted inside its frame, so portrait and landscape photos are both shown whole."
      },
      {
        "question": "What resolution are the pages?",
        "answer": "300 DPI, the usual quality for printing. A4 is 2480 × 3508 pixels."
      },
      {
        "question": "Are my photos uploaded?",
        "answer": "No. The sheet is made on your device."
      }
    ]
  },
  "booklet-maker": {
    "name": "Booklet Maker",
    "shortName": "Booklet",
    "tagline": "Rearrange a PDF into booklet order so you can print it double-sided, fold it and staple it. Free, on your device.",
    "intro": "Booklet Maker puts the pages of a PDF in the order needed for a folded booklet (saddle stitch). Two pages go on each side of a sheet, so when you print double-sided, fold the stack in half and staple along the fold, the pages read in order. Blank pages are added at the end when the page count isn’t a multiple of 4. Choose A4, Letter, A3 or Tabloid paper, or keep the pages at full size, and right-hand binding for Japanese or Arabic. Pages stay as sharp vector content.",
    "seoTitle": "Booklet Maker – Print a PDF as a Booklet, Free",
    "seoDescription": "Turn a PDF into a printable booklet: pages arranged for double-sided printing, folding and stapling. A4, Letter, A3. Free, no upload.",
    "keywords": [
      "booklet maker",
      "pdf to booklet",
      "print pdf as booklet",
      "booklet printing",
      "saddle stitch imposition"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF you want to make into a booklet."
      },
      {
        "title": "Choose the paper",
        "description": "Pick the paper you’ll print on and the binding side, and check the sheets in the preview."
      },
      {
        "title": "Print and fold",
        "description": "Download the PDF, print it double-sided, flipping on the short edge, then fold and staple."
      }
    ],
    "features": [
      {
        "title": "Correct page order",
        "description": "Pages are arranged so the folded booklet reads 1, 2, 3… with blanks added at the end."
      },
      {
        "title": "Sharp pages",
        "description": "Pages are placed as vector content, so text isn’t turned into pictures."
      },
      {
        "title": "Left or right binding",
        "description": "Right-hand binding for languages read right to left."
      }
    ],
    "faqs": [
      {
        "question": "How do I print the booklet?",
        "answer": "Print the downloaded PDF double-sided with “Flip on short edge”, at actual size. Keep the sheets in order, fold the stack in half and staple along the fold."
      },
      {
        "question": "Why were blank pages added?",
        "answer": "Each sheet holds 4 pages (2 on each side), so the page count is rounded up to a multiple of 4. The blanks go at the end."
      },
      {
        "question": "Will my pages be smaller?",
        "answer": "On the same paper size, yes: two pages share one side, so A4 pages print at A5 size. Choose “Keep page size” or larger paper such as A3 to keep them at full size."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The booklet is made on your device."
      }
    ]
  },
  "n-up-pdf": {
    "name": "N-up PDF",
    "shortName": "N-up PDF",
    "tagline": "Put 2, 4, 6, 8, 9 or 16 PDF pages on each sheet to save paper or make handouts. Free, and it runs on your device.",
    "intro": "N-up PDF places several pages of a PDF on each sheet, as large as they fit: 2 slides side by side, 4 pages in a grid, up to 16 per sheet. Use it to print lecture slides as handouts, proof a document on fewer sheets or save paper. The sheet turns to suit the pages, the order can run across or down, and you can add space and thin borders between pages. Pages stay as sharp vector content.",
    "seoTitle": "N-up PDF – Multiple Pages per Sheet, Free Online",
    "seoDescription": "Print several PDF pages on one sheet: 2, 4, 6, 8, 9 or 16 per page, on A4, Letter or A3. Free, no sign-up, your file isn’t uploaded.",
    "keywords": [
      "n-up pdf",
      "multiple pages per sheet pdf",
      "2 pages per sheet pdf",
      "4 pages per sheet",
      "print slides as handouts",
      "print multiple pages per sheet pdf",
      "multiple pages per sheet pdf online free"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF."
      },
      {
        "title": "Choose the layout",
        "description": "Pick the pages per sheet, paper, order and spacing, and check the preview."
      },
      {
        "title": "Download",
        "description": "Save the new PDF and print it at actual size."
      }
    ],
    "features": [
      {
        "title": "2 to 16 per sheet",
        "description": "The sheet turns to whichever way shows the pages largest."
      },
      {
        "title": "Sharp pages",
        "description": "Pages are placed as vector content, not as pictures."
      },
      {
        "title": "Your layout",
        "description": "Order across or down, spacing and optional borders."
      }
    ],
    "faqs": [
      {
        "question": "How do I print multiple pages per sheet?",
        "answer": "Add your PDF here, choose how many pages per sheet, download the new PDF and print it at actual size. You can also do it in the print settings: in Adobe Acrobat Reader, choose Multiple under Page Sizing & Handling; on a Mac, choose Layout › Pages per Sheet in the print dialog. A new PDF is handier when you want to share the file, send it to a print shop, or add spacing and borders."
      },
      {
        "question": "Which layout should I use for slides?",
        "answer": "2 per sheet keeps slides readable; 4 or 6 per sheet suits handouts. The tool turns the sheet to fit wide slides best."
      },
      {
        "question": "Can I keep the original page size?",
        "answer": "Yes. Choose “Same as pages” to use the size of the first page as the sheet size."
      },
      {
        "question": "Does it work with pages of different sizes?",
        "answer": "Yes. Each page is fitted into its place without being cropped or stretched."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. The new PDF is made on your device."
      }
    ]
  },
  "poster-splitter": {
    "name": "Poster Splitter",
    "shortName": "Poster Splitter",
    "tagline": "Split a picture over several pages and print it on a normal printer to make a large poster. Free, on your device.",
    "intro": "Poster Splitter enlarges a picture across several A4, Letter or A3 pages, so you can print a big poster on an ordinary printer and assemble it. Choose how many pages across; the number of rows follows from the picture’s shape. Pages overlap by the amount you choose so you can glue them, and each page has cut marks and a label such as A1 or B2 to show where it goes. The tool shows the final poster size and warns when the picture will look soft at that size.",
    "seoTitle": "Poster Splitter – Print a Poster on Multiple A4 Pages",
    "seoDescription": "Split an image over multiple A4, Letter or A3 pages to print a large poster, with overlap, cut marks and labels. Free, no upload.",
    "keywords": [
      "poster splitter",
      "print poster on multiple pages",
      "split image into pages",
      "large poster from a4",
      "tile image for printing",
      "how to print a poster on multiple pages",
      "print poster on multiple a4 pages"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a JPG, PNG, WebP, HEIC or TIFF."
      },
      {
        "title": "Choose the size",
        "description": "Set the pages across, paper and overlap; the preview shows how the picture is split."
      },
      {
        "title": "Print and assemble",
        "description": "Print the PDF at actual size, trim the overlapping edges and glue the pages in order."
      }
    ],
    "features": [
      {
        "title": "Up to 10 pages across",
        "description": "The poster size is shown in centimeters and inches."
      },
      {
        "title": "Overlap, marks and labels",
        "description": "Overlap for gluing, cut marks and labels like A1, B2."
      },
      {
        "title": "Original quality",
        "description": "JPG and PNG pictures go into the PDF unchanged."
      }
    ],
    "faqs": [
      {
        "question": "How do I print a poster on multiple pages?",
        "answer": "Add your picture, choose the paper and how many pages across, and download the PDF. Print it at actual size (not “Fit to page”), trim the overlapping edges and glue the pages together following the labels A1, A2, B1… The tool shows the finished poster size before you print."
      },
      {
        "question": "How do I put the poster together?",
        "answer": "Print at actual size. Trim the white border on the edges that overlap a neighbour, line up the overlap and glue or tape the pages: A1, A2… along the top row, B1, B2… below."
      },
      {
        "question": "Can I make a poster from a Word, Canva or PDF design?",
        "answer": "Yes, as a picture. Save the design as a PNG or JPG first: in Canva, download it as PNG; save a Word file as a PDF, then turn the page into an image with PDF to PNG at 300 DPI. Then add that picture here."
      },
      {
        "question": "How big can the poster be?",
        "answer": "Up to 10 pages across; the height depends on the picture. For a sharp result, aim for at least 100 pixels per inch at the final size. The tool warns when it’s lower."
      },
      {
        "question": "Why is there a white border?",
        "answer": "Most printers can’t print to the edge of the paper. The border keeps the picture inside the printable area and holds the cut marks and labels."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. The PDF is made on your device."
      }
    ]
  },
  "graph-paper-maker": {
    "name": "Printable Graph Paper Maker",
    "shortName": "Graph Paper",
    "tagline": "Make printable graph paper in mm or inches: squares, dots, isometric, hexagons or lines. Free, as a PDF or PNG.",
    "intro": "Printable Graph Paper Maker makes a page of grid paper to print: square grid with optional heavier lines, dot grid for bullet journals, isometric grid for 3D drawing, hexagons for games and chemistry, or ruled lines. Set the spacing in millimeters or inches, the line color and thickness, the paper size and the margin. The PDF is drawn with vector lines, so the grid stays exact and crisp when printed at actual size.",
    "seoTitle": "Graph Paper Maker – Printable Grid, Dot, Isometric",
    "seoDescription": "Make printable graph paper: square, dot, isometric, hexagon or lined, in mm or inches, on A4, Letter, A3 or A5. Free PDF or PNG.",
    "keywords": [
      "printable graph paper",
      "graph paper pdf",
      "dot grid paper",
      "isometric graph paper",
      "hexagon graph paper"
    ],
    "howToSteps": [
      {
        "title": "Choose the paper type",
        "description": "Squares, dots, isometric, hexagons or lines."
      },
      {
        "title": "Set it up",
        "description": "Pick the spacing, line color and thickness, paper size and margin."
      },
      {
        "title": "Download and print",
        "description": "Save the PDF or PNG and print it at actual size (100%)."
      }
    ],
    "features": [
      {
        "title": "Five kinds of paper",
        "description": "Square, dot, isometric, hexagon and lined."
      },
      {
        "title": "Exact spacing",
        "description": "Millimeters or common inch sizes, with whole squares centred on the page."
      },
      {
        "title": "Vector PDF",
        "description": "Crisp lines at any printer resolution, or a 300 dpi PNG."
      }
    ],
    "faqs": [
      {
        "question": "Why are my squares the wrong size when printed?",
        "answer": "The printer is scaling the page. Print at 100% or “Actual size”, not “Fit to page”."
      },
      {
        "question": "What spacing should I use?",
        "answer": "5 mm or 1/4 inch is the most common graph paper; 1 mm with a heavier line every 10 suits engineering; 7 mm or 9/32 inch is standard ruled paper."
      },
      {
        "question": "What is isometric paper for?",
        "answer": "Its lines meet at 60°, which makes it easy to draw objects in 3D, such as buildings, furniture or pixel-art blocks."
      },
      {
        "question": "Do I need to sign up?",
        "answer": "No. The paper is made in your browser and is free to use."
      }
    ]
  },
  "flatten-pdf": {
    "name": "Flatten PDF",
    "shortName": "Flatten PDF",
    "tagline": "Make form fields and comments part of the page so the PDF can’t be edited by mistake. Free, and it runs on your device.",
    "intro": "Flatten PDF turns filled-in form fields, comments, highlights and stamps into ordinary page content, drawn exactly as they look now. Nobody can change the answers or delete the comments afterwards, and the PDF prints and displays the same in every reader. Choose to flatten form fields, comments, or both. Links keep working, and fields with no saved look are left as they are and counted.",
    "seoTitle": "Flatten PDF – Lock Form Fields and Comments, Free",
    "seoDescription": "Flatten a PDF online: filled form fields, comments and stamps become part of the page and can’t be edited. Free, no sign-up, your file isn’t uploaded.",
    "keywords": [
      "flatten pdf",
      "flatten pdf form",
      "flatten pdf annotations",
      "make pdf form fields uneditable",
      "lock pdf form"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF with filled form fields or comments."
      },
      {
        "title": "Choose what to flatten",
        "description": "Form fields, comments and stamps, or both."
      },
      {
        "title": "Download",
        "description": "Save the flattened PDF."
      }
    ],
    "features": [
      {
        "title": "Exactly as it looks",
        "description": "Each field and comment is drawn from its saved appearance."
      },
      {
        "title": "Links still work",
        "description": "Only fields and comments are flattened."
      },
      {
        "title": "Text stays text",
        "description": "Typed answers remain searchable and selectable."
      }
    ],
    "faqs": [
      {
        "question": "Why flatten a PDF?",
        "answer": "So the filled-in answers and comments can’t be changed or removed, and the file looks the same in every PDF reader and when printed."
      },
      {
        "question": "Can I undo flattening?",
        "answer": "Not in the flattened file. Keep the original if you may need to edit the form again."
      },
      {
        "question": "What about a digitally signed PDF?",
        "answer": "Any change to a signed file means the signature no longer validates. Flatten before signing, not after."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "add-header-footer-pdf": {
    "name": "Add Headers and Footers to PDF",
    "shortName": "Header & Footer",
    "tagline": "Add text, page numbers, dates and the file name to the top and bottom of every PDF page. Free, and it runs on your device.",
    "intro": "Add Headers and Footers puts text in six places on each page: left, center and right of the header and the footer. Use {page} and {pages} for “Page 3 of 12”, {date} for today’s date and {file} for the file name, alongside your own words such as a title, company or “Confidential”. Choose the text size, color and distance from the edge, skip the cover page, and see every page in the preview before you download. Japanese, Korean, Greek and Cyrillic text are supported.",
    "seoTitle": "Add Header and Footer to PDF – Page Numbers, Free",
    "seoDescription": "Add headers and footers to a PDF: page numbers, dates, the file name and your own text, left, center or right. Free, no sign-up, no upload.",
    "keywords": [
      "add header and footer to pdf",
      "pdf header footer",
      "add text to top of pdf pages",
      "page x of y pdf",
      "add date to pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF."
      },
      {
        "title": "Write the header and footer",
        "description": "Type text in any of the six places, using {page}, {pages}, {date} and {file}."
      },
      {
        "title": "Download",
        "description": "Check the pages in the preview and save the PDF."
      }
    ],
    "features": [
      {
        "title": "Six positions",
        "description": "Left, center and right at the top and bottom."
      },
      {
        "title": "Page x of y",
        "description": "Page numbers, the date and the file name fill themselves in."
      },
      {
        "title": "Many scripts",
        "description": "Latin, Greek, Cyrillic, Japanese and Korean."
      }
    ],
    "faqs": [
      {
        "question": "How do I write “Page 1 of 10”?",
        "answer": "Type Page {page} of {pages}. {page} becomes each page’s number and {pages} the last one."
      },
      {
        "question": "Can I leave the cover page out?",
        "answer": "Yes. Under Pages with header and footer, start at page 2. You can also stop before the last pages; {page} on the first page you include shows the “Start at” number."
      },
      {
        "question": "Will it cover my content?",
        "answer": "The text sits in the margin at the distance you choose. Pick a larger distance or smaller text if a page’s content reaches the edge."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "resize-pdf-pages": {
    "name": "Resize PDF Pages",
    "shortName": "Resize PDF",
    "tagline": "Change PDF pages to A4, Letter, A3, A5, Legal or Tabloid, scaling the content to fit. Free, and it runs on your device.",
    "intro": "Resize PDF Pages changes the paper size of every page, for example a US Letter document to A4 for printing in Europe, or A4 to A5 for a smaller handout. The content is scaled to fit and centred, or kept at 100% with margins added. Links, form fields and comments move and scale with the content, and the text stays sharp, because the pages are changed in place rather than turned into pictures.",
    "seoTitle": "Resize PDF Pages – Letter to A4 and More, Free",
    "seoDescription": "Change PDF page size to A4, Letter, A3, A5, Legal or Tabloid, scaling content to fit. Links and forms kept. Free, no sign-up, no upload.",
    "keywords": [
      "resize pdf pages",
      "change pdf page size",
      "letter to a4 pdf",
      "a4 to letter pdf",
      "scale pdf to a4"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF."
      },
      {
        "title": "Choose the size",
        "description": "Pick the paper size, orientation and whether to scale the content."
      },
      {
        "title": "Download",
        "description": "Check the preview and save the PDF."
      }
    ],
    "features": [
      {
        "title": "Common paper sizes",
        "description": "A4, A3, A5, Letter, Legal and Tabloid."
      },
      {
        "title": "Nothing lost",
        "description": "Links, form fields and comments move with the content."
      },
      {
        "title": "Sharp",
        "description": "Pages are changed in place, not turned into pictures."
      }
    ],
    "faqs": [
      {
        "question": "Will the content be stretched?",
        "answer": "No. It’s scaled evenly so it keeps its shape, then centred; any difference in shape becomes a white margin."
      },
      {
        "question": "What does “Keep at 100%” do?",
        "answer": "It keeps the content at its size and only changes the page: a bigger page gets white margins, a smaller page cuts off the edges."
      },
      {
        "question": "Can I convert Letter to A4?",
        "answer": "Yes. Choose A4: the Letter pages are scaled slightly to fit A4 and centred."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "add-background-to-pdf": {
    "name": "Add Background to PDF",
    "shortName": "PDF Background",
    "tagline": "Give PDF pages a background color, behind the content like colored paper or as a tint. Free, and it runs on your device.",
    "intro": "Add Background to PDF colors the pages of a PDF. “Behind the content” works like colored paper: text and pictures sit on top unchanged. Many PDFs, including scans, paint their own white page, which hides a color behind it; for those, “Tint the page” colors every white area while black text stays black. Pick a soft color or any color you like, for all pages or just some, and check the result in the preview.",
    "seoTitle": "Add Background Color to PDF – Free Online",
    "seoDescription": "Add a background color to PDF pages, behind the content or as a tint that works on scans too. All or some pages. Free, no sign-up, no upload.",
    "keywords": [
      "add background to pdf",
      "pdf background color",
      "change pdf background color",
      "colored background pdf",
      "tint pdf pages"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF."
      },
      {
        "title": "Pick the color",
        "description": "Choose a color and whether it goes behind the content or tints the page."
      },
      {
        "title": "Download",
        "description": "Check the preview and save the PDF."
      }
    ],
    "features": [
      {
        "title": "Behind or tint",
        "description": "Behind the content like paper, or a tint that also works on scans."
      },
      {
        "title": "Any color",
        "description": "Soft paper tones or your own color."
      },
      {
        "title": "All or some pages",
        "description": "Color every page or a list such as 1-3, 5."
      }
    ],
    "faqs": [
      {
        "question": "Why doesn’t the color show?",
        "answer": "The page paints its own white background over it. Choose “Tint the page” instead."
      },
      {
        "question": "Will the color print?",
        "answer": "Yes, it’s part of the page. Most printers leave a thin white border at the edge."
      },
      {
        "question": "Can I remove the background later?",
        "answer": "Not from the new file. Keep the original if you may want it without the color."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "edit-pdf-metadata": {
    "name": "Edit PDF Metadata",
    "shortName": "Edit Metadata",
    "tagline": "Change a PDF’s title, author, subject and keywords, as shown in readers and search results. Free, on your device.",
    "intro": "Edit PDF Metadata changes the document properties stored inside a PDF: the title shown in browser tabs and search results, the author, the subject, keywords, and the names of the programs that made it. Both places PDF readers look (the document information and the XMP metadata) are updated together, and the rest of the XMP, such as PDF/A identification, is kept. Leave a field empty to remove it.",
    "seoTitle": "Edit PDF Metadata – Title, Author, Keywords, Free",
    "seoDescription": "Edit a PDF’s title, author, subject, keywords and producer online. Both metadata stores updated together. Free, no sign-up, no upload.",
    "keywords": [
      "edit pdf metadata",
      "change pdf title",
      "change pdf author",
      "pdf properties editor",
      "pdf keywords"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF; its current properties are filled in."
      },
      {
        "title": "Edit the properties",
        "description": "Change the title, author, subject, keywords and program names."
      },
      {
        "title": "Download",
        "description": "Save the PDF with the new properties."
      }
    ],
    "features": [
      {
        "title": "Shown where it matters",
        "description": "The title appears in browser tabs, readers and search results."
      },
      {
        "title": "Kept in step",
        "description": "Document information and XMP metadata both updated."
      },
      {
        "title": "PDF/A kept",
        "description": "Other XMP data, including PDF/A identification, stays."
      }
    ],
    "faqs": [
      {
        "question": "Why does my PDF show the wrong title?",
        "answer": "Readers show the title stored in the file, not the file name. Set it here."
      },
      {
        "question": "How do I remove a property?",
        "answer": "Clear the field. To remove all properties and hidden metadata at once, use Remove PDF Metadata."
      },
      {
        "question": "Is the PDF’s content changed?",
        "answer": "No. Only the properties and the modified date change."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "add-bookmarks-to-pdf": {
    "name": "Add Bookmarks to PDF",
    "shortName": "PDF Bookmarks",
    "tagline": "Add, rename, nest and remove PDF bookmarks so readers can jump to each section. Free, and it runs on your device.",
    "intro": "Add Bookmarks to PDF edits the outline that PDF readers show in their bookmarks panel. Existing bookmarks are listed so you can rename, reorder, nest or delete them; add new ones for the page in the preview, or one for every page in a click. Choose the page each bookmark opens, make sub-bookmarks for sections within chapters, and have the panel open automatically when the PDF is opened.",
    "seoTitle": "Add Bookmarks to PDF – Edit the PDF Outline, Free",
    "seoDescription": "Add, rename, nest and remove PDF bookmarks online, and open the bookmarks panel automatically. Free, no sign-up, your file isn’t uploaded.",
    "keywords": [
      "add bookmarks to pdf",
      "edit pdf bookmarks",
      "pdf outline editor",
      "create pdf table of contents",
      "pdf bookmark maker"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF; any bookmarks it has are listed."
      },
      {
        "title": "Edit the bookmarks",
        "description": "Add, rename, choose pages, nest and reorder them."
      },
      {
        "title": "Download",
        "description": "Save the PDF with the new bookmarks."
      }
    ],
    "features": [
      {
        "title": "Edit what’s there",
        "description": "Existing bookmarks are read in, ready to change."
      },
      {
        "title": "Nested sections",
        "description": "Sub-bookmarks for sections inside chapters."
      },
      {
        "title": "Opens ready",
        "description": "Optionally show the bookmarks panel when the PDF opens."
      }
    ],
    "faqs": [
      {
        "question": "What are PDF bookmarks?",
        "answer": "A clickable outline in the reader’s side panel that jumps to sections, like a table of contents."
      },
      {
        "question": "Why were some bookmarks removed?",
        "answer": "Bookmarks that go to a website or run a script, not to a page in this file, can’t be kept by this editor. Give them a page to keep them as page bookmarks."
      },
      {
        "question": "Do bookmarks change the pages?",
        "answer": "No. Only the outline is changed."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "pdf-attachments": {
    "name": "PDF Attachments",
    "shortName": "PDF Attachments",
    "tagline": "See, save, add and remove files attached inside a PDF. Free, and it runs on your device.",
    "intro": "PDF Attachments lists the files carried inside a PDF, both those in the document’s attachment list and those pinned to a page as a paper-clip comment. Save any of them, attach new files such as spreadsheets, source data or images, or remove attachments before you share the PDF. Attached files travel inside the PDF and most readers show them in an attachments panel.",
    "seoTitle": "PDF Attachments – Extract, Add or Remove Files, Free",
    "seoDescription": "See, extract, add and remove files attached to a PDF, including paper-clip attachments on pages. Free, no sign-up, your file isn’t uploaded.",
    "keywords": [
      "pdf attachments",
      "extract attachments from pdf",
      "attach file to pdf",
      "remove attachments from pdf",
      "embedded files pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF; its attached files are listed."
      },
      {
        "title": "Save, add or remove",
        "description": "Save any attached file, attach new ones or mark ones to remove."
      },
      {
        "title": "Download",
        "description": "Save the PDF with your changes."
      }
    ],
    "features": [
      {
        "title": "Find hidden files",
        "description": "Both document attachments and paper-clip comments on pages."
      },
      {
        "title": "Save any of them",
        "description": "Each attached file can be saved on its own."
      },
      {
        "title": "Clean before sharing",
        "description": "Remove attachments you don’t want to send."
      }
    ],
    "faqs": [
      {
        "question": "Where are attachments in a PDF reader?",
        "answer": "Usually in a paper-clip or attachments panel at the side. Some browsers’ built-in viewers don’t show them."
      },
      {
        "question": "Can any file be attached?",
        "answer": "Yes, any type. Be careful opening attached files from people you don’t know."
      },
      {
        "question": "Does removing attachments shrink the file?",
        "answer": "Yes. The removed files are taken out of the PDF, not just hidden."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "sanitize-pdf": {
    "name": "Sanitize PDF",
    "shortName": "Sanitize PDF",
    "tagline": "Remove scripts, risky actions, attached files and metadata from a PDF before you share or open it. Free, on your device.",
    "intro": "Sanitize PDF takes out the parts of a PDF that can run code, open other programs, send data or hide information. It first lists what it finds: scripts, actions that launch files or submit data, embedded media, XFA form data, attached files, links to websites, comments and document properties. Scripts, risky actions and media are always removed; choose whether to also remove attachments, links, comments and metadata. The pages’ text and pictures aren’t changed.",
    "seoTitle": "Sanitize PDF – Remove JavaScript and Hidden Data",
    "seoDescription": "Remove JavaScript, launch actions, attachments, links and metadata from a PDF, and see what was in it. Free, no sign-up, your file isn’t uploaded.",
    "keywords": [
      "sanitize pdf",
      "remove javascript from pdf",
      "clean pdf",
      "remove hidden data from pdf",
      "safe pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF; what it contains is listed."
      },
      {
        "title": "Choose what else to remove",
        "description": "Attachments, links to websites, comments and document properties."
      },
      {
        "title": "Download",
        "description": "Save the sanitized PDF."
      }
    ],
    "features": [
      {
        "title": "See what’s inside",
        "description": "Scripts, actions, media, attachments and more are counted first."
      },
      {
        "title": "Scripts always go",
        "description": "JavaScript and actions that launch or send are removed."
      },
      {
        "title": "Pages unchanged",
        "description": "Text, pictures and layout stay as they were."
      }
    ],
    "faqs": [
      {
        "question": "Is a sanitized PDF safe to open?",
        "answer": "It no longer has scripts, launch actions or embedded media, which removes common ways PDFs misbehave. It isn’t a virus scan: keep your PDF reader up to date too."
      },
      {
        "question": "Will a fillable form still work?",
        "answer": "Regular form fields stay and can be filled in, but scripts that calculated or checked answers are removed. A form made only in XFA may show a blank page."
      },
      {
        "question": "Why remove links and metadata?",
        "answer": "Links can lead to unwanted websites, and document properties can reveal names, software and dates you didn’t mean to share."
      },
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "compare-images": {
    "name": "Image Comparison",
    "shortName": "Compare Images",
    "tagline": "Compare two images with a before-and-after slider, side by side, or a map that marks every difference. Free, on your device.",
    "intro": "Image Comparison shows two versions of a picture together so you can see what changed: drag a slider across them, view them side by side, or switch to a difference map that marks every changed pixel in bright pink. It also measures how much changed, the largest difference and the PSNR, a standard quality score. Use it to check an edit, compare two exports or compression settings, or spot what’s different between two screenshots.",
    "seoTitle": "Image Comparison – Before/After Slider and Diff, Free",
    "seoDescription": "Compare two images online with a before/after slider, side by side, or a difference map, plus PSNR and changed pixels. Free, no upload.",
    "keywords": [
      "compare images",
      "image comparison",
      "before and after slider",
      "image diff",
      "find differences between two images"
    ],
    "howToSteps": [
      {
        "title": "Add both images",
        "description": "Drop or choose the first and the second image."
      },
      {
        "title": "Choose a view",
        "description": "Slider, side by side, or the difference map."
      },
      {
        "title": "Read the result",
        "description": "See how much changed and download the difference map."
      }
    ],
    "features": [
      {
        "title": "Three views",
        "description": "A before-and-after slider, side by side, and a difference map."
      },
      {
        "title": "Measured",
        "description": "Changed pixels, largest difference and PSNR."
      },
      {
        "title": "Adjustable",
        "description": "Ignore tiny differences such as compression noise."
      }
    ],
    "faqs": [
      {
        "question": "What does PSNR mean?",
        "answer": "Peak signal-to-noise ratio: higher means more alike. Above about 40 dB differences are very hard to see; identical images have no PSNR."
      },
      {
        "question": "Can I compare images of different sizes?",
        "answer": "Yes. The second is scaled to the first’s size, which itself counts as a small difference."
      },
      {
        "question": "Why are some pixels marked that look the same?",
        "answer": "Lossy formats such as JPG change pixels slightly. Raise “Ignore differences up to” to hide those."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "add-drop-shadow": {
    "name": "Add Drop Shadow to Image",
    "shortName": "Drop Shadow",
    "tagline": "Add a soft drop shadow to a picture, logo or transparent PNG, with adjustable direction, softness and rounded corners. Free.",
    "intro": "Add Drop Shadow to Image puts a soft shadow behind a picture so it lifts off the page. With a transparent PNG such as a logo or product cut-out, the shadow follows its shape; with a photo, it follows the rectangle, which you can round. Set the distance, direction, softness, strength and color, and keep the background transparent or fill it with a color. The canvas grows so the shadow is never cut off, and the download is full size.",
    "seoTitle": "Add Drop Shadow to Image or PNG – Free Online",
    "seoDescription": "Add a drop shadow to a photo, logo or transparent PNG: distance, angle, blur, color and rounded corners. Transparent PNG or JPG. Free.",
    "keywords": [
      "add drop shadow to image",
      "drop shadow png",
      "image shadow generator",
      "add shadow to logo",
      "photo shadow effect"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a photo or a transparent PNG."
      },
      {
        "title": "Shape the shadow",
        "description": "Set the distance, direction, softness, strength and color."
      },
      {
        "title": "Download",
        "description": "Save it as a transparent PNG or on a color as a JPG."
      }
    ],
    "features": [
      {
        "title": "Follows the shape",
        "description": "Transparent PNGs cast a shadow in their own outline."
      },
      {
        "title": "Never cut off",
        "description": "The canvas grows to fit the shadow."
      },
      {
        "title": "Rounded corners",
        "description": "Turn a photo into a card with soft corners."
      }
    ],
    "faqs": [
      {
        "question": "Why is the shadow square around my logo?",
        "answer": "The logo has a solid background. Make it transparent first with Transparent PNG Maker or Remove Background."
      },
      {
        "question": "Why is the picture bigger than the original?",
        "answer": "The shadow needs room around the picture; the picture itself is the same size."
      },
      {
        "question": "Which format should I download?",
        "answer": "A transparent PNG to place on a website or document; a JPG on a color when you need a small file."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "image-histogram": {
    "name": "Image Histogram",
    "shortName": "Histogram",
    "tagline": "See a picture’s RGB and brightness histogram, and whether shadows or highlights are clipped. Free, and it runs on your device.",
    "intro": "Image Histogram shows how a picture’s tones are spread from black to white, for brightness and for the red, green and blue channels. A glance tells you whether a photo is under- or overexposed, and the tool says how much of it is pure black or pure white, where detail is lost. A table gives each channel’s average, median, spread and range, and you can download the chart or the counts as CSV.",
    "seoTitle": "Image Histogram – RGB and Exposure Check, Free",
    "seoDescription": "View an image’s RGB and brightness histogram online, with clipping, average and spread for each channel. Download PNG or CSV. Free.",
    "keywords": [
      "image histogram",
      "rgb histogram online",
      "photo histogram",
      "check photo exposure",
      "image color distribution"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a photo or image."
      },
      {
        "title": "Read the chart",
        "description": "Switch between RGB, brightness and each color."
      },
      {
        "title": "Download",
        "description": "Save the chart as PNG or the numbers as CSV."
      }
    ],
    "features": [
      {
        "title": "Exposure at a glance",
        "description": "Tones from shadows on the left to highlights on the right."
      },
      {
        "title": "Clipping check",
        "description": "How much is pure black or pure white."
      },
      {
        "title": "Per channel",
        "description": "Average, median, spread and range for each color."
      }
    ],
    "faqs": [
      {
        "question": "How do I read a histogram?",
        "answer": "Left is dark, right is bright, height is how many pixels have that tone. A pile-up at either end means lost detail."
      },
      {
        "question": "What is clipping?",
        "answer": "Pixels at pure black or pure white. Small amounts are normal; large areas mean shadows or highlights have no detail left."
      },
      {
        "question": "Are transparent pixels counted?",
        "answer": "No. Fully transparent pixels are left out."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "exif-viewer": {
    "name": "EXIF Viewer",
    "shortName": "EXIF Viewer",
    "tagline": "See the hidden metadata in a photo: camera, lens, settings, date taken and GPS location. Free, and the file stays on your device.",
    "intro": "EXIF Viewer shows the information cameras and phones store inside a photo. A summary gives the camera and lens, the exposure settings (aperture, shutter speed, ISO and focal length), when it was taken and with what software, and the GPS location if one was recorded, with a link to see it on a map. Every field is listed by section: EXIF, GPS, IPTC captions and rights, XMP and the color profile. Download it all as JSON, or remove it with Remove Image Metadata.",
    "seoTitle": "EXIF Viewer – See Photo Metadata and GPS, Free",
    "seoDescription": "View a photo’s EXIF metadata online: camera, lens, settings, date and GPS location, plus IPTC and XMP. Free, your photo isn’t uploaded.",
    "keywords": [
      "exif viewer",
      "view photo metadata",
      "exif data viewer online",
      "check photo location",
      "image metadata viewer"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "Drop or choose a JPG, HEIC, TIFF, PNG, WebP or AVIF."
      },
      {
        "title": "Read the details",
        "description": "See the summary and every metadata field."
      },
      {
        "title": "Save or remove",
        "description": "Download the metadata as JSON, or remove it before sharing."
      }
    ],
    "features": [
      {
        "title": "Camera and settings",
        "description": "Camera, lens, aperture, shutter speed, ISO and focal length."
      },
      {
        "title": "Location check",
        "description": "Shows the GPS position a photo gives away."
      },
      {
        "title": "Every field",
        "description": "EXIF, GPS, IPTC, XMP and the color profile."
      }
    ],
    "faqs": [
      {
        "question": "Why is there no metadata?",
        "answer": "Many apps and websites remove it when saving or sharing, and screenshots usually have none."
      },
      {
        "question": "Can others see where my photo was taken?",
        "answer": "If it has GPS data, yes, from the original file. Remove it with Remove Image Metadata before sharing."
      },
      {
        "question": "Is my location sent anywhere?",
        "answer": "No. The map link opens OpenStreetMap only if you click it."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "transparent-png-maker": {
    "name": "Transparent PNG Maker",
    "shortName": "Transparent PNG",
    "tagline": "Make a background color transparent, such as the white behind a logo, and save it as a PNG. Free, and it runs on your device.",
    "intro": "Transparent PNG Maker removes a plain background color and saves the picture as a PNG with transparency, ready to place on any website, slide or design. The background color is detected for you, or pick any color from the picture. Tolerance sets how close a color must be, edge softness smooths the outline, and “Only the background” leaves the same color inside your logo untouched. Edge pixels lose the old background’s tint, so no white fringe is left.",
    "seoTitle": "Transparent PNG Maker – Remove a Background Color",
    "seoDescription": "Make a background color transparent online: remove the white behind a logo, smooth edges, no fringe. Save as PNG. Free, no upload.",
    "keywords": [
      "transparent png maker",
      "make background transparent",
      "remove white background",
      "make logo transparent",
      "png transparent background"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a logo, icon or graphic on a plain background."
      },
      {
        "title": "Choose the color",
        "description": "Keep the detected background or pick a color, and set the tolerance."
      },
      {
        "title": "Download",
        "description": "Save the transparent PNG."
      }
    ],
    "features": [
      {
        "title": "Detects the background",
        "description": "The color around the edge is chosen for you."
      },
      {
        "title": "Only the background",
        "description": "The same color inside the subject is kept."
      },
      {
        "title": "Clean edges",
        "description": "Soft edges without a leftover fringe."
      }
    ],
    "faqs": [
      {
        "question": "Which pictures work best?",
        "answer": "Logos, icons, signatures and graphics on a single flat color. For photos of people or things, use Remove Background."
      },
      {
        "question": "Why are parts of my logo gone?",
        "answer": "They match the background color. Tick “Only the background” or lower the tolerance."
      },
      {
        "question": "Why save as PNG?",
        "answer": "PNG keeps transparency; JPG can’t."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "image-color-replacer": {
    "name": "Image Color Replacer",
    "shortName": "Color Replacer",
    "tagline": "Replace one color in a picture with another, keeping its shading and texture. Free, and it runs on your device.",
    "intro": "Image Color Replacer changes every part of a picture that has a chosen color into a new one: recolor a product, a logo, a button in a screenshot or a wall in a photo. Click the color in the picture, choose the new one, and set how close colors must be. “Keep shading and texture” moves light and dark tones together so the result still looks natural; turn it off for flat, exact colors in graphics. The download keeps the original format and full size.",
    "seoTitle": "Image Color Replacer – Change a Color in a Picture",
    "seoDescription": "Replace a color in an image online: click a color, pick a new one, keep the shading. Works for photos, logos and graphics. Free, no upload.",
    "keywords": [
      "replace color in image",
      "change color of image",
      "image color changer",
      "recolor image online",
      "change logo color"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a photo, logo or graphic."
      },
      {
        "title": "Pick the colors",
        "description": "Click the color to replace and choose the new one."
      },
      {
        "title": "Download",
        "description": "Adjust the tolerance and save the picture."
      }
    ],
    "features": [
      {
        "title": "Keeps it natural",
        "description": "Shading and texture move with the color."
      },
      {
        "title": "Exact for graphics",
        "description": "Flat colors for logos and icons."
      },
      {
        "title": "Full size",
        "description": "The original format and resolution."
      }
    ],
    "faqs": [
      {
        "question": "Why didn’t all of the color change?",
        "answer": "Shades too far from the one you clicked are left alone. Raise the tolerance."
      },
      {
        "question": "Why did other parts change too?",
        "answer": "They’re close to the chosen color. Lower the tolerance or the softness."
      },
      {
        "question": "Can I make a color transparent instead?",
        "answer": "Yes, with Transparent PNG Maker."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "app-icon-generator": {
    "name": "App Icon Generator",
    "shortName": "App Icons",
    "tagline": "Make every app icon size for iOS, Android and web apps from one picture, ready to drop into your project. Free, as a ZIP.",
    "intro": "App Icon Generator turns one picture into all the icon files an app needs. For iOS it makes the Xcode AppIcon.appiconset with every iPhone, iPad and App Store size and its Contents.json; for Android the launcher icons for every screen density, round icons, adaptive icon layers with their XML and the Play Store icon; for web apps the 192 and 512 px icons, a maskable icon and the manifest. Artwork is scaled with high-quality resampling and kept inside each platform’s safe zone.",
    "seoTitle": "App Icon Generator – iOS, Android and PWA Icons",
    "seoDescription": "Generate app icons for iOS (AppIcon.appiconset), Android (mipmap, adaptive) and PWA (maskable) from one image. Free ZIP, no upload.",
    "keywords": [
      "app icon generator",
      "ios app icon generator",
      "android icon generator",
      "appiconset generator",
      "pwa icon generator"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a square picture, 1024 × 1024 px or larger."
      },
      {
        "title": "Choose platforms",
        "description": "iOS, Android and web, the background and the padding."
      },
      {
        "title": "Download the ZIP",
        "description": "Copy each folder into your app project."
      }
    ],
    "features": [
      {
        "title": "Every size",
        "description": "iPhone, iPad, App Store, Android densities and PWA."
      },
      {
        "title": "Ready to use",
        "description": "Contents.json, adaptive XML and a web manifest included."
      },
      {
        "title": "Safe zones",
        "description": "Artwork kept clear of rounded and circular masks."
      }
    ],
    "faqs": [
      {
        "question": "What size should my picture be?",
        "answer": "At least 1024 × 1024 px, square, for a sharp App Store icon."
      },
      {
        "question": "Why do iOS icons have a background?",
        "answer": "Apple doesn’t accept transparent app icons, so transparency is filled with the background color."
      },
      {
        "question": "What are adaptive and maskable icons?",
        "answer": "Icons whose shape is set by the phone or browser (circle, squircle). The artwork stays in the centre so nothing is cut off."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "image-annotator": {
    "name": "Image Annotator",
    "shortName": "Annotate Image",
    "tagline": "Add arrows, boxes, circles, text, highlights and numbered steps to a screenshot or photo. Free, and it runs on your device.",
    "intro": "Image Annotator lets you mark up a screenshot or photo to explain something: point with arrows, frame areas with rectangles or ellipses, draw freehand, highlight text, add labels and numbered steps for instructions. Choose the color and thickness, move or delete any mark, and undo or redo. Marks are sized to the picture, and the download is full resolution as PNG or JPG. Blur or pixelate anything private, such as names, faces or number plates.",
    "seoTitle": "Image Annotator – Add Arrows and Text to Images",
    "seoDescription": "Annotate images online: arrows, boxes, circles, text, highlights and numbered steps on screenshots or photos. Full-size PNG or JPG. Free.",
    "keywords": [
      "image annotator",
      "annotate screenshot",
      "add arrow to image",
      "mark up image online",
      "add text and arrows to photo"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "Drop or choose a screenshot or photo."
      },
      {
        "title": "Mark it up",
        "description": "Choose a tool and color, then draw on the picture."
      },
      {
        "title": "Download",
        "description": "Save the annotated picture as PNG or JPG. Or copy it to paste straight into a chat, email or document."
      }
    ],
    "features": [
      {
        "title": "All the usual marks",
        "description": "Arrows, boxes, ellipses, lines, pen, highlighter, text and numbered steps."
      },
      {
        "title": "Easy to fix",
        "description": "Select, move, delete, undo and redo."
      },
      {
        "title": "Full resolution",
        "description": "Marks are drawn onto the full-size picture."
      }
    ],
    "faqs": [
      {
        "question": "How do I add text?",
        "answer": "Choose Text, type in the box, then click where it should go."
      },
      {
        "question": "How do I move or delete a mark?",
        "answer": "Choose Select, click the mark, then drag it or press Delete."
      },
      {
        "question": "Can I hide private information?",
        "answer": "Yes. Choose Blur or Pixelate and drag across the area. The effect is made from the picture itself, so the hidden detail is gone from the download rather than covered by a layer that could be removed."
      },
      {
        "question": "Is my picture uploaded?",
        "answer": "No. It’s processed on your device and never leaves it."
      }
    ]
  },
  "color-converter": {
    "name": "Color Converter",
    "shortName": "Color Converter",
    "tagline": "Convert any color between HEX, RGB, HSL, HSV, CMYK, Lab and OKLCH, and copy it in one click. Free, on your device.",
    "intro": "Color Converter turns a color written in one format into all the others: HEX for the web, RGB, HSL and HSV for design apps, CMYK for print, and CIE Lab and OKLCH for modern CSS and color work. Type or paste any of them, or a CSS name such as tomato, or use the color picker. Each value has a copy button, and the nearest CSS color name is shown too.",
    "seoTitle": "Color Converter – HEX, RGB, HSL, CMYK, OKLCH, Free",
    "seoDescription": "Convert colors between HEX, RGB, HSL, HSV, CMYK, Lab and OKLCH instantly, with copy buttons and the nearest CSS name. Free, works in your browser.",
    "keywords": [
      "color converter",
      "hex to rgb",
      "rgb to hex",
      "hex to cmyk",
      "hsl to hex"
    ],
    "howToSteps": [
      {
        "title": "Enter a color",
        "description": "Type or paste it in any format, or pick it with the color picker."
      },
      {
        "title": "Read the results",
        "description": "See it in every format, with the nearest CSS name."
      },
      {
        "title": "Copy what you need",
        "description": "Copy any value with one click."
      }
    ],
    "features": [
      {
        "title": "Every common format",
        "description": "HEX, RGB, HSL, HSV, CMYK, CIE Lab and OKLCH."
      },
      {
        "title": "Understands what you paste",
        "description": "With or without #, commas or spaces, and CSS names."
      },
      {
        "title": "Transparency kept",
        "description": "Alpha values carry across formats."
      }
    ],
    "faqs": [
      {
        "question": "How do I convert HEX to RGB?",
        "answer": "Paste the HEX code, such as #3366CC, and read the RGB line: rgb(51 102 204). Every other format is shown at the same time."
      },
      {
        "question": "Is the CMYK value exact for printing?",
        "answer": "It's a standard conversion without a printer profile, so it's a good starting point. A print shop may give slightly different values for their press."
      },
      {
        "question": "What is OKLCH?",
        "answer": "A newer way to write colors in CSS, based on how bright and colorful a color looks to people. It's useful for building even color scales."
      },
      {
        "question": "Does it need an internet connection?",
        "answer": "Only to open the page. Everything is calculated on your device, and nothing you type is sent anywhere."
      }
    ]
  },
  "color-contrast-checker": {
    "name": "Color Contrast Checker",
    "shortName": "Contrast Checker",
    "tagline": "Check whether text and background colors are readable enough for WCAG AA and AAA, and get the nearest color that passes.",
    "intro": "Color Contrast Checker measures the contrast ratio between a text color and its background with the WCAG 2.2 formula, and shows whether it passes AA and AAA for normal text, large text, and icons and borders. A live preview shows real text on the background. When a pair fails, the tool suggests the closest text color that passes, keeping its hue, so you change your design as little as possible.",
    "seoTitle": "Color Contrast Checker – WCAG AA & AAA, Free",
    "seoDescription": "Check color contrast for WCAG 2.2 AA and AAA, preview text on the background, and get the nearest passing color. Free, works in your browser.",
    "keywords": [
      "color contrast checker",
      "wcag contrast checker",
      "contrast ratio calculator",
      "accessible colors",
      "text contrast check"
    ],
    "howToSteps": [
      {
        "title": "Choose two colors",
        "description": "Enter the text color and the background, or pick them."
      },
      {
        "title": "Read the result",
        "description": "See the ratio and whether it passes AA and AAA."
      },
      {
        "title": "Fix it if needed",
        "description": "Use the suggested color that passes."
      }
    ],
    "features": [
      {
        "title": "WCAG 2.2 levels",
        "description": "AA and AAA for normal and large text, plus icons and borders."
      },
      {
        "title": "Live preview",
        "description": "See headings, body text and a button on the background."
      },
      {
        "title": "Closest fix",
        "description": "The nearest passing color, with the same hue."
      }
    ],
    "faqs": [
      {
        "question": "What contrast ratio do I need?",
        "answer": "WCAG AA asks for 4.5:1 for normal text and 3:1 for large text, icons and borders. AAA asks for 7:1 for normal text and 4.5:1 for large text."
      },
      {
        "question": "What counts as large text?",
        "answer": "24 px and up, or bold text from about 18.5 px (14 pt)."
      },
      {
        "question": "Does it handle see-through colors?",
        "answer": "Yes. A transparent text color is measured as it looks on the background."
      },
      {
        "question": "Does it need an internet connection?",
        "answer": "Only to open the page. Everything is calculated on your device, and nothing you type is sent anywhere."
      }
    ]
  },
  "paper-size-converter": {
    "name": "Paper Size Converter",
    "shortName": "Paper Sizes",
    "tagline": "See every standard paper size, A4, Letter, A3 and more, in mm, inches, points and pixels at any DPI. Free.",
    "intro": "Paper Size Converter lists the standard paper sizes, ISO A, B and C, US sizes such as Letter, Legal and Tabloid, photo prints, envelopes and Japanese JIS sizes, in millimeters, centimeters, inches, points or pixels. Set the DPI to see how many pixels a page needs for printing, for example 2480 × 3508 for A4 at 300 DPI. Enter any width and height to convert it and find the nearest standard size.",
    "seoTitle": "Paper Size Converter – A4, Letter in mm, Inches, Pixels",
    "seoDescription": "All standard paper sizes, A0–A10, Letter, Legal, photo and envelope sizes, in mm, inches, points and pixels at any DPI. Free paper size chart.",
    "keywords": [
      "paper size chart",
      "a4 size in pixels",
      "a4 size in inches",
      "letter size in mm",
      "paper sizes in cm"
    ],
    "howToSteps": [
      {
        "title": "Choose a group",
        "description": "A sizes, US, B, C, photo, envelope or JIS sizes."
      },
      {
        "title": "Pick the unit",
        "description": "mm, cm, inches, points or pixels, with your DPI."
      },
      {
        "title": "Convert any size",
        "description": "Enter a width and height to convert it and find the nearest standard size."
      }
    ],
    "features": [
      {
        "title": "Every common size",
        "description": "ISO A, B and C, US, photo, envelope and JIS sizes."
      },
      {
        "title": "Pixels for printing",
        "description": "Pixel sizes at the DPI you choose."
      },
      {
        "title": "Nearest standard",
        "description": "Find which paper a size is closest to."
      }
    ],
    "faqs": [
      {
        "question": "How many pixels is A4?",
        "answer": "At 300 DPI, A4 is 2480 × 3508 pixels; at 150 DPI it's 1240 × 1754."
      },
      {
        "question": "What's the difference between A4 and Letter?",
        "answer": "A4 (210 × 297 mm) is used in most of the world; Letter (8.5 × 11 in, 216 × 279 mm) in the US and Canada. A4 is narrower and taller."
      },
      {
        "question": "Why are ISO sizes rounded?",
        "answer": "The standard defines them in whole millimeters, each half of the size above it."
      },
      {
        "question": "Does it need an internet connection?",
        "answer": "Only to open the page. Everything is calculated on your device, and nothing you type is sent anywhere."
      }
    ]
  },
  "aspect-ratio-calculator": {
    "name": "Aspect Ratio Calculator",
    "shortName": "Aspect Ratio",
    "tagline": "Find the aspect ratio of any width and height, and work out the size that keeps a ratio such as 16:9. Free.",
    "intro": "Aspect Ratio Calculator simplifies any width and height to its ratio, such as 1920 × 1080 to 16:9, and names the common ratio it matches: video, phone, photo print or social media. To resize while keeping a ratio, enter the ratio and one side to get the other. A list of common ratios, from 1:1 to 21:9 and 9:16 for Stories, fills them in with one click.",
    "seoTitle": "Aspect Ratio Calculator – 16:9, 4:3, 9:16 and More",
    "seoDescription": "Calculate the aspect ratio of any size and the width or height that keeps it: 16:9, 4:3, 3:2, 1:1, 9:16 and more. Free, works in your browser.",
    "keywords": [
      "aspect ratio calculator",
      "16:9 calculator",
      "calculate aspect ratio",
      "resize keep aspect ratio",
      "image aspect ratio"
    ],
    "howToSteps": [
      {
        "title": "Enter a size",
        "description": "Type the width and height to get the ratio."
      },
      {
        "title": "Or keep a ratio",
        "description": "Enter a ratio and one side to get the other."
      },
      {
        "title": "Use a common ratio",
        "description": "Pick 16:9, 4:5, 9:16 and others from the list."
      }
    ],
    "features": [
      {
        "title": "Simplest ratio",
        "description": "1920 × 1080 becomes 16:9, with the decimal value."
      },
      {
        "title": "Named ratios",
        "description": "Matches it to video, phone, print and social sizes."
      },
      {
        "title": "Missing side",
        "description": "Works out the width or height that keeps the ratio."
      }
    ],
    "faqs": [
      {
        "question": "What is 16:9 in pixels?",
        "answer": "Common 16:9 sizes are 1280 × 720, 1920 × 1080 and 3840 × 2160. Enter any width to get its 16:9 height."
      },
      {
        "question": "Which ratio for Instagram?",
        "answer": "1:1 for square posts, 4:5 for portrait posts and 9:16 for Stories and Reels."
      },
      {
        "question": "Why isn't my screen exactly 16:9?",
        "answer": "Some sizes are close but not exact, such as 1366 × 768. The tool shows the nearest common ratio and marks it as approximate."
      },
      {
        "question": "Does it need an internet connection?",
        "answer": "Only to open the page. Everything is calculated on your device, and nothing you type is sent anywhere."
      }
    ]
  },
  "svg-optimizer": {
    "name": "SVG Optimizer",
    "shortName": "SVG Optimizer",
    "tagline": "Make SVG files smaller without changing how they look, with settings that keep them scalable. Free, on your device.",
    "intro": "SVG Optimizer cleans up SVG files exported from design apps, which often carry editor data, comments, long decimals and unused definitions. It uses SVGO, the standard optimizer, with safe settings: the viewBox stays so the drawing still scales, titles stay for screen readers, and IDs aren't renamed unless you ask. See the original and optimized versions side by side with the size saved, then download the file or copy the code.",
    "seoTitle": "SVG Optimizer – Make SVG Files Smaller, Free",
    "seoDescription": "Optimize SVG files online with SVGO: remove editor data, round decimals and shrink files without changing the drawing. Free, no upload.",
    "keywords": [
      "svg optimizer",
      "optimize svg",
      "minify svg",
      "compress svg",
      "svgo online"
    ],
    "howToSteps": [
      {
        "title": "Add your SVG",
        "description": "Drop a file or paste the code."
      },
      {
        "title": "Adjust the settings",
        "description": "Choose decimals and what to keep or remove."
      },
      {
        "title": "Download or copy",
        "description": "Save the optimized SVG or copy its code."
      }
    ],
    "features": [
      {
        "title": "Powered by SVGO",
        "description": "The standard SVG optimizer, run in your browser."
      },
      {
        "title": "Safe by default",
        "description": "Keeps the viewBox, titles and IDs unless you choose otherwise."
      },
      {
        "title": "Side by side",
        "description": "Compare before and after, with the size saved."
      }
    ],
    "faqs": [
      {
        "question": "Will the optimized SVG look different?",
        "answer": "Not with the default settings. Setting decimal places to 0 can shift small details; compare the two previews."
      },
      {
        "question": "Why keep IDs?",
        "answer": "Websites and animations often target parts of an SVG by ID. Shorten them only when nothing outside the file uses them."
      },
      {
        "question": "How much smaller will it get?",
        "answer": "Files from design apps often shrink by 30–70%; hand-written or already optimized files shrink less."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. It's optimized on your device."
      }
    ]
  },
  "svg-to-pdf": {
    "name": "SVG to PDF",
    "shortName": "SVG to PDF",
    "tagline": "Convert an SVG drawing, logo or chart to a PDF that stays sharp at any zoom. Free, and it runs on your device.",
    "intro": "SVG to PDF converts an SVG into a vector PDF, so lines and text stay crisp when printed or zoomed instead of turning into pixels. Make the page the size of the drawing, or center it on an A4 or Letter page with a margin, and check the result in the preview before downloading. A few SVG effects, such as blur filters and embedded web content, can't be drawn in a PDF; the page explains what changes.",
    "seoTitle": "SVG to PDF – Vector PDF That Stays Sharp, Free",
    "seoDescription": "Convert SVG to a vector PDF online: keeps lines and text sharp, page sized to the drawing or A4/Letter. Free, no sign-up, no upload.",
    "keywords": [
      "svg to pdf",
      "convert svg to pdf",
      "svg to pdf vector",
      "logo svg to pdf",
      "svg pdf converter"
    ],
    "howToSteps": [
      {
        "title": "Add your SVG",
        "description": "Drop a file or paste the code."
      },
      {
        "title": "Choose the page",
        "description": "Drawing size, A4 or Letter, and the margin."
      },
      {
        "title": "Download",
        "description": "Check the preview and save the PDF."
      }
    ],
    "features": [
      {
        "title": "Vector output",
        "description": "Stays sharp at any zoom and print size."
      },
      {
        "title": "Page your way",
        "description": "Drawing size, A4 or Letter, with margins."
      },
      {
        "title": "Real preview",
        "description": "The preview is the PDF you download."
      }
    ],
    "faqs": [
      {
        "question": "Will the PDF be sharp when printed?",
        "answer": "Yes. Shapes and text stay as vectors, so they print crisply at any size."
      },
      {
        "question": "Why does part of my drawing look different?",
        "answer": "PDF can't draw some SVG effects, such as blur and shadow filters or embedded HTML. Simple shapes, gradients and text convert well."
      },
      {
        "question": "What about fonts?",
        "answer": "Common fonts work; unusual ones are replaced by a standard font. Convert text to outlines in your design app for an exact match."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. The PDF is made on your device."
      }
    ]
  },
  "webp-to-pdf": {
    "name": "WebP to PDF",
    "shortName": "WebP to PDF",
    "tagline": "Turn one or more WebP images into a single PDF, in the order you choose. Free, and it runs on your device.",
    "intro": "WebP to PDF combines WebP images, the format many websites and phones save, into one PDF, one image per page in the order you choose. Pages can be A4, Letter or the size of each image, with optional margins. Lossless and transparent WebP images are placed losslessly, keeping their transparency; photos are added at high quality. Nothing is uploaded.",
    "seoTitle": "WebP to PDF – Combine WebP Images Into a PDF",
    "seoDescription": "Convert WebP images to PDF online: one or many images, in your order, on A4, Letter or image-sized pages. Free, no sign-up, no upload.",
    "keywords": [
      "webp to pdf",
      "convert webp to pdf",
      "webp images to pdf",
      "combine webp to pdf",
      "webp to pdf converter"
    ],
    "howToSteps": [
      {
        "title": "Add your WebP images",
        "description": "Drop or choose one or more WebP files."
      },
      {
        "title": "Arrange the pages",
        "description": "Drag them into order and choose the page size."
      },
      {
        "title": "Download",
        "description": "Save the PDF."
      }
    ],
    "features": [
      {
        "title": "Many images, one PDF",
        "description": "One image per page, in the order you set."
      },
      {
        "title": "Quality kept",
        "description": "Lossless and transparent WebP placed losslessly."
      },
      {
        "title": "Page sizes",
        "description": "A4, Letter or each image's own size."
      }
    ],
    "faqs": [
      {
        "question": "Can I mix WebP with other formats?",
        "answer": "Yes. JPG, PNG, HEIC and TIFF images can go in the same PDF."
      },
      {
        "question": "Is transparency kept?",
        "answer": "Yes, for WebP images with transparency."
      },
      {
        "question": "Is there a limit on images?",
        "answer": "Only your device's memory; dozens of images are fine on most computers and phones."
      },
      {
        "question": "Are my images uploaded?",
        "answer": "No. The PDF is made on your device."
      }
    ]
  },
  "pdf-link-checker": {
    "name": "PDF Link Checker",
    "shortName": "Link Checker",
    "tagline": "Find every link in a PDF and check which web links are broken, moved or unreachable. Free.",
    "intro": "PDF Link Checker lists every link in a PDF: clickable web and email links, links to pages inside the document, and web addresses written in the text. It checks each web link and shows which work, which are broken (such as error 404), which have moved and where to, and which can't be reached; links to missing pages inside the PDF are flagged too. Filter to problems only and download a CSV report. Your PDF stays on your device; only the web addresses are sent to our server to check them.",
    "seoTitle": "PDF Link Checker – Find Broken Links in a PDF, Free",
    "seoDescription": "Check all links in a PDF: find broken, moved and unreachable web links and links to missing pages. CSV report. Free, your PDF isn't uploaded.",
    "keywords": [
      "pdf link checker",
      "check links in pdf",
      "broken links in pdf",
      "pdf hyperlink checker",
      "validate pdf links"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose the PDF; its links are listed."
      },
      {
        "title": "Check the web links",
        "description": "See which work, moved, broke or can't be reached."
      },
      {
        "title": "Fix and report",
        "description": "Filter to problems and download a CSV report."
      }
    ],
    "features": [
      {
        "title": "Every link found",
        "description": "Clickable links, page links and addresses written as text."
      },
      {
        "title": "Clear results",
        "description": "Works, moved, broken with the error code, or unreachable."
      },
      {
        "title": "CSV report",
        "description": "Share the list or fix links in your source document."
      }
    ],
    "faqs": [
      {
        "question": "Is my PDF uploaded?",
        "answer": "No. Links are read on your device. Only the web addresses are sent to our server, which visits each once to check it."
      },
      {
        "question": "Why does a working link show as unreachable?",
        "answer": "Some sites block automated checks or are slow to answer. Open the link to check it yourself."
      },
      {
        "question": "What does “moved” mean?",
        "answer": "The address forwards to another one. It still works, but updating it to the new address is better."
      },
      {
        "question": "Are email links checked?",
        "answer": "No. Email, phone and file links are listed but can't be checked automatically."
      }
    ]
  },
  "sharpen-image": {
    "name": "Sharpen Image",
    "shortName": "Sharpen",
    "tagline": "Make a soft photo crisper and check the result at full size before you download. Free, on your device.",
    "intro": "Sharpen Image makes edges and fine detail crisper in photos that look a little soft, from a phone camera, a resized picture or a slightly missed focus. Choose the strength, the size of the detail to bring out, and how much smooth areas such as skin and sky are protected. A side-by-side view at 100% shows exactly what changes, since sharpening can't be judged from a small preview. Only brightness is sharpened, so no colored fringes appear, and the photo keeps its format.",
    "seoTitle": "Sharpen Image Online – Fix Soft and Blurry Photos, Free",
    "seoDescription": "Sharpen a soft photo online: adjustable strength and detail size, full-size before/after view, no color fringes. Free, no upload, keeps JPG or PNG.",
    "keywords": [
      "sharpen image",
      "sharpen photo online",
      "unblur image",
      "make picture clearer",
      "image sharpener"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "Drop or choose a JPG, PNG, WebP, HEIC or other photo."
      },
      {
        "title": "Adjust and inspect",
        "description": "Set the strength and click the photo to check details at 100%."
      },
      {
        "title": "Download",
        "description": "Save it in the same format as the original."
      }
    ],
    "features": [
      {
        "title": "Full-size preview",
        "description": "Before and after at 100%, where sharpening shows."
      },
      {
        "title": "No color fringes",
        "description": "Only brightness is sharpened."
      },
      {
        "title": "Smooth areas protected",
        "description": "Skin, sky and noise can be left alone."
      }
    ],
    "faqs": [
      {
        "question": "Can it fix a very blurry photo?",
        "answer": "No tool can bring back detail that was never captured. Sharpening helps photos that are slightly soft; a badly out-of-focus or shaken photo will only look a little crisper."
      },
      {
        "question": "What settings should I use?",
        "answer": "Start with the defaults. Use a small detail size for fine things like hair and text, and raise “Protect smooth areas” if skin or sky starts to look grainy."
      },
      {
        "question": "Will the file get much bigger?",
        "answer": "A little: crisper detail takes slightly more space in a JPG. The photo keeps its format and size in pixels."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "upscale-image": {
    name: "AI Image Upscaler",
    shortName: "AI Upscale",
    tagline: "Enlarge a small or blurry picture 2x or 4x with AI that runs on your device, for sharp detail instead of blur.",
    intro: "AI Image Upscaler makes a picture bigger and sharper at the same time. Ordinary resizing only stretches the pixels, so an enlarged photo looks soft. This tool uses Real-ESRGAN, an AI model trained on real photos, to redraw edges and fine detail at the new size and to clean up blur and JPEG blocks. It runs on your device's graphics card in Chrome or Edge, on a computer or an Android phone, so your pictures are never uploaded. Choose 2x or 4x, compare any part at full size against ordinary enlarging, and download the result in the picture's own format.",
    seoTitle: "AI Image Upscaler – Upscale Photos 2x or 4x, Free",
    seoDescription: "Upscale images 2x or 4x with AI, for free. Sharper edges and detail than ordinary resizing, and no upload: it runs on your device in Chrome or Edge.",
    keywords: [
      "ai image upscaler",
      "upscale image",
      "image upscaler free",
      "enlarge image without losing quality",
      "increase image resolution",
      "upscale photo 4x",
      "make a blurry picture clearer"
    ],
    howToSteps: [
      {
        "title": "Add a picture",
        "description": "Drop a JPG, PNG, WebP, HEIC, AVIF or TIFF picture, or click to choose one. Small and blurry pictures gain the most."
      },
      {
        "title": "Choose 2x or 4x",
        "description": "4x makes the picture four times as wide and four times as tall. Results are limited to 16.7 megapixels, so larger pictures can be enlarged 2x."
      },
      {
        "title": "Check a part at full size",
        "description": "Click the picture to choose a part, and compare ordinary enlarging with the AI's version at 100%."
      },
      {
        "title": "Download",
        "description": "Click Download. The whole picture is upscaled on your graphics card, with its progress shown, and saved in its own format."
      }
    ],
    features: [
      {
        "title": "Real detail, not just bigger pixels",
        "description": "The AI redraws edges, text and texture at the new size, and removes the blur and JPEG blocks that ordinary resizing would only make bigger."
      },
      {
        "title": "Nothing is uploaded",
        "description": "The AI model (2.4 MB) downloads once and runs in your browser. Your pictures stay on your device."
      },
      {
        "title": "See it before you download",
        "description": "Compare any part of the picture at full size, ordinary enlarging beside the AI's version, before the whole picture is upscaled."
      },
      {
        "title": "Transparency is kept",
        "description": "PNG and WebP pictures with transparent areas stay transparent, with smooth edges."
      }
    ],
    faqs: [
      {
        "question": "How is this different from Resize Image?",
        "answer": "Resize Image enlarges a picture by spreading out the pixels it already has, so the result looks soft. The upscaler uses AI to add sharp, believable detail. For small enlargements of pictures that are already sharp, Resize Image is quicker."
      },
      {
        "question": "Which browsers and devices does it work on?",
        "answer": "Chrome and Edge on computers and Android phones, using the graphics card through WebGPU, which most devices from the last few years support. Safari, including on iPhone, and Firefox can't run it yet. The page tells you when your browser can't, and Resize Image works everywhere."
      },
      {
        "question": "How long does it take?",
        "answer": "It depends on the graphics card and the size of the picture. A 1 megapixel picture takes about 40 seconds on a laptop's built-in graphics and about a minute on a recent phone. After the first preview, the page shows an estimate for your device."
      },
      {
        "question": "How big can the result be?",
        "answer": "Up to 16.7 megapixels, the most a phone browser can draw in one picture. So 4x works for pictures of up to about 1 megapixel, such as 1150 × 860 pixels, and 2x for pictures of up to about 4 megapixels."
      },
      {
        "question": "Can it restore faces or detail that is missing?",
        "answer": "It sharpens what is there: edges, text, hair and texture. It doesn't rebuild faces or details that are completely missing, and very fine textures such as grass or fabric can come out a little smooth."
      },
      {
        "question": "Are my pictures uploaded?",
        "answer": "No. Only the AI model is downloaded to your browser. Your pictures are processed on your device and are not sent anywhere."
      }
    ],
  },
  "denoise-image": {
    "name": "Reduce Image Noise",
    "shortName": "Denoise",
    "tagline": "Remove grain and color speckles from night and phone photos while keeping edges sharp. Free, on your device.",
    "intro": "Reduce Image Noise cleans up the grain and colored speckles that appear in photos taken in low light or with high ISO. It measures how noisy your photo is and suggests settings to match, so clean photos are barely touched. Grain and color speckles have separate controls, and edges stay sharp while flat areas are smoothed. A side-by-side view at 100% shows the result where noise is actually visible.",
    "seoTitle": "Reduce Image Noise – Denoise Photos Online, Free",
    "seoDescription": "Remove noise and grain from photos online: automatic settings, separate grain and color controls, edges kept sharp, 100% preview. Free, no upload.",
    "keywords": [
      "reduce image noise",
      "denoise photo",
      "remove grain from photo",
      "noise reduction online",
      "night photo noise"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "The noise level is measured and settings suggested."
      },
      {
        "title": "Check at full size",
        "description": "Click the photo to compare details at 100%."
      },
      {
        "title": "Download",
        "description": "Save it in the same format as the original."
      }
    ],
    "features": [
      {
        "title": "Automatic settings",
        "description": "Suggested from the measured noise level."
      },
      {
        "title": "Grain and color separately",
        "description": "Color speckles can be removed without smoothing detail."
      },
      {
        "title": "Edges kept sharp",
        "description": "Flat areas are smoothed, edges are not."
      }
    ],
    "faqs": [
      {
        "question": "Will it make my photo look plastic?",
        "answer": "Not with the suggested settings: they are tuned so photos come out closer to a clean original, not smoother than it. Very strong settings can smooth fine texture like grass or fabric, which the 100% view shows."
      },
      {
        "question": "What causes noise?",
        "answer": "Low light. Small phone sensors and high ISO settings add grain and colored speckles, especially in shadows."
      },
      {
        "question": "Why are there two noise controls?",
        "answer": "Color speckles can be removed strongly without losing detail, while brightness grain needs a gentler touch to keep texture."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "fix-white-balance": {
    "name": "Fix White Balance",
    "shortName": "White Balance",
    "tagline": "Remove yellow, blue or green color casts from photos automatically or by picking a gray spot. Free, on your device.",
    "intro": "Fix White Balance corrects photos whose colors look off: yellow under indoor lights, blue in shade, green under some lamps. Click Auto for a quick correction, or click something in the photo that should be gray or white, such as a wall, paper or a cloud, for an exact result. Temperature, tint and saturation sliders fine-tune it, and you can hold a button to compare with the original. Corrections are made in linear light, as cameras do, so highlights don't turn colored.",
    "seoTitle": "Fix White Balance Online – Correct Color Casts, Free",
    "seoDescription": "Fix white balance online: auto correction or pick a gray spot, plus temperature, tint and saturation. Removes yellow and blue casts. Free, no upload.",
    "keywords": [
      "fix white balance",
      "color correction online",
      "remove yellow tint from photo",
      "white balance photo",
      "fix blue photo"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "Drop or choose the photo with the color cast."
      },
      {
        "title": "Correct it",
        "description": "Click Auto, or pick something that should be gray."
      },
      {
        "title": "Fine-tune and download",
        "description": "Adjust temperature, tint and saturation, then save."
      }
    ],
    "features": [
      {
        "title": "Pick a gray spot",
        "description": "The most accurate way to set neutral colors."
      },
      {
        "title": "Auto correction",
        "description": "A quick fix for everyday scenes."
      },
      {
        "title": "Natural results",
        "description": "Corrected in linear light; highlights stay clean."
      }
    ],
    "faqs": [
      {
        "question": "Why does Auto sometimes get it wrong?",
        "answer": "Automatic white balance guesses the light from the photo's colors. When one color fills the scene, such as a sunset, a green field or a red wall, the guess is off. Picking a gray or white spot is always accurate."
      },
      {
        "question": "What should I click with Pick a gray?",
        "answer": "Anything that should be neutral: white paper, a gray wall, a white shirt or a cloud. Avoid very bright spots that are pure white in the photo."
      },
      {
        "question": "Does it change the file format?",
        "answer": "No. A JPG stays a JPG at high quality, and a PNG stays a lossless PNG."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "perspective-correction": {
    "name": "Perspective Correction",
    "shortName": "Perspective",
    "tagline": "Straighten a photo of a document, whiteboard or sign taken at an angle by dragging its four corners. Free.",
    "intro": "Perspective Correction flattens anything photographed at an angle, such as a document on a desk, a whiteboard, a poster, a painting or a building sign. Drag the four corners onto the corners of the object and the tool straightens it into a clean rectangle, keeping as much detail as the photo has. Keep the shape as selected or make it A4, Letter or square. The preview updates as you move the corners.",
    "seoTitle": "Perspective Correction – Straighten Photos Online, Free",
    "seoDescription": "Fix perspective in photos online: drag four corners to straighten a document, whiteboard or sign into a flat rectangle, A4 or Letter. Free, no upload.",
    "keywords": [
      "perspective correction",
      "fix perspective photo",
      "straighten document photo",
      "keystone correction",
      "flatten photo of paper"
    ],
    "howToSteps": [
      {
        "title": "Add your photo",
        "description": "A photo taken at an angle."
      },
      {
        "title": "Drag the corners",
        "description": "Place the four handles on the object's corners."
      },
      {
        "title": "Download",
        "description": "Choose the shape and save the straightened image."
      }
    ],
    "features": [
      {
        "title": "Four-corner control",
        "description": "Drag with a mouse or finger, or move with the arrow keys."
      },
      {
        "title": "Detail kept",
        "description": "The result is as large as the selected area allows."
      },
      {
        "title": "Paper shapes",
        "description": "Keep the shape, or make it A4, Letter or square."
      }
    ],
    "faqs": [
      {
        "question": "Can it straighten a page into a PDF?",
        "answer": "Download the straightened image, then use JPG to PDF to make a PDF from one or more pages."
      },
      {
        "question": "Why does my result look stretched?",
        "answer": "Choose the right shape: “As selected” estimates it from the corners, but a page photographed at a steep angle is best set to A4 or Letter."
      },
      {
        "question": "Will it be as sharp as the original?",
        "answer": "Parts that were far from the camera have fewer pixels, so they come out a little softer. Taking the photo as straight as possible gives the best result."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "photo-collage-maker": {
    "name": "Photo Collage Maker",
    "shortName": "Collage",
    "tagline": "Combine 2 to 9 photos into a collage with ready layouts, spacing and rounded corners. Free, no sign-up.",
    "intro": "Photo Collage Maker arranges 2 to 9 photos into a collage. Pick a layout, a shape for Instagram, Stories, a widescreen post or an A4 print, and set the space between photos, the border, rounded corners and the background color. Click any photo in the collage to zoom it or choose which part shows. The collage is 2400 pixels on its longer side, sharp enough for printing, and is made entirely on your device.",
    "seoTitle": "Photo Collage Maker – Free Online, No Sign-Up",
    "seoDescription": "Make a photo collage online: 2 to 9 photos, ready layouts, square, 4:5, 9:16 and A4 sizes, spacing and rounded corners. Free, no sign-up, no upload.",
    "keywords": [
      "photo collage maker",
      "collage maker online",
      "picture collage",
      "instagram collage",
      "combine photos into one"
    ],
    "howToSteps": [
      {
        "title": "Add your photos",
        "description": "2 to 9 photos, in the order you want."
      },
      {
        "title": "Choose a layout",
        "description": "Pick the layout, shape, spacing and colors."
      },
      {
        "title": "Frame and download",
        "description": "Click a photo to adjust its framing, then save."
      }
    ],
    "features": [
      {
        "title": "Ready layouts",
        "description": "Grids and featured-photo layouts for 2 to 9 photos."
      },
      {
        "title": "Social and print sizes",
        "description": "1:1, 4:5, 9:16, 16:9 and A4."
      },
      {
        "title": "Per-photo framing",
        "description": "Zoom and move each photo within its space."
      }
    ],
    "faqs": [
      {
        "question": "How big is the collage?",
        "answer": "2400 pixels on its longer side, for example 2400 × 2400 for a square collage, enough for a 20 cm print at 300 DPI."
      },
      {
        "question": "Can I use a transparent background?",
        "answer": "Yes: choose PNG and tick Transparent."
      },
      {
        "question": "Can I change the order?",
        "answer": "Yes. Move photos up or down in the list; the first photo goes in the first space of the layout."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "duplicate-photo-finder": {
    "name": "Duplicate Photo Finder",
    "shortName": "Duplicates",
    "tagline": "Find duplicate and near-duplicate photos, including resized and recompressed copies. Free, and nothing is uploaded.",
    "intro": "Duplicate Photo Finder compares a set of photos and groups the ones that are copies of each other: identical files, re-saved copies, and resized or recompressed versions such as photos sent through a chat app. The similar setting also finds near-identical shots like bursts. In each group, the largest, least compressed copy is kept by default and you can change which ones to keep. Download the photos without duplicates as a ZIP, or a list to delete them yourself. Photos are compared on your device and never uploaded.",
    "seoTitle": "Duplicate Photo Finder – Find Similar Images Free",
    "seoDescription": "Find duplicate photos online: exact copies, resized and recompressed versions and similar shots. Keep the best copy, download a ZIP. Free, no upload.",
    "keywords": [
      "duplicate photo finder",
      "find duplicate images",
      "similar image finder",
      "remove duplicate photos",
      "duplicate picture finder"
    ],
    "howToSteps": [
      {
        "title": "Add your photos",
        "description": "Drop a folder's worth of photos at once."
      },
      {
        "title": "Review the groups",
        "description": "Check each group and choose which copies to keep."
      },
      {
        "title": "Download",
        "description": "Get the photos without duplicates as a ZIP, or the list."
      }
    ],
    "features": [
      {
        "title": "Finds real copies",
        "description": "Matches resized, recompressed and re-saved photos, not just identical files."
      },
      {
        "title": "Best copy kept",
        "description": "The largest, least compressed copy is chosen by default."
      },
      {
        "title": "Private",
        "description": "Photos are compared on your device."
      }
    ],
    "faqs": [
      {
        "question": "Can it delete my duplicates?",
        "answer": "A website can't delete files on your device. Download the photos without duplicates as a ZIP, or use the list to delete the extra copies yourself."
      },
      {
        "question": "How does it know two photos are the same?",
        "answer": "It makes a small fingerprint of what each photo looks like, so a resized or recompressed copy still matches. Identical files are matched exactly."
      },
      {
        "question": "How many photos can I check?",
        "answer": "Hundreds at a time on most computers. Each photo is shrunk to a tiny fingerprint right after it's read, so memory stays low."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "batch-rename-files": {
    "name": "Batch Rename Files",
    "shortName": "Batch Rename",
    "tagline": "Rename many files at once with numbers, dates or find and replace, and download them in a ZIP. Free, on your device.",
    "intro": "Batch Rename Files gives a whole set of files new names in one go: the photos from a trip as Holiday-001.jpg, Holiday-002.jpg and so on, scans named by the date they were made, or one word replaced in every name. Build the new name from the original name, a number, the date and time a photo was taken (read from the photo itself) and your own text, and check every new name before you download. Browsers can't rename the files on your computer, so you get renamed copies in a ZIP and your originals stay as they are. Any kind of file works, and nothing is uploaded.",
    "seoTitle": "Batch Rename Files Online – Numbers, Dates, Free",
    "seoDescription": "Rename multiple files at once: add numbers, the date a photo was taken, or find and replace text, then download a ZIP. Any file type, free, no upload.",
    "keywords": [
      "batch rename files",
      "bulk rename files online",
      "rename multiple files at once",
      "rename photos by date",
      "bulk rename photos",
      "sequential file renamer"
    ],
    "howToSteps": [
      {
        "title": "Add your files",
        "description": "Drop or choose up to 500 files of any kind: photos, scans, documents."
      },
      {
        "title": "Build the new name",
        "description": "Combine your own text with the original name, a number and the date taken, and use find and replace if you need it."
      },
      {
        "title": "Check and download",
        "description": "Every old and new name is listed side by side. Download the renamed copies in one ZIP."
      }
    ],
    "features": [
      {
        "title": "Numbers and dates",
        "description": "Numbered in the order you choose, with leading zeros, or named by the date and time each photo was taken."
      },
      {
        "title": "Find and replace",
        "description": "Change a word in every name at once, or remove it."
      },
      {
        "title": "Every name shown first",
        "description": "The full list of new names, with duplicates numbered so nothing is overwritten."
      },
      {
        "title": "Any file type",
        "description": "Photos, RAW files, PDFs, documents or music. The file ending is always kept."
      }
    ],
    "faqs": [
      {
        "question": "Why do I get a ZIP instead of renamed files?",
        "answer": "For your safety, websites can't change or rename the files on your computer or phone. You get renamed copies in a ZIP: unzip it where you want the files, and delete the originals if you no longer need them. The files themselves are copied unchanged, so photos lose no quality."
      },
      {
        "question": "How do I number files in order?",
        "answer": "Put {n} in the name, for example Holiday-{n}, and choose the first number and how many digits (3 digits gives 001, 002…). Choose whether the files are numbered in the order you added them, by name, or by the date the photos were taken."
      },
      {
        "question": "Where does the date come from?",
        "answer": "For photos, from the date and time the camera recorded in the photo (its EXIF data), in JPG, HEIC, TIFF and many RAW files. When a file has no such date, the date it was last changed is used instead."
      },
      {
        "question": "Can I rename files that aren't photos?",
        "answer": "Yes. Any kind of file works: PDFs, documents, music or videos. The date taken is only available for photos; the other placeholders work for everything. The ending (.pdf, .mp3) is always kept."
      },
      {
        "question": "What happens if two files get the same name?",
        "answer": "The later one gets a number added, for example \"Holiday (2).jpg\", so no file is lost in the ZIP. The list marks those names so you can change the pattern if you prefer."
      },
      {
        "question": "Are my files uploaded?",
        "answer": "No. The files are read and zipped in your browser and never leave your device."
      }
    ]
  },
  "pixel-art-converter": {
    "name": "Pixel Art Converter",
    "shortName": "Pixel Art",
    "tagline": "Turn a photo or drawing into pixel art with a chosen grid size, color palette and shading. Free, on your device.",
    "intro": "Pixel Art Converter turns any picture into pixel art. Choose how many pixels wide it should be, from a tiny 8-pixel icon to a detailed 256-pixel scene, and how many colors: a palette fitted to your picture, black and white, gray, or four retro greens. Flat, smooth or patterned shading changes the look. Download it with crisp, scaled-up square pixels and optional grid lines, or at 1 pixel each for games and pixel editors.",
    "seoTitle": "Pixel Art Converter – Turn Photos Into Pixel Art, Free",
    "seoDescription": "Convert a photo to pixel art online: choose the grid size, colors and shading, download crisp PNG pixel art or the 1-pixel original. Free, no upload.",
    "keywords": [
      "pixel art converter",
      "photo to pixel art",
      "image to pixel art",
      "pixelate image",
      "8 bit image converter"
    ],
    "howToSteps": [
      {
        "title": "Add your picture",
        "description": "A photo, drawing or logo."
      },
      {
        "title": "Choose size and colors",
        "description": "Set the width in pixels, the palette and the shading."
      },
      {
        "title": "Download",
        "description": "Save as PNG, scaled up or 1 pixel each."
      }
    ],
    "features": [
      {
        "title": "Fitted palettes",
        "description": "4 to 32 colors chosen from your picture."
      },
      {
        "title": "Retro shading",
        "description": "Flat, smooth or patterned dithering."
      },
      {
        "title": "Crisp output",
        "description": "Square pixels without blur, with optional grid lines."
      }
    ],
    "faqs": [
      {
        "question": "Which width should I choose?",
        "answer": "16 to 32 for icons and sprites, 64 for recognizable portraits, 128 or more for detailed scenes."
      },
      {
        "question": "What is the shading option?",
        "answer": "Smooth and Pattern mix the palette colors in small dots to suggest more shades, the way old games did. Flat uses each color as it is."
      },
      {
        "question": "Can I use it in a game?",
        "answer": "Yes. “1 pixel each” downloads the image at its true pixel size, ready for game engines and pixel editors."
      },
      {
        "question": "Is my photo uploaded?",
        "answer": "No. It's processed on your device and never leaves it."
      }
    ]
  },
  "pdf-to-grayscale": {
    "name": "PDF to Grayscale",
    "shortName": "PDF → Grayscale",
    "tagline": "Convert a color PDF to black and white for printing, with text kept sharp and selectable. Free.",
    "intro": "PDF to Grayscale turns every color in a PDF into shades of gray: text, shapes, charts and photos. It's useful to check how a document prints on a black-and-white printer, to save color ink, or when a portal asks for a grayscale file. Text stays real, selectable text and shapes stay sharp, because only the colors change, not the content. Photos are converted at full resolution with high quality.",
    "seoTitle": "PDF to Grayscale – Convert Color PDF to Black and White",
    "seoDescription": "Convert a color PDF to grayscale online: text stays sharp and selectable, photos keep full resolution. For printing and ink saving. Free.",
    "keywords": [
      "pdf to grayscale",
      "convert pdf to black and white",
      "grayscale pdf",
      "pdf to black and white online",
      "remove color from pdf"
    ],
    "howToSteps": [
      {
        "title": "Add your PDF",
        "description": "Drop or choose a PDF up to 30 MB."
      },
      {
        "title": "Convert",
        "description": "Every color becomes a shade of gray."
      },
      {
        "title": "Download",
        "description": "Save the grayscale PDF."
      }
    ],
    "features": [
      {
        "title": "Text stays text",
        "description": "Selectable and searchable, not turned into images."
      },
      {
        "title": "Full-resolution photos",
        "description": "Images are converted without being scaled down."
      },
      {
        "title": "Print-ready",
        "description": "See and print exactly what a black-and-white printer would."
      }
    ],
    "faqs": [
      {
        "question": "Will the text still be selectable?",
        "answer": "Yes. Only the colors change, so text, links and the page layout stay as they were. Fillable form fields are flattened: what is typed in them stays on the page, but they can no longer be filled in."
      },
      {
        "question": "Will my PDF get bigger?",
        "answer": "It depends. PDFs with photos or scans usually get smaller, since gray images need less data; a PDF that is mostly text can grow slightly."
      },
      {
        "question": "Can I convert a password-protected PDF?",
        "answer": "Remove the password first with Unlock PDF, then convert it."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "Yes. This tool needs our server, so the file is sent over an encrypted connection, processed, and deleted as soon as the result is sent back. It is never stored, shared or looked at. Most other tools on this site run entirely in your browser."
      }
    ]
  },
  "scan-to-pdf": {
    "name": "Scan to PDF",
    "shortName": "Scan to PDF",
    "tagline": "Turn phone photos of paper pages into a clean, straight PDF. Edges are found for you. Free, and nothing is uploaded.",
    "intro": "Scan to PDF turns photos of documents, receipts, letters or notes into a PDF that looks scanned. It finds the edges of each page, straightens pages photographed at an angle, and evens out shadows and uneven light so the paper comes out white. Choose color, grayscale or black and white, A4, Letter or the page's own shape, put the pages in order and download one PDF. If an edge isn't found, drag the corners into place. Everything happens on your device.",
    "seoTitle": "Scan to PDF – Phone Photos to a Clean PDF, Free",
    "seoDescription": "Turn photos of documents into a clean PDF online: page edges found, angles straightened, shadows removed, A4 or Letter. Free, no upload, no app.",
    "keywords": [
      "scan to pdf",
      "photo to pdf scanner",
      "scan document with phone",
      "convert photo of document to pdf",
      "online document scanner"
    ],
    "howToSteps": [
      {
        "title": "Add photos of the pages",
        "description": "Take them with your phone or choose existing photos."
      },
      {
        "title": "Check each page",
        "description": "The edges are found for you; drag a corner if needed."
      },
      {
        "title": "Download the PDF",
        "description": "Choose the look and page size, then save one PDF."
      }
    ],
    "features": [
      {
        "title": "Edges found automatically",
        "description": "Pages are found and straightened, even at an angle."
      },
      {
        "title": "Shadows removed",
        "description": "Uneven light is evened out and the paper turns white."
      },
      {
        "title": "Private",
        "description": "Pages never leave your device."
      }
    ],
    "faqs": [
      {
        "question": "Do I need an app?",
        "answer": "No. Open this page on your phone, add photos of the pages, and download the PDF."
      },
      {
        "question": "Can I search or copy the text in the PDF?",
        "answer": "Not straight away: the pages are pictures. Run the PDF through OCR PDF to add a text layer you can search and copy."
      },
      {
        "question": "Which look should I choose?",
        "answer": "Color keeps stamps, signatures and highlights. Grayscale suits most text. Black & white makes the smallest files, but can lose faint or very small text."
      },
      {
        "question": "What if the page isn't found?",
        "answer": "The whole photo is used and nothing is cut off. Drag the four corners onto the page's corners, or tap Find the edges again."
      }
    ]
  },
  "scan-cleaner": {
    "name": "Scan Cleaner",
    "shortName": "Scan Cleaner",
    "tagline": "Clean up a scan or a photo of a page: shadows evened out, paper white, text crisp. Free, on your device.",
    "intro": "Scan Cleaner makes a scanned page or a photo of a document easier to read and print. It evens out shadows, dark corners and uneven light, turns gray or yellowed paper white, and darkens the text, in color, grayscale or black and white. Photos taken at an angle can be straightened too. Hold the button to compare with the original and check the result at full size before you download.",
    "seoTitle": "Scan Cleaner – Whiten and Clean Up Scans, Free",
    "seoDescription": "Clean up scanned documents online: remove shadows, whiten gray or yellow paper, make text darker, straighten photos. Color, gray or black & white. Free.",
    "keywords": [
      "clean up scanned document",
      "whiten scan background",
      "remove shadow from document photo",
      "make scan clearer",
      "enhance scanned document"
    ],
    "howToSteps": [
      {
        "title": "Add your scan or photo",
        "description": "A scan, or a photo of a page."
      },
      {
        "title": "Choose the look",
        "description": "Color, grayscale or black and white, and how strong."
      },
      {
        "title": "Download",
        "description": "Save the cleaned page as JPG, or PNG for black and white."
      }
    ],
    "features": [
      {
        "title": "Shadows removed",
        "description": "Uneven light and dark corners are evened out."
      },
      {
        "title": "White paper",
        "description": "Gray or yellowed paper turns white; text stays dark."
      },
      {
        "title": "Straighten too",
        "description": "Photos at an angle can be straightened in one go."
      }
    ],
    "faqs": [
      {
        "question": "Will it make my text easier to read?",
        "answer": "It makes the page look cleaner and print better. Faint, blurry or very small text can't be brought back; use Grayscale rather than Black & white for those."
      },
      {
        "question": "Why is my scan's paper gray?",
        "answer": "Scanners and cameras rarely record paper as pure white. Cleaning measures the paper's own brightness across the page and turns it white."
      },
      {
        "question": "Can I clean several pages at once?",
        "answer": "Scan Cleaner works on one page at a time. For several pages in one PDF, use Scan to PDF, which cleans every page."
      },
      {
        "question": "Is my file uploaded?",
        "answer": "No. It's cleaned on your device and never leaves it."
      }
    ]
  },
  "ocr-multiple-images": {
    "name": "OCR Multiple Images",
    "shortName": "OCR Images",
    "tagline": "Extract text from many images at once, in 19 languages, and download it as one text file or a file per image. Free.",
    "intro": "OCR Multiple Images reads the text in a set of images in one go: photos of documents, screenshots, scans or receipts. Choose the language, and for photos of paper pages, have each page found and straightened first, which makes reading far more accurate when a photo was taken at an angle. Copy each text, or download everything as one text file or a ZIP with a text file per image. The reading happens on your device, so your images aren't uploaded.",
    "seoTitle": "OCR Multiple Images – Extract Text From Many Images",
    "seoDescription": "Extract text from multiple images at once with OCR: 19 languages, photos of pages straightened first, download as TXT or ZIP. Free, no upload.",
    "keywords": [
      "ocr multiple images",
      "batch ocr",
      "extract text from multiple images",
      "images to text",
      "bulk image to text"
    ],
    "howToSteps": [
      {
        "title": "Add your images",
        "description": "Photos, screenshots or scans, as many as you need."
      },
      {
        "title": "Choose the language",
        "description": "And tick the box if they are photos of paper pages."
      },
      {
        "title": "Read and download",
        "description": "Copy each text, or download one TXT or a ZIP."
      }
    ],
    "features": [
      {
        "title": "Many at once",
        "description": "Every image is read in turn, with progress shown."
      },
      {
        "title": "19 languages",
        "description": "Including Chinese, Japanese, Korean, Thai, Hindi and Russian."
      },
      {
        "title": "Straightens photos",
        "description": "Pages photographed at an angle are found and flattened before reading."
      }
    ],
    "faqs": [
      {
        "question": "How accurate is it?",
        "answer": "Clear printed text reads very well. Handwriting, very small text and blurry photos read poorly; check names, numbers and amounts before you use them."
      },
      {
        "question": "When should I tick “photos of paper pages”?",
        "answer": "When the images are photos of documents taken with a phone, especially at an angle. Leave it off for screenshots and scans, which are already flat."
      },
      {
        "question": "Can I get a searchable PDF instead?",
        "answer": "Yes: put the images into a PDF with Scan to PDF or JPG to PDF, then use OCR PDF."
      },
      {
        "question": "Are my images uploaded?",
        "answer": "No. The text is read on your device; only the language data is downloaded, once."
      }
    ]
  },
};
