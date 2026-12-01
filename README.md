# Account Summary PWA

This frontend recreates the supplied account summary reference. It uses static sample balances and does not process payments, collect credentials, or connect to a bank.

For a local preview, run `python -m http.server 8000` in this folder and open http://localhost:8000.

For phone installation, serve these files via HTTPS. On iPhone, open the hosted URL in Safari and use Share → Add to Home Screen. On Android or desktop, open the browser's install menu, or use Menu → Install app when supported. Complete an initial online load to enable offline access.

Open Menu → Customize to edit sample account details, header and filter labels, the offer, and tab labels. Save changes to keep them on this browser or device.

To use your own logo, overwrite logolol.png with a square 512 × 512 PNG before hosting. The file appears in the header and serves as the main install icon. For later logo updates to a deployed build, increment the cache version in sw.js. Existing home-screen installations may need to be removed and reinstalled to refresh the icon.
