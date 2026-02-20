import { createHash, randomUUID } from 'crypto';
import { NextResponse } from 'next/server';

export function generateRequestId(): string {
  return randomUUID();
}

export function getRateLimitHeaders(
  limit: number = 100,
  remaining: number = 99,
  reset: number = 3600
): Record<string, string> {
  return {
    'X-RateLimit-Limit': limit.toString(),
    'X-RateLimit-Remaining': remaining.toString(),
    'X-RateLimit-Reset': reset.toString(),
  };
}

export function createApiResponse<T>(
  data: T,
  metadata: {
    requestId: string;
    processingTime: number;
    rateLimit?: { limit: number; remaining: number; reset: number };
  },
  status: number = 200
): NextResponse {
  const headers = new Headers({
    'Content-Type': 'application/json',
    ...getRateLimitHeaders(
      metadata.rateLimit?.limit,
      metadata.rateLimit?.remaining,
      metadata.rateLimit?.reset
    ),
  });

  return NextResponse.json(
    {
      result: data,
      metadata: {
        requestId: metadata.requestId,
        timestamp: new Date(),
        processingTime: metadata.processingTime,
        rateLimit: metadata.rateLimit || { limit: 100, remaining: 99, reset: 3600 },
      },
    },
    { status, headers }
  );
}

export function createErrorResponse(
  error: string,
  code: string,
  status: number = 400,
  requestId: string = generateRequestId()
): NextResponse {
  const headers = new Headers({
    'Content-Type': 'application/json',
    ...getRateLimitHeaders(100, 99, 3600),
  });

  return NextResponse.json(
    {
      error,
      code,
      requestId,
    },
    { status, headers }
  );
}

export function calculatePHash(imageBuffer: Buffer): string {
  const hash = createHash('sha256').update(imageBuffer).digest('hex');
  return hash.substring(0, 16);
}

export function calculateHammingDistance(hash1: string, hash2: string): number {
  if (hash1.length !== hash2.length) {
    throw new Error('Hashes must be of equal length');
  }
  
  let distance = 0;
  for (let i = 0; i < hash1.length; i++) {
    const diff = parseInt(hash1[i], 16) ^ parseInt(hash2[i], 16);
    distance += diff.toString(2).replace(/0/g, '').length;
  }
  return distance;
}

export function similarityFromHamming(distance: number, hashLength: number = 64): number {
  return 1 - (distance / hashLength);
}

export function validateStateCode(state: string): boolean {
  const states = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];
  return states.includes(state.toUpperCase());
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}