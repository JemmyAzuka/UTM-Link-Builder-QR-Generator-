# UTM Link Builder & QR Generator

A free, browser-based campaign link builder. Add the destination URL and required source and medium, then optionally include campaign, content, and term tags. Copy the finished URL or download it as text; generate and download a matching QR code as PNG.

## Live site

The published site is served from the repository's GitHub Pages deployment.

## Run locally

Requires Node.js 20 or newer.

```sh
npm start
```

Open http://localhost:3000. No install step or secrets are needed. The app builds URLs in the browser. QRCode.js is loaded from cdnjs and Google Fonts are loaded from Google Fonts.

## Hosting

The site is static and can be hosted on GitHub Pages. In the repository, open Settings → Pages and select **Deploy from a branch**, branch **main**, folder **/(root)**. Pushes to main are then published automatically.

A Railway deployment configuration is also included for users who want to run the Node server there.
