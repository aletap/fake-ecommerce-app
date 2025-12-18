# 🛒 Fake E-Commerce QA Automation Platform

![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Express](https://img.shields.io/badge/Framework-Express-lightgrey)
![REST](https://img.shields.io/badge/API-REST-success)
![Playwright](https://img.shields.io/badge/Test%20Framework-Playwright-blue)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-black)

A **full-stack QA automation demo application** built to showcase **real-world testing strategies** across **UI, API, authentication, and backend workflows**.

This project is designed as a **QA / SDET portfolio project**, demonstrating how modern web applications are validated using industry-standard tools, patterns, and CI pipelines.

---

## 🎯 Project Purpose

This project is intentionally **QA-focused**, not a production e-commerce system.

It exists to demonstrate how a **Senior QA Engineer / SDET**:

- Designs applications to be testable
- Validates end-to-end user workflows
- Tests authentication-protected routes
- Combines UI and API testing strategies
- Uses CI pipelines to enforce quality

---

## 🧩 Application Overview

### 🛍️ Frontend Features
- Product catalog with categories and search
- Add-to-cart functionality
- Cart management (add / remove items)
- Checkout flow
- Order confirmation
- Order history
- Login & logout

### 🔐 Authentication
- Session-based authentication
- Auth-protected routes:
  - Cart
  - Checkout
  - Orders / Order History
- Automatic redirect for unauthorized access

### ⚙️ Backend (Node.js + Express)

REST APIs powering the application:

- `POST /api/login`
- `POST /api/logout`
- `GET /api/products`
- `GET /api/cart`
- `POST /api/cart`
- `DELETE /api/cart/:id`
- `POST /api/checkout`
- `GET /api/orders`

All data is stored **in memory** to ensure predictable, automation-friendly behavior.

---

## 🔐 Test Credentials

The application uses a **hardcoded demo account** for testing purposes only.

**Username:** `aleta1217`  
**Password:** `1225password`

Required to access:
- Cart
- Checkout
- Order History

This setup enables validation of:
- Successful login
- Failed login
- Auth-protected route handling

---

## 🧪 QA Automation Scope

### UI Automation (Playwright)
- Login and logout validation
- Product browsing and search
- Add-to-cart behavior
- Checkout flow
- Order confirmation page
- Order history validation
- Unauthorized access handling

### API Testing
- Authentication endpoints
- Cart CRUD operations
- Checkout endpoint
- Orders retrieval

### CI/CD
- GitHub Actions pipeline
- Automated execution on:
  - Pull requests
  - Main branch commits

---

---

## 🧠 Testing Strategy

This project follows a **layered testing strategy** aligned with real-world QA and SDET practices.

### 🔹 UI (End-to-End) Testing
- Focuses on **critical user journeys**, not visual-only checks
- Covers:
  - Authentication (login/logout)
  - Product browsing and search
  - Add-to-cart behavior
  - Checkout and order confirmation
  - Order history validation
- Validates **auth-protected routes** and redirect behavior
- Uses stable selectors (`data-testid`) to reduce flakiness

### 🔹 API Testing
- Verifies backend behavior independently of the UI
- Covers:
  - Authentication endpoints
  - Cart CRUD operations
  - Checkout flow
  - Orders retrieval
- Ensures correct status codes, payloads, and error handling

### 🔹 CI/CD Quality Gates
- Automated tests run via **GitHub Actions**
- Executed on:
  - Pull Requests
  - Main branch commits
- Ensures regressions are caught early and consistently

### 🔹 Test Design Philosophy
- Prioritizes **maintainability and clarity**
- Tests reflect **real user behavior**
- Focuses on **deterministic, automation-friendly data**
- Avoids over-mocking to preserve realistic validation

---

## 🧪 Tech Stack

- **Playwright** — End-to-end UI automation
- **Node.js & Express** — Backend APIs
- **HTML / CSS / JavaScript** — Frontend
- **REST APIs** — Application communication
- **GitHub Actions** — CI/CD

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Install dependencies
```bash
npm install
```

### Start the application
```bash
npm start
```

### Access the application
```
http://localhost:3000
```

---

## 👩‍💻 Author

**Aleta Ploskina**  
QA Engineer | Automation | API Testing | CI/CD

This repository is part of a broader QA automation portfolio and is structured to support future Playwright and API test expansion.
