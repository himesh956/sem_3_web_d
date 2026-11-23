const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const method = req.method;
  const path = req.url.split("?")[0];

  // GET /  -> plain text greeting, 200
  if (method === "GET" && path === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache"
    });
    res.end("Hello! Welcome to my Node.js HTTP server.");
    return;
  }

  // GET /about -> simple HTML page with custom headers, 200
  if (method === "GET" && path === "/about") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("X-Powered-By", "Node.js");
    res.setHeader("X-Author", "Himesh");
    res.statusCode = 200;
    res.end(
      "<!DOCTYPE html>" +
      "<html><head><title>About</title></head>" +
      "<body>" +
      "<h1>About This Server</h1>" +
      "<p>This page is served by a Node.js HTTP server built with http.createServer().</p>" +
      "</body></html>"
    );
    return;
  }

  // GET /info -> server and request metadata as JSON, 200
  if (method === "GET" && path === "/info") {
    const info = {
      server: {
        name: "Node.js HTTP Server",
        nodeVersion: process.version,
        platform: process.platform,
        port: PORT,
        uptimeSeconds: Math.floor(process.uptime())
      },
      request: {
        method: req.method,
        url: req.url,
        httpVersion: req.httpVersion,
        host: req.headers.host,
        userAgent: req.headers["user-agent"]
      }
    };
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    res.end(JSON.stringify(info, null, 2));
    return;
  }

  // ANY other route -> 404 Not Found with error message
  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify({
    error: "404 Not Found",
    message: "The route " + method + " " + path + " does not exist on this server."
  }));
});

server.listen(PORT, () => {
  console.log("Server is running at http://localhost:" + PORT);
  console.log("Port: " + PORT);
});
