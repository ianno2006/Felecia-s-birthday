# Happy Birthday, Felecia 💌

A mobile-first, single-page birthday website for **Felecia**, made with love by **Ian**. Built with plain HTML, CSS, and vanilla JavaScript — no backend, no build step.

## Folder Structure

```text
/index.html
/style.css
/script.js
/README.md
/assets/
  /music/
    fireworks.mp3
    cinderella.mp3
    stay-ready.mp3
    pink-white.mp3
    love-hate-thing.mp3
  /photos/
    first-photo-nails.jpg
    ootd-1.jpg, ootd-2.jpg, ...
    selfie-1.jpg, selfie-2.jpg, ...
  /video/
    walk-from-school.mp4
```

## 1. Adding Your Files

### Music (`/assets/music/`)
Drop your MP3 files here using these **exact filenames** (if a file is missing, the site fails silently with no errors):
- `fireworks.mp3` — Letter section (starts when she opens the envelope)
- `cinderella.mp3` — Photo album / memories section
- `stay-ready.mp3` — Fun Q&A section
- `pink-white.mp3` — Extra fun features section
- `love-hate-thing.mp3` — Closing section

### Photos (`/assets/photos/`)
- `first-photo-nails.jpg` — The first picture you ever took of her
- `ootd-1.jpg`, `ootd-2.jpg` — Outfit of the Day photos
- `selfie-1.jpg`, `selfie-2.jpg`, ... — Selfies

### Videos (`/assets/video/`)
- `walk-from-school.mp4` — Walking home from school video (MP4 H.264 works best on iPhone & Android)
- `ootd-video-1.mp4`, `ootd-video-2.mp4` — Outfit of the Day videos

## 2. Editing Your Personal Content

Open **`script.js`** and edit the **`CONFIG`** object right at the top:
- `HER_NAME` / `MY_NAME` — names shown across the site
- `MET_DATE` — date you met in `YYYY-MM-DD` format
- `LETTER_PARAGRAPHS` — the birthday letter (one string per paragraph)
- `MUSIC` — section-to-song file mapping and display titles
- `OOTD_PHOTOS` & `SELFIE_PHOTOS` — filenames and captions for the gallery
- `QUESTIONS` — 10 Q&A items (`answer` is the 0-based index of the right option)
- `REASONS` — 10 "Reasons I love you" flip cards
- `GIFTS` — coupon pool for the "Pick a gift" boxes
- `HIDDEN_HEART_MESSAGE` — secret message when she finds the hidden heart

## 3. Testing Locally & On Your Phone

- **Quick preview on your computer**: Double-click `index.html` to open it in Chrome, Edge, or Safari.
  - Note: For smooth audio/video behavior, serving over a local server is even better (e.g., `npx serve .` or VS Code Live Server).
- **Test on your phone**:
  1. On the same Wi-Fi, run a local server on your computer (`python -m http.server 8000` in this folder).
  2. Find your computer's local IP address (e.g., `192.168.1.42`).
  3. Open `http://192.168.1.42:8000` in your phone's browser.
  - Or deploy to Netlify Drop (below) and open the live HTTPS link on your phone!

## 4. Free Hosting on Netlify Drop

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this entire project folder (`Felecia Birthday`) onto the upload area.
3. Wait a few seconds — Netlify gives you a free HTTPS link you can send straight to Felecia!
4. To update later, drag and drop the updated folder again in your Netlify site's **Deploys** tab.
