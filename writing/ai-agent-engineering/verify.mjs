import { createServer } from "node:http";
import assert from "node:assert/strict";

function review({ note }) {
  if (note == null) return { status: "missing" };
  if (typeof note !== "string") {
    throw new TypeError("Invalid note");
  }
  return { status: note.trim() ? "recorded" : "missing" };
}

const api = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.method !== "POST" || req.url !== "/review") {
    res.writeHead(404).end("{}");
    return;
  }
  try {
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) body += chunk;
    const input = JSON.parse(body);
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new TypeError("Expected an object");
    }
    res.end(JSON.stringify(review(input)));
  } catch {
    res.writeHead(400).end('{"error":"invalid_input"}');
  }
});

const cases = [
  [{ note: "No concerns" }, 200, { status: "recorded" }],
  [{}, 200, { status: "missing" }],
  [{ note: null }, 200, { status: "missing" }],
  [{ note: "  " }, 200, { status: "missing" }],
  [{ note: "Follow up" }, 200, { status: "recorded" }],
  [{ note: false }, 400, { error: "invalid_input" }],
];

api.listen(0, "127.0.0.1");
try {
  await new Promise((resolve, reject) => {
    api.once("listening", resolve);
    api.once("error", reject);
  });
  const url = "http://127.0.0.1:" + api.address().port + "/review";
  for (const [input, code, expected] of cases) {
    const body = JSON.stringify(input);
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const actual = await response.json();
    assert.equal(response.status, code);
    assert.deepEqual(actual, expected);
    console.log(body, response.status, JSON.stringify(actual));
  }
  console.log(cases.length + "/" + cases.length + " passed");
} finally {
  api.close();
}
