// Zero-dependency static server for Render
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = process.env.PORT || 3000;
const types = { ".html": "text/html; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf", ".css": "text/css", ".js": "text/javascript", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(root, p));
  if (!file.startsWith(root) || file.endsWith("server.js") || file.includes(`${path.sep}.`)) { res.writeHead(404); return res.end("Not found"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": path.extname(file) === ".html" ? "no-cache" : "public, max-age=3600" });
    res.end(data);
  });
}).listen(port, () => console.log(`Power Fitness running on port ${port}`));
