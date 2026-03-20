# Telnyx SMS Webhook

Receives incoming SMS messages from Telnyx and forwards them to OpenClaw.

## Endpoint

`POST /api/sms`

## Setup in Telnyx

1. Go to Telnyx Portal → Messaging → Messaging Profiles
2. Set the webhook URL to: `https://your-vercel-domain.com/api/sms`
3. Save

## Environment Variables

Add these to your Vercel project settings:

| Variable | Description |
|---|---|
| `OPENCLAW_URL` | Your OpenClaw gateway URL (e.g. via Cloudflare Tunnel) |
| `OPENCLAW_TOKEN` | Your OpenClaw gateway auth token |

## Payload from Telnyx

```json
{
  "data": {
    "event_type": "message.received",
    "payload": {
      "id": "message-id",
      "from": { "phone_number": "+11234567890" },
      "to": { "phone_number": "+17652538423" },
      "text": "Hello!",
      "direction": "inbound"
    }
  }
}
```
