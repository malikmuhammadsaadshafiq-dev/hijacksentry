import { NextRequest } from 'next/server';
import { z } from 'zod';
import { RiskScoringEngine } from '@/lib/services/risk-scoring';
import { createApiResponse, createErrorResponse, generateRequestId } from '@/lib/utils';
import { RiskScoreResult } from '@/lib/types';

const riskSchema = z.object({
  input: z.string().min(1, 'Seller ID is required'),
  options: z.object({
    asin: z.string().optional(),
    sellerName: z.string().optional(),
    inventory: z.number().optional(),
    feedbackRating: z.number().min(0).max(100).optional(),
    accountAge: z.number().optional(),
    price: z.number().optional(),
    avgMarketPrice: z.number().optional(),
  }).optional(),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = generateRequestId();
  
  try {
    const body = await request.json();
    const validated = riskSchema.parse(body);
    
    const engine = new RiskScoringEngine();
    
    const result = await engine.calculateRiskScore(
      validated.input,
      validated.options?.sellerName,
      {
        inventory: validated.options?.inventory,
        feedbackRating: validated.options?.feedbackRating,
        accountAge: validated.options?.accountAge,
        price: validated.options?.price,
        avgMarketPrice: validated.options?.avgMarketPrice,
      }
    );
    
    const processingTime = Date.now() - startTime;
    
    return createApiResponse<RiskScoreResult>(
      result,
      {
        requestId,
        processingTime,
        rateLimit: { limit: 100, remaining: 98, reset: 3600 },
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
    
    console.error('Risk scoring error:', error);
    return createErrorResponse(
      'Failed to calculate risk score',
      'RISK_CALCULATION_ERROR',
      500,
      requestId
    );
  }
}