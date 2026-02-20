import { Offer, BuyBoxChange, MonitoringResult } from '@/lib/types';
import { sleep } from '@/lib/utils';

export class AmazonSPAPIClient {
  private accessToken: string;
  private baseUrl: string;
  
  constructor() {
    this.accessToken = process.env.AMAZON_SP_API_TOKEN || '';
    this.baseUrl = 'https://sellingpartnerapi-na.amazon.com';
  }

  async getCompetitivePricing(asin: string, marketplaceId: string = 'ATVPDKIKX0DER'): Promise<Offer[]> {
    await sleep(100);
    
    const mockSellers = [
      { id: 'A2Q3JZXNO8JRYX', name: 'Authorized Reseller LLC', isFBA: true, rating: 98, inventory: 150 },
      { id: 'A1Z2X3C4V5B6N7', name: 'Discount Goods Inc', isFBA: false, rating: 85, inventory: 45 },
      { id: 'A9M8N7B6V5C4X3', name: 'Global Traders', isFBA: true, rating: 72, inventory: 1200 },
    ];
    
    const basePrice = 29.99;
    
    return mockSellers.map((seller, index) => ({
      sellerId: seller.id,
      sellerName: seller.name,
      price: parseFloat((basePrice + (index * 2.5) - (seller.isFBA ? 0 : 5)).toFixed(2)),
      currency: 'USD',
      condition: 'New',
      isFBA: seller.isFBA,
      quantity: seller.inventory,
      isBuyBoxWinner: index === 0,
      timestamp: new Date(),
    }));
  }

  async pollASIN(asin: string, previousOffers: Offer[] = []): Promise<MonitoringResult> {
    const currentOffers = await this.getCompetitivePricing(asin);
    const currentBuyBoxWinner = currentOffers.find(o => o.isBuyBoxWinner) || null;
    const previousBuyBoxWinner = previousOffers.find(o => o.isBuyBoxWinner);
    
    const newOffersDetected: Offer[] = [];
    const buyBoxChanges: BuyBoxChange[] = [];
    
    currentOffers.forEach(offer => {
      const existing = previousOffers.find(o => o.sellerId === offer.sellerId);
      if (!existing) {
        newOffersDetected.push(offer);
      }
    });
    
    if (currentBuyBoxWinner && previousBuyBoxWinner) {
      if (currentBuyBoxWinner.sellerId !== previousBuyBoxWinner.sellerId) {
        buyBoxChanges.push({
          timestamp: new Date(),
          previousSeller: previousBuyBoxWinner.sellerId,
          newSeller: currentBuyBoxWinner.sellerId,
          priceChange: parseFloat((currentBuyBoxWinner.price - previousBuyBoxWinner.price).toFixed(2)),
        });
      }
    }
    
    return {
      asin,
      currentOffers,
      buyBoxWinner: currentBuyBoxWinner,
      newOffersDetected,
      buyBoxChanges,
      lastUpdated: new Date(),
    };
  }
  
  async getHistoricalBuyBoxData(asin: string, days: number = 7): Promise<MonitoringResult[]> {
    const results: MonitoringResult[] = [];
    const now = new Date();
    
    for (let i = 0; i < days * 12; i++) {
      const timestamp = new Date(now.getTime() - (i * 2 * 60 * 60 * 1000));
      const mockData = await this.getCompetitivePricing(asin);
      
      results.push({
        asin,
        currentOffers: mockData.map(o => ({ ...o, timestamp })),
        buyBoxWinner: mockData.find(o => o.isBuyBoxWinner) || null,
        newOffersDetected: [],
        buyBoxChanges: [],
        lastUpdated: timestamp,
      });
    }
    
    return results.reverse();
  }
}