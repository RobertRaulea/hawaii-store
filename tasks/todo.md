# Todo: Add Hawaii Logo to App

## Plan
1. [x] Copy hawaii-logo.svg to public directory
2. [x] Update header component to use the new logo  
3. [x] Make logo bigger in header
4. [x] Remove text next to logo in header
5. [x] Update footer with the logo

## Review
- Successfully added Hawaii logo to both header and footer components
- Made the logo larger (48x48px in header, 40x40px in footer) for better visibility
- Removed the "Hawaii Woodworks" text from header to create a cleaner design
- Maintained text branding in footer for completeness
- Logo is now properly imported using Next.js Image component for optimization

## Implementation Notes
- Logo will replace the current placeholder logo in the header
- Using SVG format for scalability and crisp rendering
- Logo will be placed in /public directory following Next.js conventions

---

# Todo: Integrate Unsplash Photos via API

## Phase 1: Product Images

- [ ] **Setup Unsplash API Access:**
    - [x] User has obtained an Unsplash API Key.
    - [x] User has added Unsplash API Key to project environment variables (`.env.local` as `UNSPLASH_ACCESS_KEY`).
    - [x] Ensured `.env.local` is in [.gitignore](cci:7://file:///Users/daniel.ursu/Work/woodcrafts-store/.gitignore:0:0-0:0).
- [ ] **Install Unsplash Client Library:**
    - [ ] Add `unsplash-js` package via `pnpm add unsplash-js`.
- [ ] **Create Unsplash Service:**
    - [ ] Create `lib/unsplash.ts` to handle API calls.
    - [ ] Implement function to search photos (e.g., by product name or relevant keywords like 'woodcraft', 'handcrafted wood').
    - [ ] Handle API errors and provide clear return types.
    - [ ] Include Unsplash API attribution requirements (linking to photographer and Unsplash).
- [ ] **Integrate into Product Components:**
    - [ ] Identify relevant product components/pages (e.g., in `/app/products/`, `/components/product-card.tsx`, `/app/products/[id]/page.tsx`).
    - [ ] Fetch and display images, using product names or keywords as search queries.
    - [ ] Implement loading states (e.g., using a skeleton loader or placeholder).
    - [ ] Implement fallback images or messages if no image is found or an error occurs.
    - [ ] Ensure Unsplash attribution is displayed as per their guidelines (e.g., \"Photo by [Photographer] on [Unsplash]\").
- [ ] **Testing:**
    - [ ] Test image loading for various products/keywords.
    - [ ] Test error scenarios (API key issues, network errors, no images found).
    - [ ] Verify attribution links work correctly.
- [ ] **Review:**
    - [ ] Summary of changes made.
    - [ ] Any challenges encountered or future considerations.