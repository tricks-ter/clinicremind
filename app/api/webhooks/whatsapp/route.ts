import { NextRequest, NextResponse } from 'next/server'
import { handleIncomingMessage } from '@/lib/whatsapp/webhook'
import crypto from 'crypto'

/**
 * Verify that the request originated from Twilio by checking the X-Twilio-Signature header.
 * See: https://www.twilio.com/docs/usage/webhooks/webhooks-security
 */
function validateTwilioSignature(request: NextRequest, rawBody: string): boolean {
  const authToken = process.env.TWILIO_AUTH_TOKEN
  if (!authToken) return false

  const signature = request.headers.get('x-twilio-signature') || ''
  if (!signature) return false

  const url = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/whatsapp`
    : request.url

  // Build the parameter string sorted by key
  const params = new URLSearchParams(rawBody)
  const sortedKeys = Array.from(params.keys()).sort()
  let str = url
  for (const key of sortedKeys) {
    str += key + (params.get(key) ?? '')
  }

  const expected = crypto
    .createHmac('sha1', authToken)
    .update(str)
    .digest('base64')

  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text()

    // Skip signature validation in demo mode
    const isDemoMode = process.env.WHATSAPP_MODE !== 'live'
    if (!isDemoMode && !validateTwilioSignature(request, rawBody)) {
      return new NextResponse('Forbidden', { status: 403 })
    }

    const params = new URLSearchParams(rawBody)

    await handleIncomingMessage({
      From: params.get('From') ?? '',
      Body: params.get('Body') ?? '',
      MessageSid: params.get('MessageSid') ?? undefined,
      AccountSid: params.get('AccountSid') ?? undefined,
    })

    // Twilio expects a TwiML response (even if empty)
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
      { headers: { 'Content-Type': 'text/xml' } }
    )
  } catch (error) {
    console.error('[WEBHOOK] Error handling WhatsApp message:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
