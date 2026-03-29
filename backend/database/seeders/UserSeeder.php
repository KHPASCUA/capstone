<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\User::factory()->createMany([
            [
                'name' => 'Admin User',
                'email' => 'admin@test.com',
                'password' => bcrypt('password'),
                'role' => 'administrator',
                'phone' => '1234567890',
            ],
            [
                'name' => 'Receptionist User',
                'email' => 'receptionist@test.com',
                'password' => bcrypt('password'),
                'role' => 'receptionist',
                'phone' => '1234567891',
            ],
            [
                'name' => 'Cashier User',
                'email' => 'cashier@test.com',
                'password' => bcrypt('password'),
                'role' => 'cashier',
                'phone' => '1234567892',
            ],
            [
                'name' => 'Veterinary User',
                'email' => 'veterinary@test.com',
                'password' => bcrypt('password'),
                'role' => 'veterinary',
                'phone' => '1234567893',
            ],
            [
                'name' => 'Customer User',
                'email' => 'customer@test.com',
                'password' => bcrypt('password'),
                'role' => 'customer',
                'phone' => '1234567894',
            ],
        ]);
    }
}
