# STELLAR-SUBSCRIPTION

STELLAR-SUBSCRIPTION is a web application that provides a developer dashboard for interacting with Stellar smart contracts (Soroban). Users can manage subscriptions through Stellar-based smart contracts, access developer tools, and test APIs.

## Project Structure

```
.
├── contracts
│   └── hello_world
│       ├── src
│       │   ├── lib.rs
│       │   └── test.rs
│       └── Cargo.toml
├── frontend
│   ├── src
│   │   ├── auth
│   │   │   └── Auth.jsx
│   │   ├── components
│   │   │   ├── Home.jsx
│   │   │   └── Navbar.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── Cargo.toml
└── README.md
```

* **Contracts:** All Soroban contracts go in `contracts/` with individual `Cargo.toml`.
* **Frontend:** React + Tailwind frontend lives in `frontend/`.
* **Auth.jsx:** Handles subscription checking/login.
* **Home.jsx:** Developer dashboard cards.
* **Navbar.jsx:** Site navigation component.
* **App.jsx:** Main dashboard layout.
* **main.jsx:** React entry point.

---

## Getting Started

### 1. Install Dependencies

**Frontend:**

```bash
cd frontend
npm install
```

**Soroban (Rust contracts):**

```bash
rustup update
cargo install --locked soroban-cli
```

---

### 2. Run Backend / Subscription Server

```bash
cd backend
npm install
npm run dev
# or npm start if added in package.json
```

Backend will run at `http://localhost:4000`.

---

### 3. Run Frontend

```bash
cd frontend
npm run dev
```

Frontend will run at `http://localhost:5173`.

---

## Subscription Flow

1. Open the app → **Auth page**.
2. If subscription is **inactive**, click **Subscribe 7 Days**.
3. The backend calls Stellar smart contract to validate subscription.
4. Once active, user is redirected to **dashboard**.

---

## Dashboard Overview

* **Navbar:** Centered text with padding, responsive.
* **Cards:**

  * API Tester
  * Smart Contract Helper
  * Gas Estimator
  * Tips & Docs
* Cards have:

  * 3D hover effect (`hover:-translate-y-1`)
  * Gradient background (`from-gray-800 to-gray-700`)
  * Scroll-in animation (fade-in + slide-up using Framer Motion)

### Example Screenshot

> *(Tambahkan screenshot dashboard di sini)*

```
+-------------------------------------------------+
| Welcome, Developer!                             |
| This is your DevTools dashboard...             |
+-------------------------------------------------+
| API Tester      | Smart Contract Helper        |
|-----------------|-----------------------------|
| Gas Estimator   | Tips & Docs                  |
+-------------------------------------------------+
```

---

## Adding New Contracts

* Put each new contract in `contracts/<contract_name>` with its own `Cargo.toml`.
* Use top-level workspace for dependencies.

---

## Notes

* Frontend uses **React + Tailwind + Framer Motion**.
* Backend uses **Node.js + Stellar CLI** for subscription and smart contract interactions.
* Subscription logic relies on Stellar smart contracts (`Soroban`).

---

## Planned Features for Next Project

* **Payment System:** Integrate crypto and fiat payments for subscription plans.
* **Advanced Subscription Management:** Allow users to pause, renew, or upgrade subscriptions.
* **Analytics Dashboard:** Track user activity, subscription trends, and payments.
