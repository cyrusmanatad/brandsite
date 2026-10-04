<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('email', 254);
            $table->string('business_name', 160)->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('service', 30);
            $table->string('budget', 30)->nullable();
            $table->string('timeline', 30)->nullable();
            $table->text('message');
            $table->timestamp('consented_at');
            $table->timestamps();
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
    }
};
