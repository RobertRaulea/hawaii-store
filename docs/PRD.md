# Product Requirements Document (PRD)

**Project:** WoodCrafts Online Store
**Version:** 1.0 (Draft)
**Date:** 6 June 2025
**Author:** (Product Manager – Hand-Crafted E-commerce)

---

## 1. Purpose & Vision

WoodCrafts Online Store will be an elegant, secure, and performant e-commerce site where customers discover, customise, and purchase unique, handcrafted wooden products—everything from cutting boards to custom furniture accents. It must communicate craft quality, streamline checkout, and encourage repeat purchases.

---

## 2. Goals & Success Metrics

| Goal                             | KPI / Metric          | Target (12 mo. post-launch) |
| -------------------------------- | --------------------- | --------------------------- |
| Delight shoppers with premium UX | Avg. page load (LCP)  | ≤ 2 s 95th percentile       |
| Grow revenue                     | Conversion rate       | ≥ 2.5 %                     |
| Retain customers                 | Repeat-purchase rate  | ≥ 25 %                      |
| Operational efficiency           | Order processing time | ≤ 1 business day            |

---

## 3. Target Audience

**Primary:** Consumers (25–55) who value artistry, sustainability, and supporting small makers.
**Secondary:** Gift-givers seeking personalised wooden items.

Customer expectations:

* Visually rich browsing with large imagery
* Clear craftsmanship story, wood species info, sustainability credentials
* Mobile-first experience
* Fast, frictionless checkout (Apple Pay / Google Pay via Stripe)
* Transparent shipping & order tracking
* Responsive customer support (chat/email)

---

## 4. Scope

### 4.1 Core User Stories *(INVEST-compliant)*

| ID  | As a…              | I want to…                                                   | So that…                               |
| --- | ------------------ | ------------------------------------------------------------ | -------------------------------------- |
| U1  | Visitor            | Browse featured woodworking products on the homepage         | I can see what’s popular               |
| U2  | Shopper            | Filter boards by wood type, size, price on PLP               | I quickly find items that fit my needs |
| U3  | Shopper            | View PDP with zoomable photos, dimensions, care instructions | I can judge quality before buying      |
| U4  | Shopper            | Add a product with custom engraving to my cart               | I personalise my purchase              |
| U5  | Shopper            | Edit quantities or remove items in cart                      | I control my order                     |
| U6  | Shopper            | Check out securely via Stripe (card, Apple Pay, etc.)        | I purchase with confidence             |
| U7  | Shopper            | Receive email & on-site order confirmation                   | I know my order succeeded              |
| U8  | Shopper            | Track shipment status in my account                          | I know when to expect delivery         |
| U9  | Visitor            | Create an account or use guest checkout                      | I choose my preferred flow             |
| U10 | Returning customer | View past orders & reorder                                   | I repurchase favourites                |
| U11 | Visitor            | Search by keyword (e.g., “walnut coaster”)                   | I find specific products               |
| U12 | Visitor            | Contact support via form or chat widget                      | I resolve questions quickly            |
| A1  | Admin              | Add/edit/delete products with variants & stock levels        | I keep catalogue current               |
| A2  | Admin              | View & update order status                                   | I fulfil orders efficiently            |
| A3  | Admin              | View customer list & export emails                           | I run marketing campaigns              |

---

## 5. Functional Requirements

### 5.1 Information Architecture (high-level)

```
/
├─ Home
│  ├─ Category Landing (Boards, Décor, Kits…)
│  └─ Featured / Stories
├─ Products
│  ├─ PLP (category, global search results)
│  └─ PDP
├─ Cart
├─ Checkout (multi-step)
├─ Account
│  ├─ Orders
│  ├─ Profile
│  └─ Addresses / Payment Methods
└─ Help / Contact
```

---

### 5.2 Page-level Requirements

| Area                                    | Key Elements                                                                                                                                                                                                           | Acceptance Criteria                                                                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Homepage**                            | Hero banner, top categories, best-sellers carousel, brand story block, newsletter CTA                                                                                                                                  | - LCP ≤ 2 s on mobile <br>- Hero full-bleed image with overlay copy & CTA <br>- Dynamic “Staff Picks” section pulls via API |
| **PLP**                                 | Grid (3–4 cols desktop, 2 cols tablet, 1 col mobile); filter drawer (wood species, price range, dimensions, rating); sort (Newest, Price ↑/↓, Popular)                                                                 | - Filters work client-side with URL params <br>- Pagination or infinite scroll (config flag)                                |
| **PDP**                                 | 4K images w/ zoom & thumbnails, 360° viewer (future), variant selector, price, availability, add-to-cart, accordion for Details/Care/Shipping, reviews module (optional MVP+1)                                         | - Selecting variant updates SKU & price instantly <br>- “Add Engraving” opens modal text input & preview                    |
| **Cart**                                | Line items with thumbnail, title, variant, qty selector, subtotal; discount code input; shipping estimator                                                                                                             | - Updates debounce to reduce API traffic <br>- “Checkout” button disabled if cart empty                                     |
| **Checkout**                            | 3-step wizard: ① Shipping → ② Payment → ③ Review; guest or account; address book; shipping methods (flat-rate, free> \$150); Stripe Payment Element; order confirmation page & email (SendGrid)                        | - PCI SAQ-A compliance via Stripe-hosted fields <br>- Display tax & shipping before payment                                 |
| **Account**                             | Auth (email+password, Google), profile edit, saved addresses/cards via Stripe Customer Portal, order history list with detail                                                                                          | - Passwords hashed with bcrypt (Argon2 optional) <br>- Users can initiate returns (future)                                  |
| **Admin Dashboard** *(high-level spec)* | Secure /admin route (NextAuth role=admin); CRUD for products incl. variants & media upload (S3 or Cloudinary); order table with status updates & shipment tracking #; customer list; basic dashboards (revenue, units) | - MFA enforced for admin logins <br>- Activity logs stored 90 days                                                          |

---

### 5.3 Search

* **Global search bar** in header with debounced type-ahead suggestions.
* Backed by **Algolia** or **Meilisearch** (open-source); relevance tuned for title, tags, wood type.
* Search results page uses PLP component.

---

### 5.4 Responsiveness & Accessibility

* **Tailwind CSS** responsive classes; min-tap targets 48 × 48 px.
* Commit to **WCAG 2.2 AA**: semantic HTML, aria-labels on icon buttons, color-contrast ≥ 4.5:1, focus outlines.

---

### 5.5 Security

| Concern     | Measure                                                                 |
| ----------- | ----------------------------------------------------------------------- |
| Payment     | Stripe Elements → tokenised card data; SAQ-A scope                      |
| Transport   | Enforce HTTPS (HSTS, TLS 1.3)                                           |
| Data        | JWT auth tokens (httpOnly, SameSite=Lax), encrypt PII at rest (AES-256) |
| App         | OWASP Top 10 audit, rate-limit login & checkout (Redis)                 |
| GDPR / CCPA | Data export & delete endpoints                                          |

---

## 6. Non-Functional Requirements

| Category                  | Requirement                                                                                  |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| **Performance**           | ≥ 90 Google Lighthouse overall score; lazy-load images (Next.js Image component)             |
| **Scalability**           | Auto-scaling serverless (Vercel) or container cluster; decoupled services (search, payments) |
| **Reliability**           | 99.9 % monthly uptime; health checks & Sentry error monitoring                               |
| **Maintainability**       | Component library with Storybook; ESLint, Prettier, Husky pre-commit                         |
| **Analytics**             | Next.js middleware → Segment → GA4 & Mixpanel; track add-to-cart, checkout-step events       |
| **Localization (future)** | I18n framework (react-i18next); default en-US                                                |

---

## 7. Error Handling & Edge Cases

| Scenario                         | UX Behaviour                                                      | Logged?                     |
| -------------------------------- | ----------------------------------------------------------------- | --------------------------- |
| Payment declined                 | Inline error on payment step; card fields shake                   | Yes, Stripe webhook error   |
| API 500                          | Friendly error page with retry CTA                                | Yes, Sentry                 |
| Product out of stock at checkout | Show toast “Item qty updated to available stock”; cart refreshes  | Yes                         |
| Invalid coupon                   | Input highlighted red + helper text                               | No (validation client-side) |
| Network offline                  | Service worker shows “Connection lost” banner; queue cart actions | Yes (offline event)         |

---

## 8. Technology Stack

| Layer    | Tech                                                    |
| -------- | ------------------------------------------------------- |
| Frontend | **Next.js 14** (App Router), React 18, TypeScript       |
| Styling  | Tailwind CSS v3 + **shadcn/ui** primitives              |
| Backend  | Next.js API Routes or tRPC; Node 18 runtime             |
| Database | PostgreSQL (Supabase)                                   |
| Auth     | NextAuth.js (Credentials + OAuth)                       |
| Payments | **Stripe** (Payment Element, Webhooks, Customer Portal) |
| Search   | Algolia / Meilisearch                                   |
| Images   | Cloudinary (optimised delivery)                         |
| Hosting  | Vercel (global Edge network)                            |
| CI/CD    | GitHub Actions → Vercel Preview PRs                     |

---

## 9. Assumptions & Dependencies

* Stripe account is approved and supports Apple Pay / Google Pay.
* Product photography and descriptions are provided by business owner.
* Shipping handled via USPS + UPS; rates configured in Stripe Shipping Rates or calculated via Shippo API (dependency).
* Admin users limited (< 5) and agree to MFA policy.
* Initial catalogue ≤ 200 SKUs; search solution sized accordingly.

---

## 10. Out-of-Scope (MVP)

* Gift cards & store credits
* Multi-currency pricing
* Reviews & ratings (planned Release 1.1)
* B2B wholesale portal
* Returns management portal (manual via email initially)

---

## 11. Future Enhancements

* **Blog / Craft Stories** for SEO & brand storytelling
* **Subscription “Wood Kit of the Month”** (Stripe Billing)
* **Loyalty program** (points, tiers) via external service (e.g. Smile.io)
* **AR preview** of larger furniture pieces
* **Marketplace** for guest artisans to list products

---

## 12. Analytics & Monitoring

* Track funnel: sessions → PDP views → add-to-cart → checkout-start → purchase.
* Set up **Sentry** for runtime errors, **LogRocket** for session replay (PII masked).
* Uptime checks via Vercel Monitoring and Statuspage integration.

---

## 13. Compliance & Legal

* **PCI DSS** SAQ-A: no card data touches server.
* **GDPR**: Cookie consent banner, DSR process via Supabase functions.
* **ADA** (U.S.) / **WCAG 2.2** AA conformance statement.

---

## 14. Open Questions

1. What is the return window and policy for custom-engraved items?
2. Will the business ship internationally at launch?
3. Preferred carrier integration for real-time shipping rates?
4. Who will supply product photography—internal or outsourced?

---

### Appendix A – Glossary

* **PLP** – Product Listing Page
* **PDP** – Product Detail Page
* **LCP** – Largest Contentful Paint (performance metric)
* **PII** – Personally Identifiable Information

---

**End of Document**

Feel free to review and let me know what sections you’d like to expand or refine!
