# ERBT update with QR content discovery and full Services literature

This is a patch, not a complete project. Copy the contents of the ZIP into the
existing directory containing package.json, src/, public/, server/, api/ (if
already created) and vercel.json. Replace matching files only; do not delete
the existing folders. Commit or back up the current project first.

## Services update
Includes concept and scope from Slide 2, nine key features (eight from Slide 3 plus QR Code Scan for Content Discovery) and all twelve types from Slide 4. The QR feature is literature with an icon, not a functional scanner.

## Files included
- src/App.tsx (public contact route, translated public pages, ERBT favicon)
- index.html (ERBT page title)
- public/erbt-favicon.png
- src/modules/vibez/components/vibez-site.tsx
- src/modules/vibez/styles.css
- src/modules/vibez/pages/{index,about,services,service-detail,contact}.tsx
- src/modules/vibez/data/enterprise.ts
- src/modules/vibez/i18n/Language.tsx and public-copy.json
- api/erbt-translate.js

No Airtel module, CCM engine, existing auth endpoint, package.json, Vite config,
vercel.json or .env file is replaced. The existing service directory data and
logos are reused unchanged. If your current root App.tsx has diverged from
the original unified project, merge the route/provider/favicon changes rather
than copying it blindly. The named AirtelRoutes import is retained.

## Local development
Run npm run build, then npm run dev.
English and French translations work locally without an API key.
Other language options are listed but disabled until the translation provider
returns them as supported. Plain Vite does not host Vercel API functions;
use Vercel dev (with its project env) or the deployed Vercel site to test the
additional languages.

## Enable extra languages on Vercel
1. In Google Cloud Console, select a project with billing configured and enable
   Cloud Translation API. Create a new API key restricted to Cloud Translation API.
   Keep the key private. Configure appropriate API quotas to control spending;
   translation is usage-based and may incur costs.
2. Vercel > existing project > Settings > Environment Variables: add
   GOOGLE_TRANSLATE_API_KEY, value the new API key, environment Production
   (also Preview/Development if you need those environments). Do not use a VITE_
   prefix on the secret. Do not replace any Google OAuth environment variables.
3. Deploy the updated code (or redeploy after adding the variable).
4. Check /api/erbt-translate on the deployment; expect configured:true and a
   list of available provider languages. The 14 preferred languages appear first;
   the rest of the provider's returned languages follow. If a provider does not
   return a requested language, that option stays disabled.
5. The API accepts a language code only, translates a fixed public-copy
   dictionary, caches completed results, and never reads Airtel account or client
   data. The Airtel workspace still uses its existing language and auth systems.

Preferred order: English, French, Arabic, Portuguese, Swahili, Amharic,
Afrikaans, Zulu, Somali, Hausa, Yoruba, Igbo, Lingala, Nigerian Pidgin.
The extra languages depend on current Cloud Translation support; automatic
translations should be reviewed by native speakers for corporate use.
Translation API caching and fixed-copy restrictions reduce abuse but do not
guarantee zero charges. Enforce Google Cloud quotas and monitor usage.

## Optional operator-independent corporate contact details
On Vercel, set these public Vite variables with the verified corporate details:
VITE_ERBT_CONTACT_EMAIL
VITE_ERBT_CONTACT_PHONE
VITE_ERBT_CONTACT_ADDRESS
Redeploy after changes. Until provided, the contact page labels those fields as
not yet configured. The Airtel Congo-Brazzaville contact link points to
/airtel/contact. Do not use confidential information in these public variables.

If Airtel's existing PageLayout.tsx has a "Back to VibeZ" label, change only that
visible label to "Back to ERBT"; do not change its href="/" or other functionality.

## Deploy
git status
git add index.html src/App.tsx src/modules/vibez public/erbt-favicon.png api/erbt-translate.js
git commit -m "Update ERBT corporate branding and multilingual services"
git push origin main

Check Vercel deployment is Ready; open the existing production URL. Verify
Home, Services, About, Contact Us, language selection, and the Airtel
Congo-Brazzaville tile. No existing OAuth settings are required to be changed.

Validation: TypeScript + Vite build passed; API tests passed with a mocked
translation provider; source checks verified all 10 operators, unchanged Airtel
destination, and every literal translation key. Real Cloud Translation requests
and browser interactions are not verified because no production translation
key or browser runtime is available.
