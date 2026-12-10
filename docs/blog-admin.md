# Blog and admin panel

The blog is managed from `/admin` inside this application. Articles, admin accounts and images are stored in a PostgreSQL database. When an admin clicks **Publish**, the public pages, sitemap and `llms.txt` update immediately.

## How it works

| Piece | Where |
| --- | --- |
| Public pages | `/blog`, `/blog/<slug>`, `/ar/blog`, `/ar/blog/<slug>` |
| Admin panel | `/admin` (sign in at `/admin/login`) |
| Database schema | `db/migrations/*.sql` |
| Sign-in, sessions | `src/lib/auth/` |
| Admin actions | `src/app/admin/actions.ts` |
| Images | stored in the database, served from `/media/<id>` |

There is no public sign-up. Admins are created only by running a command on the server.

## Local setup (Windows, no Docker needed)

```bash
npm install
npm run db:dev          # starts a local PostgreSQL on port 5433 (leave it running)
```

In another terminal, create `.env.local` in the project root:

```
DATABASE_URL=postgresql://wazely:wazely_local_only@localhost:5433/wazely
```

```bash
npm run db:migrate      # creates the tables
npm run admin:create    # asks for email, name, password (typed hidden)
npm run dev             # http://localhost:3000/admin
```

Local data is kept in `.local-db/` (git-ignored). `npm run db:dev` is for development only.

## Production setup (Hostinger VPS with CloudPanel)

1. **Install PostgreSQL** on the VPS (CloudPanel only manages MySQL itself): `sudo apt install postgresql`. Keep it listening on `localhost` only (the default). Do not open port 5432 in the firewall.
2. Create the database and a dedicated user:
   ```sql
   sudo -u postgres psql
   CREATE USER wazely_app WITH PASSWORD '<long random password>';
   CREATE DATABASE wazely OWNER wazely_app;
   ```
3. In the CloudPanel Node.js site, set environment variables:
   ```
   DATABASE_URL=postgresql://wazely_app:<password>@localhost:5432/wazely
   NEXT_PUBLIC_SITE_URL=https://wazely.io
   ```
4. Deploy, then on the server run once: `npm run db:migrate` and `npm run admin:create`. Run `db:migrate` again after any update that adds a file to `db/migrations/`.
5. `npm run build` and restart the app.
6. The site must be served over **HTTPS** only (CloudPanel's Let's Encrypt certificate). The session cookie is marked `Secure` and `__Host-`, so it will not work over plain HTTP. Add the HSTS header in the CloudPanel Vhost: `add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;`
7. The reverse proxy must pass the original address and host: `proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-Proto $scheme;` (CloudPanel's Node.js template does this). Sign-in throttling reads `X-Real-IP`.
8. **Backups:** schedule `pg_dump wazely | gzip > /backups/wazely-$(date +%F).sql.gz` daily and copy it off the server. This one file contains posts, images and admin accounts.

## Using the admin

- **New post:** choose language, write the title (the URL slug is suggested), a 120-160 character summary, upload a cover image with alt text, write the article, then **Publish** or **Save draft**.
- **Formatting:** the toolbar inserts Markdown. Use Heading 2 for main sections and Heading 3 for sub-sections. **Preview** shows exactly what visitors see. Raw HTML is ignored by design.
- **Images in the article:** the **Image** button uploads a JPG, PNG, WebP or GIF (up to 5 MB) and inserts it. Replace "Describe this image" with real alt text.
- **Arabic and English versions:** write each as its own post, then set **Translation of** on one of them. Visitors and Google then see the language link.
- **Schedule:** set a future *Publish date (Qatar time)* and click Publish; it goes live at that time (within 5 minutes).
- **Unpublish:** open the post and click *Unpublish (save as draft)*. **Delete** is permanent.
- **Change password** under *Account*. This signs out every other device.
- **Add another admin, or reset a forgotten password:** run `npm run admin:create` on the server (an existing email gets a new password and is signed out everywhere).

## Security measures

- Passwords hashed with scrypt (N=2^17, r=8, p=1, unique salt); minimum 12 characters; never stored or logged in plain text.
- Sign-in errors are identical for unknown emails and wrong passwords, and take the same time. After 8 failed attempts from one address or 20 for one email within 15 minutes, sign-in is refused for the rest of the window.
- Sessions: random 256-bit token in an `HttpOnly`, `Secure`, `SameSite=Lax`, `__Host-` cookie. Only a SHA-256 of it is stored, so a database leak cannot be used to hijack a session. Sessions expire after 8 hours of inactivity or 7 days in total, and end immediately on sign-out or password change.
- Every admin page, action and API route re-checks the session on the server; the layout is not the only gate.
- All database queries use bound parameters. All input is validated on the server, and the database re-checks lengths and allowed values.
- Form submissions use Next.js Server Actions (built-in Origin check) plus `SameSite` cookies. The upload endpoint also checks the Origin header.
- Uploads: image type is decided from the file's own bytes (SVG and everything else refused), 5 MB limit, served with `nosniff` and a locked-down CSP.
- Article Markdown is rendered to React elements, never raw HTML. Links allow only `https`, `http`, `mailto`, `tel` and site paths; images only from this site's uploads.
- `/admin` and `/api` responses are `no-store` and `noindex`. Site-wide `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` and `Permissions-Policy` headers are set.

## Known limits and recommended next steps

- No two-factor authentication yet. Strong unique passwords are required; adding authenticator-app (TOTP) sign-in is the next recommended hardening step.
- No Content-Security-Policy yet (the site uses inline scripts for theme and structured data; a nonce-based policy is a separate piece of work).
- All admins have the same permissions.
- Deleted or replaced images stay in the database (they are small; clean up later if needed).
- The cache refresh on publish is immediate for a single server (the current setup). Several app servers behind a load balancer would need a shared cache.

## Starter articles

`npm run blog:seed` publishes four starter articles in English and Arabic (about choosing a WhatsApp CRM, broadcast campaigns, the quotation-to-payment sales workflow, and CRM vs ERP). It is safe to run again: a post that already exists is never overwritten, so edits made in the admin are kept. The text is in `scripts/seed-data/`. The database must be UTF-8 (the default on the VPS) to store Arabic.
