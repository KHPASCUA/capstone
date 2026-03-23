# POWESOME_CAPSTONE Frontend

This folder contains the React client for the POWESOME_CAPSTONE system. It delivers the landing page, authentication flow, role-based dashboards, and business modules used by administrators, receptionists, cashiers, veterinarians, and customers.

## Setup

```bash
npm install
npm start
```

The frontend runs at `http://localhost:3000`.

## Available Scripts

- `npm start` starts the development server
- `npm run build` creates a production build
- `npm test` runs the frontend test suite

## Integration

- The frontend proxy is configured to call the Laravel backend at `http://localhost:8000`.
- Protected routes are used to separate user roles and dashboards.

For the overall capstone overview and complete setup flow, use the root `README.md`.
