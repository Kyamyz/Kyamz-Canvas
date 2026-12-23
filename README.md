# IQC Maker

IQC Maker is a browser-based chat screenshot mockup editor inspired by the supplied WhatsApp-style reference. It is a creative mockup tool; generated conversations are fictional and are not verified chat records.

## Stack
- Next.js App Router + TypeScript
- Tailwind-free custom CSS
- Lucide icons
- html-to-image for PNG export

## Development
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy
Import `Kyamyz/Kyamz-Canvas` into Vercel. Framework preset: Next.js. No environment variables are required.


## Bot API

IQC Maker exposes a PNG generation endpoint for bot integrations:

- `GET /api/iqc?text=Hello%20world&time=09%3A02`
- `POST /api/iqc` with JSON body: `{"text":"Hello world","time":"09:02"}`

The endpoint returns an `image/png` response at **864 × 1536**. The `text` field is limited to 500 characters. Time uses 24-hour `HH:mm` format.

### Optional API key

To protect the endpoint, set `IQC_API_KEY` in Vercel Project Settings → Environment Variables. When configured, requests must include:

`Authorization: Bearer YOUR_IQC_API_KEY`

If the variable is not configured, the endpoint is public. Do not expose a configured API key in browser-side code; use it only from your bot/backend.
