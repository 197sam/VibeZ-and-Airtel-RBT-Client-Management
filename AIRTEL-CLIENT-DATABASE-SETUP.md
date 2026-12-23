# Airtel client database and carousel update

Apply after the earlier Airtel Supabase authentication patch. The same Supabase project, login, API URL, environment variables and Vercel project are used. CRBT pages are unchanged.

1. Extract the update ZIP into the existing vibez-unified repository (allow replacement).
2. In Supabase SQL Editor run the entire new `supabase/airtel-clients.sql` file. Do not rerun or delete the existing airtel_profiles table.
3. Stop and restart `npm run auth:server` and `npm run dev` in separate terminals. Run `npm run build`.
4. Log in as administrator, create a test corporate client, and check Table Editor > airtel_clients.
5. Open Airtel homepage in a separate browser. The client name appears; the carousel advances every 3 seconds when two or more clients exist. It reloads names every 15 seconds and on navigation/focus. Edit a client's name and then delete the test record to check both updates.
6. The public carousel discloses every saved company's name as requested, not contact details or tariffs. Only add names approved for public display.
7. Previously saved browser-only records are preserved; administrator may select Review old browser clients in Create/Edit RBT Client, review a non-demo record, and save individually. Sample demo clients are not uploaded. Do not re-add a migrated record.
8. Server auth checks create/edit, delete and section permissions. Local client records are not used as a fallback if the database is unavailable.
9. Audio, subscriber activation/deactivation and reporting activity still use the local demo engine, NOT live telecom or a shared production data store. This is not a complete production RBT backend. 
10. After testing locally, commit the changed files, push to GitHub, and redeploy in Vercel. For deployment the existing Supabase keys must be configured as server-only environment variables and APP_ORIGIN must equal the exact production origin.

Tests: `node --test tests/airtel-auth.test.mjs tests/airtel-clients.test.mjs`.
