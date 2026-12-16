// ─────────────────────────────────────────────────────────────
//  PUT YOUR GOOGLE DRIVE LINKS HERE
// ─────────────────────────────────────────────────────────────
// 1. Upload SapaRoyal-Windows.zip and SapaRoyal-Mac.zip (from the game's
//    "builds" folder) to Google Drive.
// 2. For each file: right-click > Share > General access: "Anyone with the link".
// 3. Click "Copy link" and paste it between the quotes below.
//    Normal share links like https://drive.google.com/file/d/XXXX/view?usp=sharing
//    are fine; the page turns them into direct download links by itself.
// 4. Leave a link empty ("") and that button shows "Coming soon" instead.

export const DOWNLOADS = {
  windows: {
    link: 'https://drive.google.com/file/d/1cWB7eY54GChl2DguwPXn47SnDdzQgJsm/view?usp=sharing',
    size: '77 MB',
    version: '1.0',
  },
  mac: {
    link: 'https://drive.google.com/file/d/1EHcC8Fh0OqdN3qKLZVvr4ZPjWd5c1nkK/view?usp=sharing',
    size: '101 MB',
    version: '1.0',
  },
  android: {
    link: '', // add the APK link here once the phone version is ready
    size: '',
    version: '',
  },
}

// Turns a Google Drive share link into a link that starts the download straight away.
export function directLink(link) {
  if (!link) return ''
  const m = link.match(/\/file\/d\/([^/]+)/) || link.match(/[?&]id=([^&]+)/)
  return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : link
}
