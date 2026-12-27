# Connect Hugging Face to your Vercel website

The included `/api/chat` function already supports an OpenAI-compatible chat-completions API.

## Vercel environment variables

In Vercel → your project → Settings → Environment Variables, add:

- `AI_BASE_URL` = `https://router.huggingface.co/v1`
- `AI_API_KEY` = your Hugging Face User Access Token (create one at https://huggingface.co/settings/tokens; grant the permissions required by the provider)
- `AI_MODEL` = the exact model/provider identifier shown by Hugging Face for the model you choose

Redeploy after saving the variables.

## Important model note

Do not assume that a model name found in a post or third-party upload is available through Hugging Face Inference Providers. Open the model page and check that it has an available inference provider/deployment and that your account can access it. Some gated models require you to request access and accept the model's terms.

The name “DeepSeek V4.1 Flash Uncensored” has not been verified here as an official DeepSeek release or a currently hosted Hugging Face model. Use the exact repository/model identifier and provider route shown on its Hugging Face page. If the model page only offers downloadable weights, it will not work with this hosted API configuration by itself; you would need to host the model on suitable GPU infrastructure or use a compatible inference endpoint.

## Keep your token private

Never put the Hugging Face token in `public/app.js`, `public/index.html`, or any other browser-side file. Only store it as the `AI_API_KEY` environment variable in Vercel.
