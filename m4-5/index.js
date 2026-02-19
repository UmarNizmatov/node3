//masala 4 va 5
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const server = http.createServer((req, res) => {
  if (req.url.startsWith("/teachers") && req.method === "GET") {
    const id = Number(req.url.split("/")[2]);
    let teachers = JSON.parse(
      fs.readFileSync(path.resolve("./students.json"), "utf-8"),
    );
    const url = new URL(req.url, `http://${req.headers.host}`);
    const params = Object.fromEntries(url.searchParams);
    let teacher;
    if (id) {
      teacher = teachers.find((t) => t.id === id);
      if (teacher) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(teacher));
      } else {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            message: "invalid id",
          }),
        );
      }
    } else if (params.id) {
      const id = Number(params.id);
      teacher = teachers.find((t) => t.id === id);
      if (teacher) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(teacher));
      } else {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            message: "invalid id",
          }),
        );
      }
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(teachers));
    }
  } else if (req.url === "/time" && req.method === "GET") {
    const currentTime = new Date().toLocaleTimeString();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ time: currentTime }));
  } else if (req.url.startsWith("/info") && req.method === "GET") {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const params = Object.fromEntries(url.searchParams);
    if (params.name) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: `Hello ${params.name}` }));
    } else {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Name not provided" }));
    }
  } else if (req.url === "/files" && req.method === "GET") {
    const files = fs.readdirSync(path.resolve("./data"));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ files }));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  }
});
server.listen(3000, () => console.log("Server is running on port 3000"));
