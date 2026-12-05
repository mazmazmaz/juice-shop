# Demo Guide – 3 OWASP Top 10 Vulnerabilities

Quick reference for demonstrating the customized Juice Shop.

## 1. SQL Injection – Login Bypass (A03:2021 Injection)

**Endpoint:** Login form (`/#/login`)

**Payload:**
- Email: `' OR 1=1 --`
- Password: anything

**Result:** Logged in as admin (`admin@juice-sh.op`).

**Root cause:** String-concatenated SQL in `routes/login.ts`.

## 2. Regular Expression Denial of Service – ReDoS

**Endpoint:** Promo code validation (custom route added in this branch).

**Payload:** A long string of `a` characters (e.g. 30+ `a`s followed by a non-`a`).

**Result:** Request hangs / high CPU due to catastrophic backtracking in the vulnerable regex `/^(a+)+$/`.

**Root cause:** Nested quantifiers in the promo validator.

## 3. Cross-Site Scripting (XSS) or Broken Access Control

**XSS example:** Product search or review fields accept unsanitized HTML/JS.

**IDOR example:** Manipulate basket or order IDs in API calls to access other users’ data.

Both are present in the base application and easy to demonstrate in the UI.

## Deployment

See the Helm chart in `helm/juice-shop/` for Kubernetes deployment.

Architecture diagram: `helm/juice-shop/docs/architecture.md`
