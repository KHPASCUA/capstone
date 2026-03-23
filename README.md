# POWESOME_CAPSTONE

POWESOME_CAPSTONE is a capstone-ready web application for managing a pet care business. It combines veterinary appointments, pet hotel reservations, grooming support, billing, inventory, payroll, and role-based dashboards in one system.

## Capstone Summary

- **Project type:** Full-stack capstone system
- **Domain:** Pet boarding, veterinary, grooming, cashier, and admin operations
- **Frontend:** React
- **Backend:** Laravel 12 API
- **Database:** SQLite by default in local development

## Core Modules

- Customer registration and login
- Role-based dashboards for Administrator, Receptionist, Cashier, Veterinary, and Customer
- Pet profile management
- Veterinary appointments and medical records
- Pet hotel reservations
- Billing and product management
- Inventory and reports
- Payroll and attendance tools

## Repository Structure

```text
POWESOME_CAPSTONE/
|- backend/    Laravel API and database layer
|- frontend/   React client application
```

## Local Setup

### 1. Backend

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend runs at `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`.

## API and CORS

The React app is configured to call the Laravel backend through the frontend proxy. The backend CORS configuration currently allows local cross-origin access during development.

## Capstone Positioning

This repository is organized as a complete capstone project rather than a framework starter. The root documentation now serves as the main project entry point, while `backend/` and `frontend/` contain implementation-specific setup details.

## Database ERD

A role-based database report and ERD summary is available in [docs/ROLE_BASED_DATABASE_ERD.md](docs/ROLE_BASED_DATABASE_ERD.md).
