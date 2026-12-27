export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Send a non-empty messages array." });
  }

  const { AI_BASE_URL, AI_API_KEY, AI_MODEL } = process.env;
  if (!AI_BASE_URL || !AI_API_KEY || !AI_MODEL) {
    return res.status(503).json({
      error: "AI backend not configured. Add AI_BASE_URL, AI_API_KEY, and AI_MODEL in Vercel Project Settings → Environment Variables."
    });
  }

  try {
    const endpoint = AI_BASE_URL.replace(/\/+$/, "") + "/chat/completions";
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${AI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: messages.slice(-30),
        temperature: 0.7,
        stream: false
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data.error?.message || data.message || `AI provider returned HTTP ${upstream.status}.`
      });
    }

    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "The provider returned no message content." });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("AI provider request failed:", error);
    return res.status(500).json({ error: "Server error while contacting the AI provider." });
  }
}
