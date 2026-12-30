# Prosperity Growth Partners Ltd.

Corporate website for **Prosperity Growth Partners Ltd.**, a private equity and venture capital-focused company under Prosperity Holdings Ltd. in Nepal.

## Local Development

**Prerequisites:** Node.js (LTS recommended)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run type checking and build for production:
   ```bash
   npm run lint
   npm run build
   ```
4. Run unit tests:
   ```bash
   npx tsx --test src/utils/*.test.ts
   ```

## Environment Variables

Copy `.env.example` to `.env.local` if you need to configure optional settings:

- `VITE_CONTACT_FORM_ENDPOINT` — optional endpoint for submitting the Contact form. When unset, the form validates enquiries and opens a pre-addressed email draft.
- `VITE_SITE_URL` — optional canonical site URL for SEO metadata.
