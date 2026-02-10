require("dotenv").config();
const express = require("express");
const agentReply = require("./agent");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  try {
    const reply = await agentReply(req.body.message);
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.send("Error occurred");
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
