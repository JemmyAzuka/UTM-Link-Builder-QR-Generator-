# UTM Link Builder & QR Generator

A free, browser-based campaign link builder. Add the destination URL and required source and medium, then optionally include campaign, content, and term tags. Copy the finished URL or download it as text; generate and download a matching QR code as PNG.

## Run locally

Requires Node.js 20 or newer. No install step or secrets are required.

```sh
npm start
```

Open http://localhost:3000. The app builds URLs in the browser. QRCode.js is loaded from cdnjs and Google Fonts are loaded from Google Fonts.

## Deploy on Railway

Deploy this repository as a Node.js service. `railway.json` sets `npm start` and the health check path. The server listens on Railway's `PORT` environment variable. Generate a Railway domain from the service's Settings → Networking, or add a custom domain there.

No environment variables need to be added manually.
