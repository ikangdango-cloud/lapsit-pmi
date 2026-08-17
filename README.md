# Generator Lapsit PMI — Vercel + KoboToolbox

## Environment Variables Vercel

Set these in Vercel Project Settings → Environment Variables:

- `KOBO_API_TOKEN` = API Key Kobo (jangan commit ke GitHub)
- `KOBO_ASSET_UID` = `aSafcnzt82zyUL8gUZ9pcy`
- `KOBO_BASE_URL` = `https://kf.kobotoolbox.org`

## Deploy

1. Upload the contents of this folder to a new GitHub repository.
2. Import the repository into Vercel.
3. Add the three Environment Variables above.
4. Redeploy.
5. Open the Vercel URL and click **Ambil Data Lapsit Awal**.

The browser talks to `/api/kobo`; the serverless function talks to Kobo, so the Kobo API token is not exposed in the page.
