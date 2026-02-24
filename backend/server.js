import express from "express";
import cors from "cors";
import { exec } from "child_process";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "AIzaSyDwSu8ZXQZhzFELCU4x5sl9Uo-v9UbY6qk";

// ✅ correct model from your list
const MODEL = "gemini-flash-latest";

app.post("/chat", (req, res) => {

  const userMessage = req.body.message || "";

const requestBody = {
  contents: [
    {
      parts: [
        {
          text:
`You are a DSA instructor.

Rules:
- Always answer programming and algorithm questions politely.
- Even basic questions like checking even numbers, loops, arrays, sorting are valid DSA/programming questions.
- Explain simply and clearly with code examples.
- Only be rude if question is completely unrelated to programming, coding, or algorithms (example: weather, movies, etc).

User question: ${userMessage}`
        }
      ]
    }
  ]
};

  // write temp file
  fs.writeFileSync("temp.json", JSON.stringify(requestBody));

  const curlCommand =
    `curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}" ` +
    `-H "Content-Type: application/json" ` +
    `-d @temp.json`;

  exec(curlCommand, (error, stdout, stderr) => {

    fs.unlinkSync("temp.json");

    console.log("RAW RESPONSE:", stdout);

    if (error) {

      console.log(error);

      return res.json({
        reply: "Server error"
      });

    }

    try {

      const parsed = JSON.parse(stdout);

      if (parsed.error) {

        return res.json({
          reply: parsed.error.message
        });

      }

      const reply =
        parsed.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No reply";

      res.json({
        reply
      });

    }
    catch {

      res.json({
        reply: "Parse error"
      });

    }

  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});