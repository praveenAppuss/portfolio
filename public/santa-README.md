# Live-Action Santa Overlay Media

To display a transparent live-action Santa cutout in the bottom-right corner of the portfolio:

1. **Recommended (transparent WebM — VP9 with alpha channel):**
   Save your background-removed video as:
   `public/santa.webm`

   Example `ffmpeg` command to convert an alpha-enabled source (ProRes 4444 or PNG sequence) to transparent VP9 WebM:
   ```bash
   ffmpeg -i santa-source.mov -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 450k -an public/santa.webm
   ```

2. **Fallback (transparent animated GIF):**
   If WebM is unavailable or fails to decode, `FestiveOverlay` automatically falls back to:
   `public/santa.gif`

3. **Disable after the holidays:**
   Set `ENABLE_FESTIVE_OVERLAY = false` in `src/App.jsx`.
