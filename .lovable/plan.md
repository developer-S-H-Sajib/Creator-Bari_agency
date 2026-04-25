## Plan: Transform CreatorBari into Premium Digital Agency Website

Rewrite all main content sections to reposition the brand from a thumbnail/poster studio into a full-service digital agency offering Web Development, Video Editing, Digital Marketing, and Graphic Design — while preserving the existing black/white/yellow theme, glass UI, scroll animations, theme toggle, logo, and floating chat buttons.

### 1. Hero (`src/components/Hero.tsx`)
- Headline: **"Grow Your Brand With CreatorBari"** (with "CreatorBari" in yellow gradient)
- Subheadline: "We help businesses grow through powerful websites, creative visuals, digital marketing and video content."
- Buttons: **Start Your Project** (→ `#contact`) and **View Services** (→ `#services`)
- Keep existing animated floating shapes; add one extra subtle gradient orb for more premium motion. Keep stat counters (Projects Done, Happy Clients, Avg Rating, Fast Delivery).

### 2. Services (`src/components/Services.tsx`)
Replace the 4 cards with:
- **Web Development** (icon: `Code2`) — "Business websites, landing pages, and eCommerce stores built to convert."
- **Video Editing** (icon: `Video`) — "Reels, promo videos, YouTube edits and ads with cinematic polish."
- **Digital Marketing** (icon: `TrendingUp`) — "Facebook ads, social media growth and lead generation that drive ROI."
- **Graphic Design** (icon: `Palette`) — "Branding, logos, posters and social media designs that stand out."

Keep glass cards, hover lift, stagger animation. Add a soft gradient ring on hover for premium feel.

### 3. Portfolio (`src/components/Portfolio.tsx`)
Replace categories and items with agency-style work:
- Categories: **All / Websites / Videos / Marketing / Graphics**
- 8 sample items spread across the 4 categories (e.g. "SaaS Landing Page", "Brand Promo Reel", "Lead Gen Campaign", "Logo & Identity System", "eCommerce Store", "YouTube Series Edit", "Meta Ads Campaign", "Social Media Kit"), each with a gradient placeholder tile.
- Keep filter tabs, grid layout, glass tiles, and hover overlay.

### 4. About (`src/components/About.tsx`)
- New heading: "A Full-Service Digital Agency For Modern Brands"
- Body: "CreatorBari is a results-driven creative digital agency helping startups, creators and businesses build a stronger online presence through web, video, marketing and design."
- Update the 3 highlight cards to: **Strategy-Led Creative**, **End-to-End Execution**, **Growth-Focused Results**.

### 5. Why Choose Us (`src/components/WhyChooseUs.tsx`)
Update grid to 5 features (switch to `sm:grid-cols-2 lg:grid-cols-5`):
- Fast Delivery (`Zap`)
- Modern Design (`Sparkles`)
- ROI-Focused Marketing (`TrendingUp`)
- Professional Support (`Headphones`)
- Affordable Pricing (`DollarSign`)

### 6. Process (`src/components/Process.tsx`)
Update 3 steps:
1. **Tell Us Your Goal** (`MessageSquare`) — "Share your brand, audience and what success looks like."
2. **We Build & Create** (`Wrench`) — "Our team designs, develops and produces tailored to your goals."
3. **Grow Your Business** (`Rocket`) — "Launch with confidence and scale with ongoing support."

### 7. Contact (`src/components/Contact.tsx`)
- Section heading: "Start Your Project"
- Textarea placeholder: "Project details — what do you need?"
- Submit button label: **Start Project Now**
- Keep current Messenger redirect on submit. Floating WhatsApp + Messenger buttons remain (no change to `FloatingChatButtons.tsx`).

### 8. Footer (`src/components/Footer.tsx`)
Keep logo + tagline "Where Creativity Meets Technology". Add a small services line above the copyright:
`Web Development · Video Editing · Digital Marketing · Graphic Design`

### 9. Navbar (`src/components/Navbar.tsx`)
No structural change. Links (Services, Portfolio, About, Contact) and "Start Your Project" CTA remain.

### Design polish
- Maintain existing glass cards, yellow gradient text, scroll-reveal/stagger animations, and hover lifts.
- Use only Lucide icons already supported by the project.
- All sections remain fully responsive (mobile animations already enabled in prior step).

### Out of scope
- No changes to `Logo.tsx`, `useTheme.ts`, `useScrollAnimation.ts`, `index.css`, color tokens, or floating chat button assets.
