

## Plan: Replace SVG icons with uploaded PNG images

Replace the inline SVG icons in `FloatingChatButtons.tsx` with the uploaded PNG images.

### Changes

**1. Copy uploaded images to `src/assets/`**
- Copy `messenger.png` and `whatsapp.png` from user-uploads to `src/assets/`

**2. Update `src/components/FloatingChatButtons.tsx`**
- Remove the `MessengerIcon` and `WhatsAppIcon` SVG components
- Import the new PNG images from `@/assets/`
- Replace SVG usage with `<img>` tags using the imported images, keeping the same sizing (`w-10 h-10`) and all existing behavior (5s delay, fade-in, links, positioning)

