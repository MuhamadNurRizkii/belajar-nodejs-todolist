import http from "http";
import { TodolistService } from "./todolist-service.mjs";
const port = 3000;

const service = new TodolistService();

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET") {
    service.getTodoList(req, res);
  } else if (req.method === "POST") {
    service.createTodo(req, res);
  } else if (req.method === "PUT") {
    service.updateTodo(req, res);
  } else if (req.method === "DELETE") {
    service.deleteTodo(req, res);
  }
});

server.listen(port, () => {
  console.log(`Server listen on port: ${port}`);
});
