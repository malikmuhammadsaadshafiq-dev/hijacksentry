import { NextRequest } from 'next/server';
import { z } from 'zod';
import { BuyBoxAnalytics, BuyBoxEvent } from '@/lib/types';
import { createApiResponse, createErrorResponse, generateRequestId } from '@/lib/utils';

const timelineSchema = z.object({
  input: z.string().min(10).max(10).regex(/^[A-Z0-9]{10}$/, 'Invalid ASIN format'),
  options: z.object({
    startDate: z.string().datetime().or(z.date()).optional(),
    endDate: z.string().datetime().or(z.date()).optional(),
    currency: z.string().default('USD'),
    dailySalesEstimate: z.number().optional().default(50),
  }).optional(),
});

function generateBuyBoxTimeline(
  asin: string, 
  startDate: Date, 
  endDate: Date,
  dailySalesEstimate: number
): BuyBoxAnalytics {
  const events: BuyBoxEvent[] = [];
  const sellerStats: Record<string, { totalTime: number; percentage: number; estimatedRevenue: number }> = {};
  
  const sellers = [
    { id: 'AUTH001', name: 'Authorized Brand Store', price: 29.99 },
    { id: 'HIJACK001', name: 'Suspicious Seller A', price: 24.99 },
    { id: 'HIJACK002', name: 'Discount Hub', price: 27.99 },
  ];
  
  let currentTime = new Date(startDate);
  let currentSeller = sellers[0];
  let lastChangeTime = new Date(startDate);
  
  while (currentTime < endDate) {
    if (Math.random() > 0.7) {
      const newSeller = sellers[Math.floor(Math.random() * sellers.length)];
      if (newSeller.id !== currentSeller.id) {
        const duration = (currentTime.getTime() - lastChangeTime.getTime()) / (1000 * 60);
        
        events.push({
          timestamp: new Date(currentTime),
          sellerId: newSeller.id,
          sellerName: newSeller.name,
          price: newSeller.price,
          duration: 0,
          revenueImpact: 0,
          eventType: currentSeller.id === 'AUTH001' ? 'LOST' : 'GAINED',
        });
        
        if (events.length > 1) {
          events[events.length - 2].duration = duration;
          const hoursOwned = duration / 60;
          const revenue = hoursOwned * (dailySalesEstimate / 24) * currentSeller.price;
          events[events.length - 2].revenueImpact = parseFloat(revenue.toFixed(2));
          
          if (!sellerStats[currentSeller.id]) {
            sellerStats[currentSeller.id] = { totalTime: 0, percentage: 0, estimatedRevenue: 0 };
          }
          sellerStats[currentSeller.id].totalTime += duration;
          sellerStats[currentSeller.id].estimatedRevenue += revenue;
        }
        
        currentSeller = newSeller;
        lastChangeTime = new Date(currentTime);
      }
    }
    
    currentTime = new Date(currentTime.getTime() + 2 * 60 * 60 * 1000);
  }
  
  const totalTime = endDate.getTime() - startDate.getTime();
  Object.keys(sellerStats).forEach(key => {
    sellerStats[key].percentage = parseFloat(((sellerStats[key].totalTime / totalTime) * 100).toFixed(2));
    sellerStats[key].estimatedRevenue = parseFloat(sellerStats[key].estimatedRevenue.toFixed(2));
  });
  
  const totalRevenueImpact = events
    .filter(e => e.eventType === 'LOST')
    .reduce((sum, e) => sum + e.revenueImpact, 0);
  
  return {
    asin,
    totalEvents: events.length,
    ownershipTimeline: events,
    sellerStats,
    totalRevenueImpact: parseFloat(totalRevenueImpact.toFixed(2)),
    generatedAt: new Date(),
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = generateRequestId();
  
  try {
    const body = await request.json();
    const validated = timelineSchema.parse(body);
    
    const asin = validated.input;
    const endDate = validated.options?.endDate ? new Date(validated.options.endDate) : new Date();
    const startDate = validated.options?.startDate 
      ? new Date(validated.options.startDate) 
      : new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    if (startDate > endDate) {
      return createErrorResponse(
        'Start date must be before end date',
        'INVALID_DATE_RANGE',
        400,
        requestId
      );
    }
    
    const dailySalesEstimate = validated.options?.dailySalesEstimate || 50;
    
    const result = generateBuyBoxTimeline(asin, startDate, endDate, dailySalesEstimate);
    
    const processingTime = Date.now() - startTime;
    
    return createApiResponse<BuyBoxAnalytics>(
      result,
      {
        requestId,
        processingTime,
        rateLimit: { limit: 100, remaining: 97, reset: 3600 },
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
    
    console.error('Timeline generation error:', error);
    return createErrorResponse(
      'Failed to generate buy box timeline',
      'TIMELINE_ERROR',
      500,
      requestId
    );
  }
}