import sgMail from '@sendgrid/mail';
import { CeaseAndDesistInput } from '@/lib/types';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

export interface EmailResult {
  messageId: string;
  status: 'SENT' | 'FAILED';
  trackingId: string;
}

export class SendGridService {
  async sendCeaseAndDesist(
    pdfBuffer: Buffer,
    input: CeaseAndDesistInput
  ): Promise<EmailResult> {
    const { sellerInfo, legalConfig, deliveryConfig } = input;
    
    if (!deliveryConfig.sendEmail || !deliveryConfig.recipientEmail) {
      return {
        messageId: 'not-sent',
        status: 'FAILED',
        trackingId: 'none',
      };
    }
    
    const trackingId = `TRK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const msg = {
      to: deliveryConfig.recipientEmail,
      from: legalConfig.attorneyEmail || process.env.FROM_EMAIL || 'legal@hijacksentry.com',
      cc: deliveryConfig.ccEmails,
      subject: `URGENT: Cease and Desist - ${legalConfig.brandName} Trademark Violation`,
      text: `Please find attached a formal Cease and Desist notice regarding unauthorized sales of ${legalConfig.brandName} products.\n\n` +
            `This is a legally binding notice. Please review the attached document and respond within 48 hours.\n\n` +
            `Tracking ID: ${trackingId}`,
      html: `<p>Please find attached a formal Cease and Desist notice regarding unauthorized sales of <strong>${legalConfig.brandName}</strong> products.</p>` +
            `<p>This is a legally binding notice. Please review the attached document and respond within 48 hours.</p>` +
            `<p>Tracking ID: <code>${trackingId}</code></p>`,
      attachments: [
        {
          content: pdfBuffer.toString('base64'),
          filename: `Cease_and_Desist_${sellerInfo.sellerId}.pdf`,
          type: 'application/pdf',
          disposition: 'attachment',
        },
      ],
      trackingSettings: {
        clickTracking: { enable: true },
        openTracking: { enable: true },
      },
    };
    
    try {
      const response = await sgMail.send(msg);
      return {
        messageId: response[0].headers['x-message-id'] || 'unknown',
        status: 'SENT',
        trackingId,
      };
    } catch (error) {
      console.error('SendGrid error:', error);
      return {
        messageId: 'error',
        status: 'FAILED',
        trackingId,
      };
    }
  }
}