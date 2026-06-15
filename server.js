// Minimal HTTP server that responds to all requests with a small HTML "OK" page showing the request path.
const http = require("http");
const port = process.env.PORT || 3000;
const host = process.env.HOST || "0.0.0.0";
http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  res.end("<html><head><title>nb-preview-test</title></head><body><h1>nb-preview-test OK</h1><p>path: " + req.url + "</p></body></html>");
}).listen(port, host, () => console.log("listening on " + host + ":" + port));
