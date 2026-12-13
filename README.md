# TitleDesk Workspace

A static GitHub Pages title-search workpaper application. Includes dashboard, multi-order browser storage, order status/assignment, document typing register, Schedule A, Schedule B-I, Schedule B-II, commitment preview, JSON backup/restore, CSV export, and same-browser live preview in a separate tab.

## Deploy to GitHub Pages
1. Download and extract this project ZIP.
2. Open the repository used by your current GitHub Pages site.
3. Replace `index.html`, `styles.css`, `app.js`, and `README.md` in the published root with these files.
4. Commit the changes to the branch/folder configured in Settings → Pages.
5. Wait for the Pages deployment, then hard-refresh the website (Ctrl+Shift+R).

## Data and collaboration limitations
- Orders are stored in the browser's localStorage on the device/browser where they are created. Export JSON backups regularly. Clearing browser data can remove local orders.
- The Live Preview button opens a second tab and streams updates from the originating tab in the same browser. It is not cross-device or cross-location cloud collaboration. Multi-user, cross-device sync requires a configured backend (such as Firebase or Supabase), authentication, and access rules; no backend credentials or secure cloud project were supplied, so this build does not claim to provide that feature.
- This is a workpaper prototype, not a title plant, public-records search, underwriting system, legal opinion, issued commitment, or policy. Verify all source data and approved language.

## Browser compatibility
Modern Chrome, Edge, Firefox, and Safari. Bootstrap Icons are loaded from jsDelivr for interface icons; the core layout and functionality use local HTML/CSS/JavaScript.
