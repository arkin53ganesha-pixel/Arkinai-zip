module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const endpoint = process.env.MODEL3D_API_URL;
    if (!endpoint) return res.status(503).json({ error: "Generator 3D belum dihubungkan. Isi MODEL3D_API_URL dan MODEL3D_API_KEY di Vercel." });
    const headers = { "Content-Type": "application/json" };
    if (process.env.MODEL3D_API_KEY) headers.Authorization = "Bearer " + process.env.MODEL3D_API_KEY;
    const upstream = await fetch(endpoint, {
      method: "POST", headers,
      body: JSON.stringify({ prompt: req.body && req.body.prompt, format: "glb" })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data.error || "Generate 3D gagal." });
    if (data.url) return res.status(200).json({ url: data.url, filename: "arkin-model.glb" });
    return res.status(502).json({ error: "Provider harus mengembalikan URL file GLB." });
  } catch (e) {
    return res.status(500).json({ error: "Kesalahan API 3D: " + e.message });
  }
};
