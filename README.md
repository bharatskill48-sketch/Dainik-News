# DAINIK NEWS — starter project

This is a responsive, dark-theme web app/PWA starter using the supplied DAINIK NEWS logo. English is the default language; Hindi is the second language.

## Included now
- Responsive news home screen and category navigation
- English/Hindi interface toggle
- Search, article reader and browser-local bookmarks
- Demo Admin form to add stories in the current browser
- PWA manifest, service worker and app icons
- The supplied logo in the header and splash/brand areas

## Important limitations before public launch
This is a **front-end starter**, not a complete production news platform.
- Admin stories and bookmarks currently use this browser's local storage. They do not sync to another phone or visitor.
- The Admin Panel is a demo and has **no secure login**. Do not publish sensitive/admin-only controls as-is.
- Automatic news feed, push notifications, paid subscriptions, E-Paper, Shorts, Astrology and Games need their own trusted content/API providers and backend. Those sections are visibly planned but not connected.
- For production, add Firebase Authentication + Firestore/Storage (or another secure backend), role-based admin rules, moderation, image upload, and a server-side news API proxy. Never put a private API key in public `app.js`.
- Only publish content you own or are licensed to republish. Attribute sources and verify reports before publishing.

## Publish as a website
Upload the contents of this folder to a GitHub repository. In GitHub: Settings → Pages → Deploy from a branch → select `main` and `/ (root)`. The site will be available at the GitHub Pages URL.

## Install on Android for testing
Open the deployed website in Chrome → menu (⋮) → Add to Home screen / Install app. This installs the PWA shortcut. It is not a signed APK.

## Android APK
A native APK requires an Android build environment and Capacitor/Android project setup. This folder is the web/PWA foundation; APK packaging is a separate next step and needs Android build tooling.

## Test Admin
Open the website → ☰ → Admin Panel → enter a headline and summary → Publish story. It will appear on this same browser only.
