import http from "http";
import { TodolistService } from "./todolist-service.mjs";
const port = 3000;

const service = new TodolistService();

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET") {
    service.getTodoList(req, res);
  }
});

server.listen(port, () => {
  console.log(`Server listen on port: ${port}`);
});
