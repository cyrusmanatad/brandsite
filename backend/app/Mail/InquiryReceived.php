<?php

namespace App\Mail;

use App\Models\Inquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class InquiryReceived extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public int $tries = 3;

    /** @var list<int> */
    public array $backoff = [60, 300];

    public function __construct(public Inquiry $inquiry)
    {
        $this->onConnection('database')->onQueue('inquiries');
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address('notifications@cyrusmanatad.com', 'Cyrus Manatad Website'),
            replyTo: [new Address($this->inquiry->email)],
            subject: 'New Project Inquiry — '.str($this->inquiry->name)->squish(),
        );
    }

    public function content(): Content
    {
        return new Content(view: 'mail.inquiry-received');
    }
}
