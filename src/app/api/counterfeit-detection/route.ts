import { NextRequest } from 'next/server';
import { z } from 'zod';
import { CounterfeitDetectionEngine } from '@/lib/services/counterfeit-detection';
import { createApiResponse, createErrorResponse, generateRequestId } from '@/lib/utils';
import { CounterfeitResult } from '@/lib/types';

const detectionSchema = z.object({
  input: z.string().optional(),
  options: z.object({
    referenceImage: z.string().min(1, 'Reference image required'),
    targetImage: z.string().min(1, 'Target image required'),
    threshold: z.number().min(0).max(1).optional().default(0.85),
  }),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = generateRequestId();
  
  try {
    const body = await request.json();
    const validated = detectionSchema.parse(body);
    const { options } = validated;
    
    const engine = new CounterfeitDetectionEngine();
    
    const result = await engine.detectCounterfeit({
      referenceImage: options.referenceImage,
      targetImage: options.targetImage,
      threshold: options.threshold,
    });
    
    const processingTime = Date.now() - startTime;
    
    return createApiResponse<CounterfeitResult>(
      result,
      {
        requestId,
        processingTime,
        rateLimit: { limit: 60, remaining: 58, reset: 3600 },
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
    
    console.error('Counterfeit detection error:', error);
    return createErrorResponse(
      'Failed to analyze images',
      'DETECTION_ERROR',
      500,
      requestId
    );
  }
}