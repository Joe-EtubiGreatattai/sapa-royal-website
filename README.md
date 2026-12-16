# Sapa Royal website

The download page for Sapa Royal. Built with React + Vite, ready for Vercel.

## 1. Put the game files on Google Drive

1. Upload `SapaRoyal-Windows.zip` and `SapaRoyal-Mac.zip` (from the game's `builds` folder) to Google Drive.
2. Right-click each file > **Share** > under General access choose **Anyone with the link** > **Copy link**.
3. Open `src/downloads.js` and paste each link between the quotes:

```js
windows: { link: 'https://drive.google.com/file/d/XXXX/view?usp=sharing', ... },
mac:     { link: 'https://drive.google.com/file/d/YYYY/view?usp=sharing', ... },
```

The page turns these share links into direct downloads by itself. A platform with an empty
link shows "coming soon" instead of a button (Android is like that until the phone version is ready).

When you upload a new version of the game, either replace the file in Drive
(right-click > File information > Manage versions > Upload new version keeps the same link),
or paste the new link into `src/downloads.js` and redeploy.

## 2. Try it on your computer (optional)

```sh
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## 3. Put it online with Vercel

**Easiest (GitHub):**
1. Push this `website` folder to a new GitHub repository.
2. On vercel.com: **Add New > Project**, pick the repository, and click **Deploy**.
   Vercel detects Vite by itself (build command `npm run build`, output folder `dist`).
3. Every time you push a change (for example new Drive links), Vercel updates the site.

**Or from the terminal:**
```sh
npm install -g vercel
vercel        # first time: answer the questions, accept the defaults
vercel --prod # publish
```

## What's where

- `src/downloads.js` - your Google Drive links and file sizes
- `src/App.jsx` - the page content (text, install steps, controls, FAQ)
- `src/styles.css` - colours and layout
- `public/screens/` - the screenshots
- `public/badge.webp` - the Sapa Royal badge
# sapa-royal-website
