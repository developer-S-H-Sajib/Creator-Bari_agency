

## Plan: Update Contact Section + Add Floating Chat Buttons

### 1. Update `src/components/Contact.tsx`
- **Remove** the Quick Contact section (the right column with Messenger/WhatsApp buttons)
- **Change layout** from 2-column grid to centered single-column form (max-w-xl centered)
- **Change form submit behavior**: Instead of showing a toast, open `https://m.me/61587570915862` in a new tab so the user can send their message directly via Messenger
- Keep all three form fields (Name, Email, Project description)

### 2. Create `src/components/FloatingChatButtons.tsx`
- Fixed position bottom-right corner (`fixed bottom-6 right-6 z-50`)
- Two circular buttons stacked vertically with a small gap:
  - **Messenger** button linking to `https://m.me/61587570915862`
  - **WhatsApp** button linking to `https://wa.me/8801779754224`
- Both open in new tabs
- Style: dark background (`bg-card`) with yellow/primary accent icons, rounded-full, shadow, hover scale effect
- Use `MessageCircle` from lucide-react for both (matching existing icon usage)
- Visible on all screen sizes

### 3. Update `src/pages/Index.tsx`
- Import and render `<FloatingChatButtons />` inside the layout div

No other files or layout changes affected.

