<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInquiryRequest;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;

class InquiryController extends Controller
{
    public function __invoke(StoreInquiryRequest $request): JsonResponse
    {
        $data = $request->safe()->except(['consent', 'website']);
        $data['consented_at'] = now();
        Inquiry::create($data);

        return response()->json(['message' => 'Your project inquiry has been received.'], 201);
    }
}
