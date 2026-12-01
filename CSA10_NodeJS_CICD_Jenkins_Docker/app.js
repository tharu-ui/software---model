const express = require("express");
const app = express();
app.get("/", (req, res) => res.send("CSA10 CI/CD sample app is running."));
app.get("/health", (req, res) => res.json({ status: "OK" }));
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`App listening on ${port}`));
}
module.exports = app;
