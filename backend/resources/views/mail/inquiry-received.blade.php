<!doctype html>
<html lang="en">
<body style="background:#f6f2ea;color:#162642;font:16px/1.5 Arial,sans-serif;padding:16px">
<main style="max-width:600px;margin:auto;background:white;padding:24px;border-top:4px solid #d99b26">
    <h1 style="font:26px Georgia,serif">New project inquiry #{{ $inquiry->id }}</h1>
    <p><strong>{{ $inquiry->name }}</strong><br>{{ $inquiry->email }}</p>
    @if ($inquiry->business_name)
        <p><strong>Business</strong> {{ $inquiry->business_name }}</p>
    @endif
    @if ($inquiry->phone)
        <p><strong>Phone</strong> {{ $inquiry->phone }}</p>
    @endif
    <p><strong>Service</strong> {{ match ($inquiry->service) {
        'website' => 'Business website',
        'application' => 'Custom business application',
        'maintenance' => 'Maintenance or improvements',
        default => 'Looking for advice',
    } }}</p>
    <p><strong>Budget</strong> {{ match ($inquiry->budget) {
        'under-25000' => 'Under ₱25,000',
        '25000-50000' => '₱25,000–₱50,000',
        '50000-100000' => '₱50,000–₱100,000',
        'over-100000' => 'Over ₱100,000',
        default => 'To discuss',
    } }}</p>
    <p><strong>Timeline</strong> {{ match ($inquiry->timeline) {
        'soon' => 'As soon as practical',
        '1-3-months' => 'Within 1–3 months',
        'exploring' => 'Exploring options',
        default => 'To discuss',
    } }}</p>
    <h2 style="font:20px Georgia,serif">Project description</h2>
    <div style="white-space:pre-wrap;overflow-wrap:anywhere">{{ $inquiry->message }}</div>
    <hr>
    <p>Reply to this email to contact the visitor directly.</p>
</main>
</body>
</html>
