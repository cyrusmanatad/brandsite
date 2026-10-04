<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class InquiryTest extends TestCase
{
    use LazilyRefreshDatabase;

    /** @return array<string, mixed> */
    private function validPayload(): array
    {
        return [
            'name' => 'Local Business Owner',
            'email' => 'owner@example.com',
            'business_name' => 'Local Rice Store',
            'service' => 'application',
            'message' => 'I need to track rice inventory by sack and kilogram, together with daily sales.',
            'consent' => 'yes',
            'website' => '',
        ];
    }

    public function test_valid_inquiry_is_saved_and_returns_201_without_exposing_personal_information(): void
    {
        $payload = $this->validPayload();

        $response = $this->postJson('/api/v1/inquiries', $payload);

        $response->assertCreated()->assertExactJson(['message' => 'Your project inquiry has been received.']);
        $this->assertDatabaseHas('inquiries', ['name' => $payload['name'], 'email' => $payload['email'], 'service' => 'application', 'message' => $payload['message']]);
        $this->assertDatabaseCount('inquiries', 1);
        $this->assertNotNull(Inquiry::first()->consented_at);
    }

    public function test_missing_required_fields_return_422_without_saving_an_inquiry(): void
    {
        $response = $this->postJson('/api/v1/inquiries', []);

        $response->assertUnprocessable()->assertJsonValidationErrors(['name', 'email', 'service', 'message', 'consent']);
        $this->assertDatabaseCount('inquiries', 0);
    }

    /** @return array<string, array{string, mixed, string|null}> */
    public static function invalidInputs(): array
    {
        return [
            'invalid email' => ['email', 'not-an-email', 'Please enter a valid email address.'],
            'unlisted service' => ['service', 'accounting', 'Please choose one of the listed services.'],
            'short description' => ['message', 'Hi', 'Please include at least 20 characters about your project.'],
            'long description' => ['message', str_repeat('a', 5001), 'Please keep your project description under 5,000 characters.'],
            'consent refused' => ['consent', 'no', 'Please agree to being contacted about your inquiry.'],
            'filled spam trap' => ['website', 'https://spam.example', 'Your inquiry could not be accepted. Please email me directly.'],
            'long name' => ['name', str_repeat('a', 121), null],
            'long business name' => ['business_name', str_repeat('a', 161), null],
            'long phone' => ['phone', str_repeat('1', 41), null],
            'invalid budget' => ['budget', 'fake-budget', null],
            'invalid timeline' => ['timeline', 'yesterday', null],
        ];
    }

    #[DataProvider('invalidInputs')]
    public function test_invalid_input_returns_422_without_saving_an_inquiry(string $field, mixed $value, ?string $message): void
    {
        $payload = array_replace($this->validPayload(), [$field => $value]);

        $response = $this->postJson('/api/v1/inquiries', $payload);

        $response->assertUnprocessable()->assertJsonValidationErrors([$field]);
        if ($message !== null) {
            $response->assertJsonPath('errors.'.$field.'.0', $message);
        }
        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_client_cannot_override_consent_timestamp_or_record_id(): void
    {
        $this->travelTo('2026-10-03 08:00:00');
        $payload = array_replace($this->validPayload(), ['id' => 99999, 'consented_at' => '2000-01-01 00:00:00']);

        $response = $this->postJson('/api/v1/inquiries', $payload);

        $response->assertCreated();
        $this->assertDatabaseHas('inquiries', ['email' => $payload['email'], 'consented_at' => '2026-10-03 08:00:00']);
        $this->assertDatabaseMissing('inquiries', ['id' => 99999]);
    }

    public function test_public_visitors_cannot_list_submitted_inquiries(): void
    {
        Inquiry::factory()->create();

        $response = $this->getJson('/api/v1/inquiries');

        $response->assertMethodNotAllowed();
    }

    public function test_excessive_submissions_return_429_without_saving_another_inquiry(): void
    {
        $payload = $this->validPayload();
        for ($attempt = 0; $attempt < 10; $attempt++) {
            $this->postJson('/api/v1/inquiries', $payload)->assertCreated();
        }

        $response = $this->postJson('/api/v1/inquiries', $payload);

        $response->assertTooManyRequests();
        $this->assertDatabaseCount('inquiries', 10);
    }
}
