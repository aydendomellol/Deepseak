# Vercel-ready AI chat website

This is a static frontend plus a Vercel serverless function at `/api/chat`. It uses an OpenAI-compatible Chat Completions API. It does not bundle model weights or claim a particular model name is available.

## Deploy to Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Framework preset: **Other**. Build command: leave blank. Output directory: `public`.
5. Add these Environment Variables in Project Settings → Environment Variables:
   - `AI_BASE_URL` — provider's API base URL, usually ending in `/v1` (do not include `/chat/completions`)
   - `AI_API_KEY` — secret API key from your provider
   - `AI_MODEL` — exact model identifier supplied by your provider
6. Deploy. Open the generated `.vercel.app` URL.

If you change environment variables later, redeploy for the changes to take effect.

## Test locally

Install the Vercel CLI, then run `vercel dev`. Set the same environment variables in your local Vercel project or a local `.env` file.

## Security

The API key is read only by the serverless function and is never sent to browser code. Before public launch, add user authentication, rate limiting, and usage limits. Only use an API provider and model identifier you have verified with that provider.
