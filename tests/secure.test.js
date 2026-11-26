const request = require("supertest");
const app = require("../src/app");

// Helper to attach the Bearer token to requests
const auth = (token) => ["Authorization", `Bearer ${token}`];

// --- POSITIVE TESTS ---
test("student reads own result", async () => {
  const r = await request(app).get("/api/results/1001").set(...auth("student-token"));
  expect(r.status).toBe(200);
});

test("teacher reads another student result", async () => {
  const r = await request(app).get("/api/results/1002").set(...auth("teacher-token"));
  expect(r.status).toBe(200);
});

// --- NEGATIVE TESTS (Access Control) ---
test("student cannot read another result", async () => {
  const r = await request(app).get("/api/results/1002").set(...auth("student-token"));
  expect(r.status).toBe(403);
});

test("student cannot access admin list", async () => {
  const r = await request(app).get("/api/admin/users").set(...auth("student-token"));
  expect(r.status).toBe(403);
});

// --- AUTHENTICATION TESTS ---
test("missing token receives 401", async () => {
  const r = await request(app).get("/api/results/1001");
  expect(r.status).toBe(401);
});

// --- MASS ASSIGNMENT TEST ---
test("student cannot mass assign role", async () => {
  const r = await request(app)
    .put("/api/profile")
    .set(...auth("student-token"))
    .send({ name: "Hacked", role: "admin" });
  expect(r.status).toBe(200);
  expect(r.body.role).toBe("student"); // Role must remain unchanged
});