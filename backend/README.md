# POWESOME_CAPSTONE Backend

This folder contains the Laravel backend for the POWESOME_CAPSTONE system. It provides REST API endpoints for authentication, pets, appointments, reservations, medical records, billing, products, and related business logic.

## Stack

- Laravel 12
- PHP 8.2+
- SQLite for local development

## Setup

```bash
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

The backend is expected to run at `http://localhost:8000`.

## Main API Resources

- `POST /api/login`
- `GET /api/user`
- `GET|POST|PUT|DELETE /api/pets`
- `GET|POST|PUT|DELETE /api/appointments`
- `GET|POST|PUT|DELETE /api/reservations`
- `GET|POST|PUT|DELETE /api/medical-records`
- `GET|POST|PUT|DELETE /api/billings`
- `GET|POST|PUT|DELETE /api/products`

## Notes

- CORS is enabled for development so the React frontend can connect locally.
- The backend currently uses project-specific controllers and models, not the default Laravel starter structure alone.
- For overall project instructions, use the root `README.md`.
