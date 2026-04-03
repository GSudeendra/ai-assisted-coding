const express = require("express");
const { getDb } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const db = getDb();

  try {
    const todos = await db.all(
      "SELECT id, title, completed, created_at FROM todos WHERE user_id = ? ORDER BY id DESC",
      req.user.id
    );

    return res.json({ todos: todos.map((todo) => ({ ...todo, completed: Boolean(todo.completed) })) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch todos" });
  }
});

router.get("/:id", async (req, res) => {
  const db = getDb();

  try {
    const todo = await db.get(
      "SELECT id, title, completed, created_at FROM todos WHERE id = ? AND user_id = ?",
      req.params.id,
      req.user.id
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = Boolean(todo.completed);
    return res.json({ todo });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch todo" });
  }
});

router.post("/", async (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "title is required" });
  }

  const db = getDb();

  try {
    const result = await db.run(
      "INSERT INTO todos (user_id, title, completed) VALUES (?, ?, 0)",
      req.user.id,
      title.trim()
    );

    const todo = await db.get(
      "SELECT id, title, completed, created_at FROM todos WHERE id = ? AND user_id = ?",
      result.lastID,
      req.user.id
    );

    todo.completed = Boolean(todo.completed);
    return res.status(201).json({ message: "Todo created", todo });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create todo" });
  }
});

router.put("/:id", async (req, res) => {
  const { title, completed } = req.body;

  if (typeof title === "undefined" && typeof completed === "undefined") {
    return res.status(400).json({ message: "Provide title and/or completed to update" });
  }

  const updates = [];
  const values = [];

  if (typeof title !== "undefined") {
    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: "title cannot be empty" });
    }
    updates.push("title = ?");
    values.push(String(title).trim());
  }

  if (typeof completed !== "undefined") {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ message: "completed must be a boolean" });
    }
    updates.push("completed = ?");
    values.push(completed ? 1 : 0);
  }

  values.push(req.params.id, req.user.id);

  const db = getDb();

  try {
    const result = await db.run(
      `UPDATE todos SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`,
      ...values
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const todo = await db.get(
      "SELECT id, title, completed, created_at FROM todos WHERE id = ? AND user_id = ?",
      req.params.id,
      req.user.id
    );

    todo.completed = Boolean(todo.completed);
    return res.json({ message: "Todo updated", todo });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update todo" });
  }
});

router.delete("/:id", async (req, res) => {
  const db = getDb();

  try {
    const result = await db.run(
      "DELETE FROM todos WHERE id = ? AND user_id = ?",
      req.params.id,
      req.user.id
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    return res.json({ message: "Todo deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete todo" });
  }
});

module.exports = router;
