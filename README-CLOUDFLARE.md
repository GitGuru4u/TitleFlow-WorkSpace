# TitleDesk Cloudflare Edition — setup guide

This edition keeps the uploaded TitleDesk interface and adds a Cloudflare Pages Functions API, D1 cloud database, employee login, server-side role checks, account management and review decisions. It is a first deployment build: configure and test it in your own Cloudflare account before entering live or confidential title data.

## Architecture
- Cloudflare Pages: serves the TitleDesk frontend.
- Pages Functions / Workers runtime: `/api/*` backend.
- Cloudflare D1: employee accounts, sessions, orders and audit events.
- No Firebase, no public self-registration, no client-side role-only security.

## Roles
- **Admin:** create/deactivate employee accounts, create/assign/delete orders, see all orders.
- **Examiner:** see and update only orders assigned to their user ID. Cannot change assignments or delete orders.
- **Reviewer:** see only orders assigned to their reviewer ID; cannot edit examiner workpaper data; can submit approve/corrections decisions and notes.

## Login security
- Email + password login.
- Passwords are salted PBKDF2-HMAC-SHA256 hashes; plaintext passwords are never stored.
- Session token is random, only its SHA-256 hash is stored in D1.
- Session cookie is HttpOnly, Secure, SameSite=Strict, and expires after 8 hours.
- Login attempts are throttled per email (8 attempts per 15 minutes).
- All protected API routes verify the session and role on the server.
- Admin-created accounts require a password change at first sign-in.
- No service key or database credential is placed in frontend code.

## 1. Create Cloudflare Pages project
1. Create/sign in to a Cloudflare account.
2. Create a Pages project. Connect your GitHub repository, or use Wrangler deploy.
3. For a GitHub-connected Pages project, set the build command to blank / none and the output directory to `.` for this plain HTML project.
4. Ensure the Functions directory and root files are included in the deployment.

## 2. Create D1 database
Install Node.js LTS, then in this project folder run:

```bash
npm install
npx wrangler login
npm run db:create
```

Copy the database ID returned by Cloudflare into `wrangler.toml`, replacing `REPLACE_WITH_D1_DATABASE_ID`.

Apply the schema:

```bash
npm run db:migrate:remote
```

For Pages Functions, ensure the D1 binding is named `DB` and points to this database in Pages > Settings > Functions > D1 database bindings (or deploy using the wrangler configuration supported by your Pages setup). Binding name must be exactly `DB`.

## 3. Configure first-admin setup secret
In Cloudflare Pages > Settings > Variables and Secrets, add a secret:

- Name: `BOOTSTRAP_SECRET`
- Value: generate a long random secret (at least 32 random characters), keep it private.

Redeploy after adding it. Open your site. The initial-admin setup panel appears only if there is no admin account. Create your admin account. After the first admin is created, the endpoint refuses further bootstrap attempts. Remove the `BOOTSTRAP_SECRET` variable from Pages settings after setup; the endpoint remains closed because an Admin now exists.

If the initial setup panel is not visible, use the login page and verify D1 binding and migration status. Do not expose the bootstrap secret in a public repository, screenshot, or chat.

## 4. Employee account creation
Sign in as Admin, choose **Team accounts**, and create Examiner / Reviewer accounts with temporary passwords of at least 12 characters. Give each employee their login details privately. They must change the temporary password on first sign-in.

## 5. Order assignment
Admin creates an order, then selects an active Examiner and Reviewer in the Assigned examiner / Assigned reviewer fields on the Order & property page. Save the order to apply assignments. The team list refreshes when you open Team accounts. The backend validates that the selected accounts exist, are active, and have the correct role. Non-admin requests cannot change assignment IDs.

## 6. Deploy
Commit the project root (including `functions/`, `migrations/`, `_routes.json`, `_headers`, `wrangler.toml`, `package.json`, and `cloud-auth.js`) to GitHub. Connect that repository to Cloudflare Pages and deploy. Alternatively:

```bash
npm run deploy
```

Confirm the Pages project has the `DB` binding and `BOOTSTRAP_SECRET` secret in its production environment.

## 7. Test before use
- Create the first Admin; sign out and sign back in.
- Create one Examiner and one Reviewer; verify first-login password change.
- Verify deactivated accounts cannot sign in and their sessions are revoked.
- Verify each role can access only its assigned orders.
- Verify Reviewer cannot edit workpaper fields and can submit a decision only for assigned review orders.
- Verify Admin can see the audit records through the API and review activity.
- Test export/import, PDF printing and backups.

## Important implementation notes / limitations
- This build provides the application login, server-side role checks, D1 order persistence, Admin employee creation/deactivation/password reset, Admin examiner/reviewer assignment selectors, and Reviewer decision API. The audit events are stored in D1 and exposed to Admins through the protected API; a dedicated visual activity dashboard is not included yet.
- Existing orders stored in browser localStorage are not automatically migrated. Export JSON backups first; a controlled import/migration feature is needed before bringing old orders into D1.
- The browser app retains local JSON backup/export for portability; cloud order saves are sent to D1 when an order is saved.
- The current reviewer action panel is a basic review workflow, not a formal title-underwriting approval system.
- No document uploads are enabled. Add R2 only after defining retention, access, and deletion rules.
- Free plan limits apply. Workers Free currently allows 100,000 requests/day and 10 ms CPU per invocation; D1 Free currently includes 5 million rows read/day, 100,000 rows written/day and 5 GB total storage. When limits are exceeded, API operations may be throttled or fail until quota reset/upgrade. Check Cloudflare's live pricing pages before production.
- Use test/sample records first. Do not use this prototype as a title plant, legal opinion, underwriting system, or issued commitment. Confirm state-specific processes and insurer-approved forms.

## Security operations
- Use a strong unique password for every account.
- Never commit secrets, API tokens, passwords, or database credentials to GitHub.
- Keep regular D1 exports/backups and test restoration.
- Restrict GitHub repository write access to trusted maintainers; a source-code compromise can alter the deployed app.
- Configure a custom domain and HTTPS through Cloudflare if desired.
