const express = require("express");
const app = express();
const { users, results } = require("./data");
const { authenticate, authorize, authorizeOwnerOr } = require("./auth");
const path = require("path");
const fs = require("fs");

app.use(express.json());

// SECURE ROUTE: authenticate + owner/permission check
// A student can only view their own ID; teacher/admin can view any ID
app.get("/api/results/:studentId", authenticate, authorizeOwnerOr("view_all_results"), (req, res) => {
  const r = results.find(r => r.studentId === Number(req.params.studentId));
  if (!r) return res.status(404).json({ message: "Not found" });
  res.json(r);
});

// SECURE ROUTE: only admin (view_admin_panel permission) can see the user list
app.get("/api/admin/users", authenticate, authorize("view_admin_panel"), (req, res) => {
  res.json(users);
});

// SECURE ROUTE: prevents mass assignment by allow-listing only the "name" field
app.put("/api/profile", authenticate, authorize("update_own_profile"), (req, res) => {
  if (typeof req.body.name === "string") req.user.name = req.body.name;
  res.json({ id: req.user.id, name: req.user.name, role: req.user.role });
});

// SECURE ROUTE: prevents path traversal by using path.basename()
app.get("/api/reports/:file", authenticate, authorize("download_reports"), (req, res) => {
  const safeFile = path.basename(req.params.file);
  const filepath = path.join(__dirname, "../reports", safeFile);
  if (!fs.existsSync(filepath)) return res.status(404).send("File not found");
  res.sendFile(filepath);
});

// SECURE ROUTE: only admin (manage_users permission) can delete users
app.delete("/api/admin/users/:id", authenticate, authorize("manage_users"), (req, res) => {
  res.json({ message: "User deleted successfully" });
});

module.exports = app;