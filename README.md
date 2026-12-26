# Heal with Prana

A React and Vite website for Heal with Prana.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build. Configure your hosting provider to serve `index.html` for client-side routes.

## Enquiry storage

The booking form first saves the enquiry to Supabase, then opens a pre-filled WhatsApp message. The visitor must send the message; neither saving nor opening WhatsApp confirms an appointment or proves the message was sent. The WhatsApp number and separate call number are configured in `src/main.jsx`.

To configure a new Supabase project:

1. Run `supabase/enquiries.sql` once in the project's SQL Editor. It creates an insert-only public API policy and a daily job that deletes enquiries older than one year. Confirm that the SQL succeeds and that the `delete-expired-enquiries` cron job is present before collecting enquiries. The job runs daily, so records may remain for up to approximately an additional day.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the project URL and publishable key. These values are included in the browser bundle; never use a database password, secret key or service-role key. Restart Vite after changing them. Set the same public values as build-time variables with your hosting provider.
3. Use the Supabase dashboard to view or delete enquiries. Restrict dashboard access, enable account MFA, and review backup retention and deletion procedures: automatic deletion from the live table does not necessarily remove data from backups immediately. Protect and monitor the public insert endpoint against spam and abuse before production deployment.

The form requests agreement before saving contact details, service preferences, concerns and notes. These may include health information. Review the notice, retention, access controls and applicable privacy obligations before collecting real enquiries. A failed or interrupted save stops the WhatsApp redirect; a retry after an uncertain network failure could create a duplicate.

Run `node --test src/enquiries.test.js` to test the storage client. The supplied images are stored locally, and fonts are hosted by Google Fonts.

The health-concern directory follows the shared reference's categories and concern counts. Some names and descriptions are phrased differently to avoid implying that a wellness session treats a medical condition. Category links can be shared using their URL.
