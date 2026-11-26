const express = require("express");
const app = express();
const { users, results, tokens } = require("./data");
const fs = require("fs");

app.use(express.json());

// Fake authentication middleware
app.use((req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (token) req.user = users.find(u => u.id === tokens[token]);
  next();
});

// V2 - IDOR
app.get('/api/results/:id', (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Login required" });
  res.json(results.find(r => r.studentId === Number(req.params.id)));
});

// V3 - Missing Role Check
app.get('/api/admin/users', (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Login required" });
  res.json(users);
});

// V5 - Mass Assignment
app.put('/api/profile', (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Login required" });
  Object.assign(req.user, req.body);
  res.json(req.user);
});

module.exports = app;