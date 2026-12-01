const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("./app");
const http = require("node:http");

test("GET /notes returns an array", async () => {
  const server = app.listen(0);
  try {
    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/notes`);
    assert.equal(response.status, 200);
    assert.ok(Array.isArray(await response.json()));
  } finally {
    server.close();
  }
});

test("POST /notes rejects empty text", async () => {
  const server = app.listen(0);
  try {
    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "   " })
    });
    assert.equal(response.status, 400);
  } finally {
    server.close();
  }
});
