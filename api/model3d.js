module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const endpoint = process.env.MODEL3D_API_URL;
    const key = process.env.MODEL3D_API_KEY;

    if (!endpoint) {
      return res.status(503).json({
        error: "API generator 3D belum dipasang."
      });
    }

    const prompt = req.body?.prompt;

    if (!prompt) {
      return res.status(400).json({
        error: "Deskripsi model 3D wajib diisi."
      });
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(key ? {
          "Authorization": `Bearer ${key}`
        } : {})
      },
      body: JSON.stringify({
        prompt,
        format: "glb"
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Generator 3D gagal."
      });
    }

    return res.status(200).json({
      url: data.url,
      filename: "arkin-model.glb"
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};
