module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  res.status(200).json({
    app: "ARKIN AI",
    status: "online",
    chat: Boolean(process.env.OPENAI_API_KEY),
    image: Boolean(process.env.OPENAI_API_KEY),
    model3d: Boolean(process.env.MODEL3D_API_URL),
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini"
  });
};
