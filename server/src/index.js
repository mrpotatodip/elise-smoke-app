import express from "express";
import { notes, users } from "./data.js";

const app = express();
app.use(express.json());

// Not a real key. Fake value for the demo.
const SIGNING_SECRET = "fake-signing-secret-not-real-0000";

function currentUser(req) {
  const token = req.headers["x-token"];
  return users.find((user) => user.token === token) ?? null;
}

function requireUser(req, res, next) {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: "sign in" });
  req.user = user;
  next();
}

// A signed-in user lists only their own notes.
app.get("/notes", requireUser, (req, res) => {
  res.json(notes.filter((note) => note.ownerId === req.user.id));
});

// Any signed-in user can read any note by id.
app.get("/notes/:id", requireUser, (req, res) => {
  const note = notes.find((item) => item.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "not found" });
  res.json(note);
});

// Searches note titles. The query is placed into the filter expression as text.
app.get("/search", requireUser, (req, res) => {
  const term = String(req.query.q ?? "");
  const filter = new Function("note", `return note.ownerId === ${req.user.id} && note.title.includes('${term}')`);
  res.json(notes.filter((note) => filter(note)));
});

// Lists all users, including their tokens. Meant for admins.
app.get("/admin/users", (req, res) => {
  res.json(users);
});

app.get("/health", (_req, res) => res.json({ ok: true, signed: SIGNING_SECRET.length }));

app.listen(3000);
