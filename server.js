import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/grok", (req, res) => {
  const { message } = req.body;

  res.json({
    reply: "Grok trả lời: " + message
  });
});

app.listen(3000, () => {
  console.log("Server chạy");
});
