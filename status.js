module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    chatConfigured: Boolean(process.env.OPENAI_API_KEY),
    imageConfigured: Boolean(process.env.OPENAI_API_KEY),
    model3dConfigured: Boolean(process.env.MODEL3D_API_URL),
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini"
  });
};
