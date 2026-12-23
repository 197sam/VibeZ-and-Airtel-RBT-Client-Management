# Airtel corporate client logo update

1. In your existing Supabase project, open SQL Editor and run the new supabase/airtel-client-logos.sql (after the existing airtel-clients.sql).
2. Extract this ZIP and copy the files into the existing vibez-unified root, preserving folders and replacing matching files.
3. In PowerShell at that project root, run: npm run build
4. Test: log in with Create / Edit Client permission, select an organization, choose a PNG/JPEG/WebP image (up to 5 MB), confirm its preview and save. Edit the client again, replace or remove the logo and save again.
5. Verify the homepage carousel automatically displays the saved approved logo and the name. Clients without a logo use the usual building icon. Only approved public logos should be uploaded.
6. Commit and push to GitHub, and verify the Vercel deployment.

The logo is stored as a compact browser-generated JPEG thumbnail in the existing Supabase airtel_clients row (maximum 20,000 characters / roughly 15 KB of image data). No new bucket or environment variables are needed. The public showcase endpoint returns only names and thumbnails; contact details remain protected. Existing clients remain intact. Existing moving carousel behavior is preserved. Logo changes do not change telecom demo operations.

Verification: backend mock tests and JavaScript syntax checks passed. Full production build and visual verification must be performed locally; dependency installation in the preparation environment was blocked by an unavailable cached npm dependency.
