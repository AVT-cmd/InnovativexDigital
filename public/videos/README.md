# Hero Studio Video Drop-In Instructions

Innovative X Digital's homepage hero section uses a local, lightweight fallback poster (`/images/hero-poster.jpg`) plus an animated branded studio backdrop so there are **zero external stock videos** (Mixkit removed in Phase 3).

## Adding Genuine Innovative X Digital Footage

When original office, creative production, team collaboration, or client shoot footage is ready:

1. Export a muted, looping **10–15 second showreel** with these settings:
   - **Primary MP4**: `public/videos/hero-showreel.mp4`
     - Codec: H.264 (`libx264`), `yuv420p`, `faststart` moov atom at front
     - Resolution: `1920x1080` or `1280x720` (16:9)
     - Bitrate: target **1.5–2.5 Mbps**, file size ideally **under 4 MB**
     - Audio track: stripped (`-an`)
   - **Optional WebM**: `public/videos/hero-showreel.webm` (VP9/AV1, smaller footprint for Chrome/Firefox)
   - **Optional Updated Poster**: replace `public/images/hero-poster.jpg` with a clean `1600x900` frame from the showreel (`< 120 KB`).
2. Open `src/lib/hero-media.ts` and change:
   ```ts
   hasStudioVideo: false,
   ```
   to:
   ```ts
   hasStudioVideo: true,
   ```
3. Commit and redeploy. Mobile devices, reduced-motion visitors, and Data-Saver/slow-2G connections will continue to display `/images/hero-poster.jpg` automatically for fast loading and readability.
