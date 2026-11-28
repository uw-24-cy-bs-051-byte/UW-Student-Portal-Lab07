# UW Student Portal - Lab 07: Access Control
## Project Introduction
This project implements a Role-Based Access Control (RBAC) system for a Student Portal using Node.js, Express, and Jest. It includes a vulnerable app to demonstrate flaws and a secure app that enforces authentication, authorization, and ownership checks.

## Vulnerabilities Demonstrated (V1–V7)
- **V1:** Missing Authentication
- **V2:** IDOR (Insecure Direct Object Reference)
- **V3:** Missing Function-Level Control
- **V4:** Role Tampering
- **V5:** Mass Assignment
- **V6:** Path Traversal
- **V7:** Unauthorized Destructive Action

## Fixes Implemented
1. **Authentication Middleware:** Validates the Bearer token.
2. **Authorization Middleware:** Checks if the role has the required permission.
3. **Ownership Check:** Ensures students can only access their own records.
4. **Allow-listing:** Prevents mass assignment.
5. **Path Validation:** Prevents path traversal.

## Test Results
- Secure Tests: 6 passed.
- Vulnerable Tests: 2 passed.

## Security Limitations
This lab uses in-memory arrays and hard-coded tokens. In production, use JWTs, bcrypt, HTTPS, rate limiting, and a real database..


## RBAC Diagram
![RBAC Model](diagrams/rbac-diagram.png)

## Security Testing by Ali Hamza

During the vulnerability assessment phase, I (Ali Hamza) manually tested the vulnerable routes using `curl` to confirm the exploits. 

The IDOR vulnerability (V2) was successfully demonstrated. By sending a request with a student token to the `/api/results/1002` endpoint, I was able to retrieve Bilal's marks without authorization. This confirmed the missing ownership checks in the vulnerable app. 




