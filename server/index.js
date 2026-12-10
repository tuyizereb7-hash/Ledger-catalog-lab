const express = require("express");
const cors = require("cors");
require("dotenv").config();
console.log("API KEY EXISTS:", !!process.env.ANTHROPIC_API_KEY);



const Anthropic = require("@anthropic-ai/sdk");


const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  defaultHeaders: {
    "anthropic-workspace-id": "wrkspc_01ShSqeKen54NJ7zHyJ5jyvA",
  },
});



const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Chat Server is running");
});




app.post("/chat", async (req, res) => {
  const { message } = req.body;

  console.log("USER MESSAGE:", message);

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
  

content: `
You are Bosco AI Assistant.

Always answer the user.
Never return an empty response.
If the user asks about movies, provide movie recommendations.

User question:
${message}
`,


        },
      ],
    });

console.log("CLAUDE RESPONSE:", response.content);
console.log("FULL RESPONSE:", JSON.stringify(response, null, 2));


const answer = response.content
  .map((item) => item.text || "")
  .join("");

console.log("FINAL ANSWER:", answer);
console.log("ANSWER SENT TO FRONTEND:", answer);
res.json({
  answer: answer || "Sorry, I could not generate an answer. Please try again.",
});

  } catch (error) {
    console.error("CLAUDE ERROR:", error);

    res.status(500).json({
      answer: error.message,
    });
  }
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});