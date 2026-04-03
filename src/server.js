require("dotenv").config();

const express = require("express");
const { initDb, getDb } = require("./db");
const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todos");
const { requireAuth } = require("./middleware/auth");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Express JWT + SQLite API is running" });
});

app.get("/api/health", async (req, res) => {
  try {
    await getDb().get("SELECT 1 as ok");
    res.json({ status: "ok" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Database unavailable" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.get("/api/auth/me", requireAuth, async (req, res) => {
  const db = getDb();

  try {
    const user = await db.get(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      req.user.id
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch profile" });
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = Number(process.env.PORT || 3000);

async function start() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required. Add it to your .env file.");
  }

  await initDb();

  app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
