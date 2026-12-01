const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let notes = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.send("CSA10 Notes API is running. Use GET /notes or POST /notes.");
});

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const text = req.body.text;
  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({ error: "Note text is required." });
  }
  const note = { id: nextId++, text: text.trim() };
  notes.push(note);
  res.status(201).json(note);
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Notes API listening on port ${PORT}`));
}

module.exports = app;
