<?php

namespace Database\Factories;

use App\Models\Inquiry;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Inquiry> */
class InquiryFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'business_name' => fake()->company(),
            'phone' => null,
            'service' => 'website',
            'budget' => null,
            'timeline' => null,
            'message' => 'I would like a website that shows my business services and contact information.',
            'consented_at' => now(),
        ];
    }
}
