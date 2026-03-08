

## Plan: Animate Floating Chat Buttons + Use PNG Icons

### 1. Add WhatsApp and Messenger PNG images
- Add two PNG image files to `src/assets/`: a WhatsApp icon and a Messenger icon
- These will replace the generic `MessageCircle` lucide icon

### 2. Update `src/components/FloatingChatButtons.tsx`
- Replace `MessageCircle` imports with the two PNG images
- Use `<img>` tags sized ~28px for each icon
- Add a pulse/bounce animation class to each button (e.g., `animate-bounce` or a custom subtle pulse)

### 3. Add custom animation in `src/index.css`
- Add a subtle `bounce-soft` keyframe animation — a gentle up-down bounce that repeats infinitely but isn't too aggressive
- Something like: translate 0 → -6px → 0 over ~2s with infinite repeat

### Note on PNG icons
Since I cannot upload image files directly, I'll use publicly available SVG-based WhatsApp and Messenger icons rendered inline, or use well-known CDN URLs for the brand icons. Alternatively, I can create simple colored SVG components that match the official brand look. Let me check what approach works best.

**Decision:** I'll use inline SVG components for WhatsApp and Messenger brand icons (green WhatsApp logo, blue Messenger logo) to avoid external dependencies. This keeps it self-contained and matches brand colors.

### Files changed:
- `src/components/FloatingChatButtons.tsx` — replace icons with brand SVGs, add animation class
- `src/index.css` — add subtle bounce keyframe

