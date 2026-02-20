import { NextRequest } from 'next/server';
import { z } from 'zod';
import { AmazonSPAPIClient } from '@/lib/services/amazon-sp-api';
import { createApiResponse, createErrorResponse, generateRequestId } from '@/lib/utils';
import { MonitoringResult } from '@/lib/types';

const monitoringSchema = z.object({
  input: z.string().min(10).max(10).regex(/^[A-Z0-9]{10}$/, 'Invalid ASIN format'),
  options: z.object({
    marketplace: z.string().optional().default('ATVPDKIKX0DER'),
    pollInterval: z.number().min(1).max(5).optional().default(5),
    includeHistorical: z.boolean().optional().default(false),
  }).optional(),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = generateRequestId();
  
  try {
    const body = await request.json();
    const validated = monitoringSchema.parse(body);
    
    const client = new AmazonSPAPIClient();
    const result = await client.pollASIN(validated.input);
    
    const processingTime = Date.now() - startTime;
    
    return createApiResponse<MonitoringResult>(
      result,
      {
        requestId,
        processingTime,
        rateLimit: { limit: 100, remaining: 95, reset: 3600 },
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
    
    console.error('Monitoring error:', error);
    return createErrorResponse(
      'Failed to monitor ASIN',
      'MONITORING_ERROR',
      500,
      requestId
    );
  }
}