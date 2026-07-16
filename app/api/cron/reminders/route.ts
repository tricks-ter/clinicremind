import { NextRequest, NextResponse } from 'next/server'
import { checkAndSendReminders } from '@/lib/reminders/scheduler'

/**
 * GET /api/cron/reminders
 *
 * Intended to be called every 15 minutes by an external cron service
 * (e.g. Vercel Cron, EasyCron, cron-job.org).
 *
 * Secure with a shared secret via the `x-cron-secret` header.
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('x-cron-secret')

  if (!process.env.CRON_SECRET || authHeader !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await checkAndSendReminders()

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      ...result,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error('[CRON] Reminder job failed:', message)
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
