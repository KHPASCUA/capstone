<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create users
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'role' => 'administrator',
        ]);

        $owner = User::factory()->create([
            'name' => 'Owner Manager',
            'email' => 'owner@example.com',
            'role' => 'owner_manager',
        ]);

        $receptionist = User::factory()->create([
            'name' => 'Receptionist User',
            'email' => 'receptionist@example.com',
            'role' => 'receptionist',
        ]);

        $veterinary = User::factory()->create([
            'name' => 'Veterinary User',
            'email' => 'vet@example.com',
            'role' => 'veterinary',
        ]);

        $vetAssistant = User::factory()->create([
            'name' => 'Vet Assistant',
            'email' => 'vetassistant@example.com',
            'role' => 'vet_assistant',
        ]);

        $hotelAttendant = User::factory()->create([
            'name' => 'Hotel Attendant',
            'email' => 'hotel@example.com',
            'role' => 'hotel_attendant',
        ]);

        $cashier = User::factory()->create([
            'name' => 'Cashier User',
            'email' => 'cashier@example.com',
            'role' => 'cashier',
        ]);

        $customer = User::factory()->create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'role' => 'customer',
        ]);

        // Create products
        \App\Models\Product::create([
            'name' => 'Premium Dog Food',
            'price' => 45.99,
            'stock' => 10,
        ]);

        \App\Models\Product::create([
            'name' => 'Cat Treats',
            'price' => 12.99,
            'stock' => 20,
        ]);

        \App\Models\Product::create([
            'name' => 'Dog Toy Ball',
            'price' => 8.99,
            'stock' => 15,
        ]);

        \App\Models\Product::create([
            'name' => 'Cat Scratching Post',
            'price' => 29.99,
            'stock' => 5,
        ]);

        \App\Models\Product::create([
            'name' => 'Pet Shampoo',
            'price' => 15.99,
            'stock' => 8,
        ]);

        \App\Models\Product::create([
            'name' => 'Nail Clippers',
            'price' => 9.99,
            'stock' => 12,
        ]);

        \App\Models\Product::create([
            'name' => 'Dog Collar',
            'price' => 18.99,
            'stock' => 7,
        ]);

        \App\Models\Product::create([
            'name' => 'Cat Litter',
            'price' => 22.99,
            'stock' => 25,
        ]);
        $pet1 = \App\Models\Pet::create([
            'name' => 'Buddy',
            'species' => 'Dog',
            'breed' => 'Golden Retriever',
            'age' => 3,
            'owner_id' => $customer->id,
        ]);

        $pet2 = \App\Models\Pet::create([
            'name' => 'Whiskers',
            'species' => 'Cat',
            'breed' => 'Persian',
            'age' => 2,
            'owner_id' => $customer->id,
        ]);

        // Create appointments
        \App\Models\Appointment::create([
            'pet_id' => $pet1->id,
            'appointment_date' => now()->addDays(1),
            'service_type' => 'Grooming',
            'notes' => 'Full grooming session',
        ]);

        // Create reservations
        \App\Models\Reservation::create([
            'user_id' => $customer->id,
            'pet_id' => $pet1->id,
            'reservation_date' => now()->addDays(2),
            'status' => 'confirmed',
        ]);

        // Create medical records
        \App\Models\MedicalRecord::create([
            'pet_id' => $pet1->id,
            'record_date' => now()->subDays(10),
            'diagnosis' => 'Healthy checkup',
            'treatment' => 'Vaccination',
            'notes' => 'All good',
        ]);

        // Create billings
        \App\Models\Billing::create([
            'user_id' => $customer->id,
            'amount' => 150.00,
            'status' => 'paid',
            'billing_date' => now()->subDays(5),
        ]);
    }
}
