export interface SendResult {
  success: boolean
  messageId: string
  mode: 'live' | 'demo'
  error?: string
}

export class WhatsAppService {
  private accountSid: string
  private authToken: string
  private phoneNumber: string
  private mode: 'live' | 'demo'

  constructor() {
    this.accountSid = process.env.TWILIO_ACCOUNT_SID || ''
    this.authToken = process.env.TWILIO_AUTH_TOKEN || ''
    this.phoneNumber = process.env.TWILIO_PHONE_NUMBER || 'whatsapp:+14155238886'
    this.mode = (process.env.WHATSAPP_MODE as 'live' | 'demo') || 'demo'
  }

  async sendMessage(to: string, body: string): Promise<SendResult> {
    if (this.mode === 'demo') {
      console.log(`[WHATSAPP DEMO] To: ${to}`)
      console.log(`[WHATSAPP DEMO] Message: ${body}`)
      return { success: true, messageId: `demo_${Date.now()}`, mode: 'demo' }
    }

    return this.sendViaTwilio(to, body)
  }

  private async sendViaTwilio(to: string, body: string): Promise<SendResult> {
    if (!this.accountSid || !this.authToken) {
      throw new Error('Twilio credentials not configured')
    }

    const toWhatsApp = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`
    const url = `https://api.twilio.com/2010-04-01/Accounts/${this.accountSid}/Messages.json`

    const params = new URLSearchParams({
      From: this.phoneNumber,
      To: toWhatsApp,
      Body: body,
    })

    const credentials = Buffer.from(`${this.accountSid}:${this.authToken}`).toString('base64')

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${credentials}`,
      },
      body: params.toString(),
    })

    const data = await response.json() as { sid?: string; message?: string }

    if (!response.ok) {
      const errorMessage = data.message || `Twilio API error: ${response.status}`
      console.error('[WHATSAPP LIVE] Send failed:', errorMessage)
      return { success: false, messageId: '', mode: 'live', error: errorMessage }
    }

    return { success: true, messageId: data.sid || '', mode: 'live' }
  }

  /** Alias kept for compatibility with scheduler */
  async send(to: string, body: string): Promise<SendResult> {
    return this.sendMessage(to, body)
  }

  getMode(): 'live' | 'demo' {
    return this.mode
  }
}

export const whatsappService = new WhatsAppService()
