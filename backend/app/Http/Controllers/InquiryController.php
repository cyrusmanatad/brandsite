<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInquiryRequest;
use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class InquiryController extends Controller
{
    public function __invoke(StoreInquiryRequest $request): JsonResponse
    {
        $data = $request->safe()->except(['consent', 'website']);
        $data['consented_at'] = now();
        $inquiry = Inquiry::create($data);

        if ($recipient = config('mail.inquiry_to')) {
            try {
                Mail::mailer('smtp')->to($recipient)->queue(new InquiryReceived($inquiry));
            } catch (Throwable $error) {
                Log::error('Could not queue inquiry notification.', [
                    'inquiry_id' => $inquiry->id,
                    'exception_type' => $error::class,
                ]);
            }
        }

        return response()->json(['message' => 'Your project inquiry has been received.'], 201);
    }
}
