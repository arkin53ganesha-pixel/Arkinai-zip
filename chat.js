module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const key = process.env.OPENAI_API_KEY;
    if (!key) return res.status(503).json({ error: "OPENAI_API_KEY belum dipasang di Vercel > Settings > Environment Variables." });
    const messages = req.body && req.body.messages;
    if (!Array.isArray(messages)) return res.status(400).json({ error: "Format messages tidak valid." });
    const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const upstream = await fetch(base + "/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        messages: [{ role: "system", content: "Kamu adalah Arkin AI, asisten programmer khusus HTML, CSS, JavaScript, website, game, dan debugging. Berikan kode yang aman dan lengkap." }, ...messages],
        temperature: 0.4
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data.error?.message || "Layanan AI gagal." });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || "AI tidak memberikan jawaban." });
  } catch (e) {
    return res.status(500).json({ error: "Kesalahan API chat: " + e.message });
  }
};
