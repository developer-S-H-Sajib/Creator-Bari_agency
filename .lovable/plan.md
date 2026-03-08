

## Plan: Make Floating Chat Button Icons Transparent

The uploaded images are JPGs, which don't support transparency. The white background is baked into the image format.

### Fix
- Remove `rounded-full` and `overflow-hidden` from the `<a>` containers, and remove the `shadow-lg` (which visually highlights the white box)
- Instead, render the icons at a slightly larger size without circular clipping, so the white corners of the JPG are less prominent

**However**, the real fix is to use PNG images with transparent backgrounds instead of JPGs. Since I can't convert the files, I'll use well-known brand SVG icons inline (the official Messenger and WhatsApp logos) rendered as SVG components with transparent backgrounds. This gives perfect transparency without needing new image files.

### Changes
1. **`src/components/FloatingChatButtons.tsx`** — Replace `<img>` tags with inline SVG brand icons (Messenger gradient blue/purple, WhatsApp green) that have no background. Keep the bounce animation and link behavior.

