import { NextRequest } from 'next/server';
import { z } from 'zod';
import { PDFGeneratorService } from '@/lib/services/pdf-generator';
import { SendGridService } from '@/lib/services/sendgrid';
import { createApiResponse, createErrorResponse, generateRequestId, validateStateCode } from '@/lib/utils';
import { CeaseAndDesistResult } from '@/lib/types';

const ceaseAndDesistSchema = z.object({
  input: z.string().optional(),
  options: z.object({
    sellerInfo: z.object({
      sellerId: z.string(),
      sellerName: z.string(),
      email: z.string().email().optional(),
      address: z.string().optional(),
    }),
    violationDetails: z.object({
      asin: z.string(),
      productName: z.string(),
      infringementType: z.enum(['COUNTERFEIT', 'UNAUTHORIZED', 'IP_VIOLATION']),
      evidenceUrls: z.array(z.string().url()).optional(),
    }),
    legalConfig: z.object({
      state: z.string().length(2).toUpperCase(),
      brandName: z.string(),
      brandOwner: z.string(),
      attorneyName: z.string().optional(),
      attorneyEmail: z.string().email().optional(),
    }),
    deliveryConfig: z.object({
      sendEmail: z.boolean(),
      recipientEmail: z.string().email().optional(),
      ccEmails: z.array(z.string().email()).optional(),
    }),
  }),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = generateRequestId();
  
  try {
    const body = await request.json();
    const validated = ceaseAndDesistSchema.parse(body);
    const { options } = validated;
    
    if (!validateStateCode(options.legalConfig.state)) {
      return createErrorResponse(
        `Invalid state code: ${options.legalConfig.state}`,
        'INVALID_STATE_CODE',
        400,
        requestId
      );
    }
    
    const pdfService = new PDFGeneratorService();
    const { buffer, documentId } = await pdfService.generateCeaseAndDesist(options);
    
    const pdfUrl = `https://storage.hijacksentry.com/documents/${documentId}.pdf`;
    
    let emailStatus: 'SENT' | 'DELIVERED' | 'FAILED' | 'PENDING' = 'PENDING';
    let emailTrackingId: string | undefined;
    
    if (options.deliveryConfig.sendEmail && options.deliveryConfig.recipientEmail) {
      const sendgrid = new SendGridService();
      const emailResult = await sendgrid.sendCeaseAndDesist(buffer, options);
      
      emailStatus = emailResult.status === 'SENT' ? 'SENT' : 'FAILED';
      emailTrackingId = emailResult.trackingId;
    }
    
    const result: CeaseAndDesistResult = {
      pdfUrl,
      documentId,
      emailStatus,
      emailTrackingId,
      generatedAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    };
    
    const processingTime = Date.now() - startTime;
    
    return createApiResponse<CeaseAndDesistResult>(
      result,
      {
        requestId,
        processingTime,
        rateLimit: { limit: 50, remaining: 48, reset: 3600 },
      }
    );
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createErrorResponse(
        `Validation failed: ${error.errors.map(e => e.message).join(', ')}`,
        'VALIDATION_ERROR',
        400,
        requestId
      );
    }
    
    console.error('PDF generation error:', error);
    return createErrorResponse(
      'Failed to generate cease and desist document',
      'PDF_GENERATION_ERROR',
      500,
      requestId
    );
  }
}