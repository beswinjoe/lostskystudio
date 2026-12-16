# LostSky Studio
Run `npm ci`, then `npm run dev`. Build with `npm run build` and serve with `npm start`.

## Private form delivery
Set these server-only variables in .env.local for development and separately in your hosting project's environment settings for production. Restart or redeploy after saving.

- STUDIO_INBOX — destination email address.
- SMTP_USER — full email address of the authorized sending account.
- SMTP_PASS — SMTP credential for that account. For Gmail use an app password, never your regular account password.
- SMTP_HOST and SMTP_PORT default to smtp.gmail.com and 465. Port 587 requires STARTTLS.

Never prefix these names with NEXT_PUBLIC_ or commit credentials. The archive excludes .env.local. The forms return an error when sending is unavailable and do not save submissions in a database. After connecting mail, submit both forms and verify receipt and reply addresses. The in-memory rate limit is per server instance. For public traffic configure a shared limit at the hosting layer.

The 404 game placeholders are intentional. The wordmark is adapted from the supplied studio artwork.
