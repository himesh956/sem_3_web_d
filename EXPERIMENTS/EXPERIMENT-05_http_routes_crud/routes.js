const http = require("http");

let items = [
  { id: 1, name: "Pen" },
  { id: 2, name: "Notebook" }
];
let nextId = 3;

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function readBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      callback(null, body ? JSON.parse(body) : {});
    } catch (err) {
      callback(err);
    }
  });
}

const server = http.createServer((req, res) => {
  const parts = req.url.split("/").filter(Boolean); // e.g. ["items", "1"]
  const isItems = parts[0] === "items";
  const id = parts[1] ? parseInt(parts[1]) : null;

  // GET /items  and  GET /items/:id
  if (req.method === "GET" && isItems) {
    if (id === null) return sendJson(res, 200, items);
    const item = items.find((i) => i.id === id);
    return item ? sendJson(res, 200, item) : sendJson(res, 404, { message: "Item not found" });
  }

  // POST /items
  if (req.method === "POST" && isItems && id === null) {
    return readBody(req, (err, data) => {
      if (err || !data.name) return sendJson(res, 400, { message: "Invalid body, name required" });
      const item = { id: nextId++, name: data.name };
      items.push(item);
      sendJson(res, 201, item);
    });
  }

  // PUT /items/:id
  if (req.method === "PUT" && isItems && id !== null) {
    return readBody(req, (err, data) => {
      const item = items.find((i) => i.id === id);
      if (!item) return sendJson(res, 404, { message: "Item not found" });
      if (err || !data.name) return sendJson(res, 400, { message: "Invalid body, name required" });
      item.name = data.name;
      sendJson(res, 200, item);
    });
  }

  // DELETE /items/:id
  if (req.method === "DELETE" && isItems && id !== null) {
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return sendJson(res, 404, { message: "Item not found" });
    const removed = items.splice(index, 1);
    return sendJson(res, 200, removed[0]);
  }

  sendJson(res, 404, { message: "Route not found" });
});

server.listen(4000, () => {
  console.log("Server running at http://localhost:4000/items");
});
