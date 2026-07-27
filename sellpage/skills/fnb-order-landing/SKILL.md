---
name: fnb-order-landing
description: Build, revise, review, or extend the project-specific Next.js landing page for the Telegram F&B order and payment-reconciliation product. Use for website copy, brand styling, information architecture, sections, navigation, conversion CTAs, early-access forms, product mockups, SEO metadata, thank-you and legal routes, responsive behavior, or content-compliance checks in this repository.
---

# F&B Order Landing

Maintain a practical, trustworthy landing page that helps F&B owners understand
the product quickly and register for early access.

## Read the project sources

Before changing or reviewing the website, read both files completely:

- `../../brand.md` — positioning, visual identity, voice, messaging pillars,
  typography, imagery, and logo rules.
- `../../sitemap-fnb.md` — routes, section order, conversion flow, form states,
  analytics sources, SEO, scope, and mandatory content safeguards.

Treat these files as the project source of truth. Follow an explicit user
instruction when it intentionally changes them; otherwise preserve their rules.
If implementation and source documents conflict, align implementation to the
documents and report the meaningful change.

## Inspect before editing

1. Inspect the current worktree and preserve unrelated user changes.
2. Read the files directly involved in the request. For a broad site update,
   start with:
   - `app/page.tsx`
   - `app/layout.tsx`
   - `app/globals.css`
   - `app/api/early-access/route.ts`
   - `.openai/hosting.json`
3. Check the thank-you and legal routes when changing the form, footer, SEO, or
   privacy language.
4. Reuse the existing Next.js, vinext, D1, and Sites architecture. Do not
   replace the project structure without a direct requirement.

## Preserve the brand system

- Position the product as a Telegram chatbot that helps F&B shops receive
  orders, match transfers to orders, and reconcile more clearly with fewer
  manual steps.
- Use the tagline `Giảm việc tay. Tăng độ chắc.` when a primary brand line is
  needed.
- Use:
  - energy orange `#FF5A1F` for CTAs and focused emphasis;
  - charcoal `#1C1C1C` for dark surfaces and strong contrast;
  - warm off-white `#F7F5F2` for default page surfaces;
  - dark text `#2A2A2A`;
  - secondary text `#6E6E6E`;
  - beige borders `#E7E0D8`.
- Prefer Be Vietnam Pro for headings and body copy when available.
- Keep copy clear, practical, trustworthy, concise, and calm.
- Use the language of shop operators: `đơn`, `ca làm`, `ảnh biên lai`,
  `chuyển khoản`, and `chốt cuối ngày`.
- Keep one main idea and one main CTA per section.
- Prefer typography, product UI mockups, QR/order codes, and reconciliation
  states over generic stock photography.
- Use a simple `[Tên dự án]` wordmark until the user supplies a real name or
  identity.

## Follow the required information architecture

Keep the main landing page conversion sequence:

1. `#trang-chu` — navigation, positioning, primary CTA, and illustrative
   Telegram/order/dashboard preview.
2. `#van-de` — three familiar manual-work problems.
3. `#cach-hoat-dong` — four steps from order to reconciliation, including
   exception handling.
4. `#tinh-nang` — benefits for staff, owners, and accountants.
5. `#doi-tuong-su-dung` — coffee/tea, restaurants, takeaway, and chains.
6. `#demo` — illustrative Telegram → payment → dashboard storyboard.
7. `#an-toan-minh-bach` — minimum access, permissions, history, and tax limits.
8. `#dang-ky` — early-access form.
9. `#faq` — objections and product limitations.
10. `#cta-cuoi` — final early-access CTA and footer.

Maintain these routes:

- `/cam-on` — successful registration, expected contact time, return CTA, and
  `noindex`.
- `/chinh-sach-bao-mat` — collection, use, storage, retention, and user
  requests.
- `/dieu-khoan-su-dung` — early-stage status, trial limitations, tax limits,
  acceptable use, and contact.

Do not add pricing, documentation, blog, sign-in, dashboard, bank-integration,
or model-specific solution pages unless the user expands the scope.

## Maintain the conversion flow

- Make the product, audience, and main benefit understandable within about five
  seconds.
- Keep early-access CTAs visible in the header, hero, middle, model cards, final
  section, and mobile layout as appropriate.
- Send CTAs to `#dang-ky` and store a distinct source such as:
  - `hero_primary`
  - `features_midpage`
  - `solution_card_cafe`
  - `solution_card_restaurant`
  - `solution_card_takeaway`
  - `solution_card_chain`
  - `final_cta`
- Keep these required form fields:
  - full name;
  - phone or email;
  - shop/brand and business model;
  - branch count;
  - average daily orders;
  - consent to contact.
- Keep Telegram username optional.
- Preserve validation, sending, network error, duplicate, and success behavior.
- Store registrations durably in D1 and prevent duplicate normalized contacts.
- Redirect a successful submission to `/cam-on`.
- Track signup clicks, demo views, completed forms, errors, duplicates, and FAQ
  opens through the existing event mechanism.

## Apply content safeguards

- Always say `ảnh biên lai`; never replace it with `bill`.
- Mark every unfinished product visual as `Giao diện minh họa` or `Quy trình dự
  kiến`.
- Use fake data only. Never show real bank, customer, or transaction details.
- Describe mismatched content, underpayment, or overpayment as exceptions that
  require shop review.
- Say the product may aggregate, standardize, and export data to support later
  accounting or tax-preparation work.
- Never claim:
  - complete or infallible automation;
  - automatic tax filing or payment;
  - absolute security;
  - guaranteed legal compliance;
  - government or tax-authority endorsement.
- Do not present an idea-stage feature as already complete.

## Implement accessibly and responsively

- Preserve semantic landmarks, heading order, visible focus styles, native
  controls, labels, keyboard access, and reduced-motion support.
- Validate layouts at 360px, 768px, and 1440px without clipping or horizontal
  overflow.
- Keep the mobile CTA easy to reach without covering important content.
- Use sufficient text contrast on the actual background.
- Keep mockups legible but subordinate to the conversion message.

## Maintain SEO and social metadata

- Keep the home title focused on Telegram order management and payment
  reconciliation for F&B.
- Use natural phrases such as `chatbot order`, `quản lý dòng tiền quán ăn`, and
  `đối soát chuyển khoản`.
- Keep the landing page canonical at `/`.
- Keep `/cam-on` out of search indexes.
- Keep Open Graph and X metadata aligned with the current brand message.
- When `public/og.png` changes, ensure metadata uses an absolute URL derived
  from the incoming request host.

## Validate the result

After implementation:

1. Run the production build and project tests.
2. Run TypeScript checking when the build does not provide it.
3. Verify `/`, `/cam-on`, `/chinh-sach-bao-mat`,
   `/dieu-khoan-su-dung`, and `/og.png`.
4. Verify required anchors, CTA sources, form states, duplicate handling, and
   success redirect.
5. Search for prohibited or inconsistent terms, especially `bill`, unsupported
   automation claims, automatic tax claims, and unlabeled product mockups.
6. Confirm brand colors, concise copy, mobile behavior, metadata, and legal
   links.
7. If `.openai/hosting.json` exists and the user did not request local-only
   work, publish the validated version through the existing Sites project.
