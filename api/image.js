module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const key = process.env.OPENAI_API_KEY;

    if (!key) {
      return res.status(503).json({
        error: "API Key belum dipasang"
      });
    }

    const prompt = req.body?.prompt;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt gambar kosong"
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/images/generations",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-image-1",
          prompt: prompt,
          size: "1024x1024"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Gagal membuat gambar"
      });
    }

    return res.status(200).json({
      image: "data:image/png;base64," +
        data.data[0].b64_json
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};
