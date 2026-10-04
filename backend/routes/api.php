<?php

use App\Http\Controllers\InquiryController;
use Illuminate\Support\Facades\Route;

Route::post('/v1/inquiries', InquiryController::class)->middleware('throttle:inquiries')->name('inquiries.store');
