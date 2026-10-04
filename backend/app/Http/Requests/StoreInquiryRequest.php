<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:254'],
            'business_name' => ['nullable', 'string', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'service' => ['required', Rule::in(['website', 'application', 'maintenance', 'unsure'])],
            'budget' => ['nullable', Rule::in(['under-25000', '25000-50000', '50000-100000', 'over-100000'])],
            'timeline' => ['nullable', Rule::in(['soon', '1-3-months', 'exploring'])],
            'message' => ['required', 'string', 'min:20', 'max:5000'],
            'consent' => ['required', 'accepted'],
            'website' => ['nullable', 'string', 'max:0'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'name.required' => 'Please enter your name.',
            'email.required' => 'Please enter your email address.',
            'email.email' => 'Please enter a valid email address.',
            'service.required' => 'Please choose a service.',
            'service.in' => 'Please choose one of the listed services.',
            'message.required' => 'Please tell me about your project.',
            'message.min' => 'Please include at least 20 characters about your project.',
            'message.max' => 'Please keep your project description under 5,000 characters.',
            'consent.required' => 'Please agree to being contacted about your inquiry.',
            'consent.accepted' => 'Please agree to being contacted about your inquiry.',
            'website.max' => 'Your inquiry could not be accepted. Please email me directly.',
        ];
    }
}
