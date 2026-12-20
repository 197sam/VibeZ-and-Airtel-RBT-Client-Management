# CRBT — approved public website redesign

This is a copy-over patch for the existing VibeZ-Unified project, not a new application.
Back up your current work or commit it first. Extract this archive and copy its contents
into the folder containing package.json; replace matching files only.

## Included
- CRBT logo symbol cropped from the supplied original artwork, live-text horizontal
  lockup, page title and favicon; navy, purple, coral and orange public theme.
- All ten operator cards and existing destination URLs, unchanged.
- Services: full introduction, nine feature descriptions, twelve RBT types, benefits.
- About: corporate editorial layout, longer company profiles, proposed vision and mission,
  illustrative AI-generated hero photograph, Contact Us link.
- Krishil7 contact page, published email, phone, website, office area map, enquiry form.
- Complete English/French copy for the new public sections. Existing translation
  endpoint for other API-supported languages is included.

Airtel source files, auth files, existing operator directory data/brand assets,
package.json, vite.config.ts, vercel.json and .env are NOT replaced.
The root App.tsx keeps the existing AirtelRoutes import and /airtel/* routing.
If you customized this file separately, merge the favicon/provider/contact route
changes instead of blindly discarding your customizations.

## Run locally
npm run build
npm run dev

Open the address shown in the terminal. Check Home, Services, About, Contact Us
and the Airtel Congo-Brazzaville link.

## Language limitation
English and French work from static files. Other languages require the deployed
/api/erbt-translate endpoint and server-side GOOGLE_TRANSLATE_API_KEY.
The no-API 14-language dictionaries are a separate pending update. Plain Vite
does not run Vercel serverless functions. Do not put API keys in frontend files,
VITE_ variables, or Git.

## Publishing / remaining confirmations
The QR card describes a proposed capability, not a live scanner. Other RBT
capabilities are subject to operator integration. The enquiry form opens an
email draft rather than submitting to a backend. The map is the published
office area, not a verified street-level office pin. Confirm the proposed
vision and mission before publication. The About photograph is illustrative
and does not represent actual employees. No legal relationship between the
two company names is asserted.

The production build passed. A browser executable was unavailable in the
test environment, so visual and navigation testing in your browser is still
required. No live deployment has been changed.
