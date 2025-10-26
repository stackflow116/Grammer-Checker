import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import fetch from "node-fetch"; // npm install node-fetch

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// === Replace with your own key  ===
const API_KEY = process.env.HUGGINGFACE_API_KEY;
const API_URL = "https://www.google.com/url?q=https%3A%2F%2Fhuggingface.co%2Fabdulmatinomotoso%2FEnglish_Grammar_Checker";

app.post("/api/check-grammar", async (req, res) => {
  const { inputs } = req.body;
  if (!inputs) return res.status(400).json({ error: "No text provided." });

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs }),
    });

    const result = await response.json();

    // Some HuggingFace text models return an array like [{ generated_text: "..." }]
    const corrected = Array.isArray(result)
      ? result[0]?.generated_text || inputs
      : result.generated_text || inputs;

    res.json({
      message: "Grammar checked successfully!",
      correctedText: corrected,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to contact AI API." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
