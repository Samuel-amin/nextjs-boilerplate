import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Extract Telnyx webhook payload
    const payload = body?.data?.payload;
    const from = payload?.from?.phone_number;
    const to = payload?.to?.phone_number;
    const text = payload?.text;
    const messageId = payload?.id;
    const direction = payload?.direction;

    console.log('[Telnyx SMS Webhook]', {
      from,
      to,
      text,
      messageId,
      direction,
      timestamp: new Date().toISOString(),
    });

    // Forward to OpenClaw gateway on Mac Mini (via Tailscale)
    // This runs server-side on Vercel but can't reach private Tailscale IPs
    // In production, use a Cloudflare Tunnel or similar to expose OpenClaw
    if (process.env.OPENCLAW_URL) {
      try {
        await fetch(`${process.env.OPENCLAW_URL}/webhook/sms`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENCLAW_TOKEN}`,
          },
          body: JSON.stringify({
            source: 'telnyx',
            from,
            to,
            text,
            messageId,
            direction,
            rawPayload: body,
          }),
        });
      } catch (err) {
        console.error('[Telnyx] Failed to forward to OpenClaw:', err);
      }
    }

    // Always return 200 to Telnyx to acknowledge receipt
    return NextResponse.json({ ok: true }, { status: 200 });

  } catch (err) {
    console.error('[Telnyx SMS Webhook] Error:', err);
    return NextResponse.json({ ok: false }, { status: 200 }); // Still 200 to avoid Telnyx retries
  }
}
