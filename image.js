module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const key = process.env.OPENAI_API_KEY;
    if (!key) return res.status(503).json({ error: "OPENAI_API_KEY belum dipasang di Vercel Environment Variables." });
    const prompt = req.body && req.body.prompt;
    if (!prompt) return res.status(400).json({ error: "Prompt gambar wajib diisi." });
    const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const upstream = await fetch(base + "/images/generations", {
      method: "POST",
      headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-image-1", prompt, size: "1024x1024", n: 1 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data.error?.message || "Generate gambar gagal." });
    const item = data.data && data.data[0];
    if (item && item.b64_json) return res.status(200).json({ image: "data:image/png;base64," + item.b64_json });
    if (item && item.url) return res.status(200).json({ image: item.url });
    return res.status(502).json({ error: "Provider tidak mengembalikan gambar." });
  } catch (e) {
    return res.status(500).json({ error: "Kesalahan API gambar: " + e.message });
  }
};
