# Role-Based Database ERD

This document summarizes the current database design of the Pawesome Retreat Inc. capstone system and explains how each user role interacts with the entities in the system.

## Core Entities

### `users`
Stores all authenticated accounts in the system.

Key fields:
- `id`
- `name`
- `email`
- `phone`
- `password`
- `role`

Supported roles:
- `administrator`
- `receptionist`
- `cashier`
- `veterinary`
- `customer`

### `api_access_tokens`
Stores backend API tokens for authenticated sessions.

Key fields:
- `id`
- `user_id`
- `token_hash`
- `last_used_at`
- `expires_at`

### `pets`
Stores pet profiles owned by customer accounts.

Key fields:
- `id`
- `owner_id`
- `name`
- `species`
- `breed`
- `age`
- `age_unit`
- `sex`
- `color`
- `birthdate`
- `weight`
- `notes`

### `appointments`
Stores veterinary and grooming bookings for pets.

Key fields:
- `id`
- `pet_id`
- `appointment_date`
- `service_type`
- `notes`
- `status`
- `time_in`
- `time_out`
- `diagnosis`
- `treatment`
- `fee`
- `records`

### `medical_records`
Stores historical clinical records for pets.

Key fields:
- `id`
- `pet_id`
- `record_date`
- `diagnosis`
- `treatment`
- `notes`

### `reservations`
Stores pet hotel bookings.

Key fields:
- `id`
- `user_id`
- `pet_id`
- `reservation_date`
- `check_in_date`
- `check_out_date`
- `room_type`
- `special_requests`
- `price`
- `status`

### `products`
Stores inventory items sold by the clinic.

Key fields:
- `id`
- `name`
- `sku`
- `category`
- `supplier`
- `price`
- `stock`
- `min_stock`
- `expiration`
- `date_added`

### `inventory_batches`
Stores FIFO batch-level stock records.

Key fields:
- `id`
- `product_id`
- `quantity_received`
- `quantity_remaining`
- `received_date`
- `reference`

### `billings`
Stores customer billing and sales records.

Key fields:
- `id`
- `user_id`
- `billing_type`
- `amount`
- `items`
- `description`
- `status`
- `billing_date`

## Current ERD

```mermaid
erDiagram
    USERS ||--o{ API_ACCESS_TOKENS : owns
    USERS ||--o{ PETS : owns
    USERS ||--o{ RESERVATIONS : creates
    USERS ||--o{ BILLINGS : receives

    PETS ||--o{ APPOINTMENTS : books
    PETS ||--o{ MEDICAL_RECORDS : has
    PETS ||--o{ RESERVATIONS : boards

    PRODUCTS ||--o{ INVENTORY_BATCHES : stocked_as

    USERS {
        bigint id PK
        string name
        string email
        string phone
        string password
        string role
    }

    API_ACCESS_TOKENS {
        bigint id PK
        bigint user_id FK
        string token_hash
        datetime last_used_at
        datetime expires_at
    }

    PETS {
        bigint id PK
        bigint owner_id FK
        string name
        string species
        string breed
        int age
        string age_unit
        string sex
        string color
        date birthdate
        string weight
        text notes
    }

    APPOINTMENTS {
        bigint id PK
        bigint pet_id FK
        datetime appointment_date
        string service_type
        string status
        text notes
        time time_in
        time time_out
        text diagnosis
        text treatment
        decimal fee
        json records
    }

    MEDICAL_RECORDS {
        bigint id PK
        bigint pet_id FK
        date record_date
        text diagnosis
        text treatment
        text notes
    }

    RESERVATIONS {
        bigint id PK
        bigint user_id FK
        bigint pet_id FK
        datetime reservation_date
        date check_in_date
        date check_out_date
        string room_type
        text special_requests
        decimal price
        string status
    }

    PRODUCTS {
        bigint id PK
        string name
        string sku
        string category
        string supplier
        decimal price
        int stock
        int min_stock
        date expiration
        date date_added
    }

    INVENTORY_BATCHES {
        bigint id PK
        bigint product_id FK
        int quantity_received
        int quantity_remaining
        date received_date
        string reference
    }

    BILLINGS {
        bigint id PK
        bigint user_id FK
        string billing_type
        decimal amount
        json items
        text description
        string status
        date billing_date
    }
```

## Role-Based Data View

### Administrator
Main data scope:
- `users`
- `api_access_tokens`
- `pets`
- `appointments`
- `medical_records`
- `reservations`
- `products`
- `inventory_batches`
- `billings`

Purpose:
- supervises all operational modules
- manages user accounts and role assignments
- reviews reports across clinic, hotel, cashier, and inventory operations

### Receptionist
Main data scope:
- `users` for customer profile lookup
- `pets`
- `appointments`
- `reservations`

Purpose:
- handles customer-facing bookings
- confirms or updates veterinary, grooming, and hotel schedules
- reviews customer and pet details needed for front desk operations

### Veterinary
Main data scope:
- `pets`
- `appointments`
- `medical_records`

Purpose:
- reviews patient profiles
- checks historical medical information
- records diagnoses, treatments, and consultation outcomes

### Cashier
Main data scope:
- `products`
- `inventory_batches`
- `billings`
- `users` for customer billing context

Purpose:
- manages inventory
- records sales and billings
- tracks FIFO stock consumption and low-stock status

### Customer
Main data scope:
- own `user` record
- own `pets`
- own `appointments`
- own `reservations`
- own `billings`

Purpose:
- maintains pet profiles
- books veterinary and hotel services
- reviews personal bookings and purchase history

## Functional Relationship Summary

### Customer service flow
- One `user` with role `customer` can own many `pets`.
- One `pet` can have many `appointments`.
- One `pet` can have many `medical_records`.
- One `customer` can create many `reservations`.
- One `reservation` belongs to one `pet` and one `customer`.
- One `customer` can have many `billings`.

### Inventory and sales flow
- One `product` can have many `inventory_batches`.
- FIFO stock movement is based on `inventory_batches.quantity_remaining`.
- Billing entries store the sale summary in `billings.items`.

## Role-Based API Perspective

The database `fillable` fields define what each model can store, but role-based data perspective is enforced in the controller and authorization layer.

### Customer perspective
- can read only own `pets`
- can read only own `appointments`
- can read only own `reservations`
- can read only own `billings`
- can create or update only customer-owned pet and booking data

### Receptionist perspective
- can read operational customer, pet, appointment, and reservation data
- can create and update front-desk booking records
- does not manage cashier FIFO inventory data

### Veterinary perspective
- can read pet, appointment, and medical-record data needed for consultation
- can update clinical appointment outcomes and medical records
- does not manage hotel reservation status or inventory batches

### Cashier perspective
- can read product catalog and FIFO stock records
- can create and update product, billing, and inventory-batch data
- does not access customer-owned pet care records unless specifically linked by a billing record

### Administrator perspective
- has the broadest operational data access across all entities
- manages users and role assignments
- oversees reports and system-wide records

## Recommended Role-Based ERD Presentation for Chapter 3 or Chapter 4

You can present the database per role like this:

1. `Administrator ERD`
Focus on the full system and user-role management.

2. `Receptionist ERD`
Focus on `users`, `pets`, `appointments`, and `reservations`.

3. `Veterinary ERD`
Focus on `pets`, `appointments`, and `medical_records`.

4. `Cashier ERD`
Focus on `products`, `inventory_batches`, and `billings`.

5. `Customer ERD`
Focus on `users`, `pets`, `appointments`, `reservations`, and `billings`.

## Notes for Further Hardening

The current schema is operational and role-aware, but the next backend hardening step would be ownership enforcement at query level, such as:
- customers only reading their own `pets`
- customers only reading their own `appointments`
- customers only reading their own `reservations`
- customers only reading their own `billings`

That is an authorization refinement, not a missing ERD relationship.
