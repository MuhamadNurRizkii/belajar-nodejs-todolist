export class TodolistService {
  todolist = ["Muhamad", "Nur", "Rizki"];

  getJsonTodolist() {
    return JSON.stringify({
      code: 200,
      status: "OK",
      data: this.todolist.map((todo, index) => {
        return {
          id: index,
          todo,
        };
      }),
    });
  }

  getTodoList(req, res) {
    res.write(this.getJsonTodolist());
    res.end();
  }
}
