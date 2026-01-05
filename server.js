const http = require("http");

const users = [
  { id: 1, name: "Ritik" },
  { id: 2, name: "Remo" }
];

const server = http.createServer((req, res) => {

  if (req.url === "/users") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }

});

server.listen(3000);

