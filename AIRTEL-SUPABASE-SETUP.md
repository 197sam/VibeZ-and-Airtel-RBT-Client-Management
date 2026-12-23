# Airtel Supabase authentication — setup guide

This patch is cumulative with the earlier Airtel frontend update. It replaces only Airtel files, adds API and SQL, and does not change CRBT pages or the map. It needs no new npm dependency.

## Supabase

1. Create a Supabase project. Keep the database password private.
2. In SQL Editor, run `supabase/airtel-auth.sql` (the SQL creates the protected profile table).
3. In Authentication configuration, disable public signups. In Authentication > Users, add the main administrator with their corporate email and a strong password; confirm the email.
4. In SQL Editor, execute the following with that same email. Replace the placeholder; do not enter a password here:

```sql
insert into public.airtel_profiles (id,name,email,role)
select id,'Airtel Administrator',email,'admin'
from auth.users
where email = 'YOUR_ADMIN_EMAIL';
```

Verify one row was inserted and the role is admin.
5. Retrieve the project URL and legacy anon/service_role keys from project settings. Keep the **service_role key on the server only**. Never add VITE_ to these keys and never commit .env.

## Local VS Code

Copy the patch files into the existing repository. Use the .env.example template to set the following values in your existing .env file. Preserve unrelated environment variables.

```dotenv
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_ANON_KEY=YOUR_LEGACY_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_LEGACY_SERVICE_ROLE_KEY
APP_ORIGIN=http://localhost:5173
```

Use exactly localhost (not 127.0.0.1) when testing with this APP_ORIGIN. Run `npm install`, then `npm run build`. In two terminals run `npm run auth:server` and `npm run dev`. Open http://localhost:5173/airtel/login.

## Vercel

Add the same first three variables in Project > Settings > Environment Variables, for Production. Set APP_ORIGIN to the exact production site URL (https, no path), e.g. https://vibez-airtel.vercel.app. If deploying to a different domain, enter that domain instead. Preview deployments need their own exact origin configuration; this intentionally rejects unexpected origins. Redeploy after environment changes.

## Checks

- Main admin can login and access User Management.
- Create a test employee with Reports only. Log out, log in as the employee, and confirm only allowed modules appear. Direct navigation to User Management must redirect.
- Disable that employee from the admin account and verify the employee is denied on the next server session check (on navigation, window focus, or within 45 seconds).
- Test Gmail Compose and verify To and CC; no email is sent automatically.
- `node --test tests/airtel-auth.test.mjs` runs mock server tests without a live Supabase project.

## Scope / limitations

Authentication and administrator account management use actual server-side Supabase authorization, with an HttpOnly SameSite cookie and no access token in localStorage. Sessions expire after up to one hour, then users must log in again. Password reset does not instantly invalidate an already issued access token; disabling the employee blocks subsequent authorization checks. Feature permissions filter the existing **demo** operations interface. The legacy operations engine still stores fictional client and RBT records in browser storage and WAV files in IndexedDB. These records are neither secure nor synchronized across devices. Do not enter real customer data until the database and storage migration is implemented with server-side permission enforcement. The homepage carousel shows locally stored client names only. No operator provisioning is connected. Existing local-only login accounts are not migrated automatically. Live Supabase/Vercel validation is required after setup.
