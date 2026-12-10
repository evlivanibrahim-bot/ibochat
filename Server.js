
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Mesaj boş olamaz."
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Sen İbrahim AI adında yardımcı, Türkçe konuşan bir yapay zekâ asistanısın.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      error: "Yapay zekâ şu anda cevap veremiyor."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Ibrahim AI sunucusu çalışıyor: " + PORT);
});
