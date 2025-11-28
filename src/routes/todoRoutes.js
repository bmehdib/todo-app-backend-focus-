import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";
const router = express.Router();
router.get("/", (req, res) => {
  const getTodos = db.prepare("SELECT * FROM todos WHERE user_id = ?");
  const todos = getTodos.all(req.userId);
  res.json(todos);
});
router.post("/", (req, res) => {
  const { task } = req.body;
  const addTodo = db.prepare(`INSERT INTO todos (user_id,task) VALUES(?,?)`);
  const result = addTodo.run(req.userId, task);
  console.log(addTodo.userId);
  res.json({ id: result.lastInsertRowid, task, completed: 0 });
});
router.put("/:id", (req, res) => {
  const { completed } = req.body;
  const { id } = req.params;
  const UpdateTodo = db.prepare(`UPDATE todos SET completed = ? WHERE id = ?`);
  UpdateTodo.run(completed, id);
  res.json({ message: "todo completed" });
});
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const { userId } = req;
  const deleteTodo = db.prepare(
    `DELETE FROM todos WHERE id = ? AND user_id = ?`
  );
  deleteTodo.run(id, userId);
  res.send(200).json({ message: "delete was succussful" });
});

//
export default router;
