const request = require("supertest");
const app = require("../src/vulnerable-app");

// Helper to attach the Bearer token to requests
const auth = (token) => ["Authorization", `Bearer ${token}`];

// --- EXPLOIT TESTS (Expected to succeed in the vulnerable app) ---
test("V2 - IDOR exploit works in vulnerable app", async () => {
  // Ayesha (student-token) requests Bilal's result (1002)
  const r = await request(app).get("/api/results/1002").set(...auth("student-token"));
  
  // The test passes if the server returns 200 OK (meaning the exploit worked)
  expect(r.status).toBe(200); 
});

test("V3 - Missing function-level control", async () => {
  // Ayesha (student-token) requests the admin user list
  const r = await request(app).get("/api/admin/users").set(...auth("student-token"));
  
  // The test passes if the server returns 200 OK (meaning the exploit worked)
  expect(r.status).toBe(200); 
});