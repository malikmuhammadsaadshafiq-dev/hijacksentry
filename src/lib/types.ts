export interface ASINMonitoringInput {
  asin: string;
  marketplace?: string;
  pollInterval?: number;
}

export interface Offer {
  sellerId: string;
  sellerName: string;
  price: number;
  currency: string;
  condition: string;
  isFBA: boolean;
  quantity?: number;
  isBuyBoxWinner: boolean;
  timestamp: Date;
}

export interface BuyBoxChange {
  timestamp: Date;
  previousSeller: string | null;
  newSeller: string;
  priceChange: number;
}

export interface MonitoringResult {
  asin: string;
  currentOffers: Offer[];
  buyBoxWinner: Offer | null;
  newOffersDetected: Offer[];
  buyBoxChanges: BuyBoxChange[];
  lastUpdated: Date;
}

export interface RiskScoringInput {
  sellerId: string;
  asin?: string;
  sellerName?: string;
  inventory?: number;
  feedbackRating?: number;
  accountAge?: number;
  price?: number;
  avgMarketPrice?: number;
}

export interface RiskFactor {
  type: 'COUNTERFEIT_DB' | 'INVENTORY_PATTERN' | 'ACCOUNT_AGE' | 'FEEDBACK_RATING' | 'PRICE_ANOMALY';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  score: number;
}

export interface RiskScoreResult {
  sellerId: string;
  overallScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  factors: RiskFactor[];
  recommendations: string[];
  lastAnalyzed: Date;
}

export interface CeaseAndDesistInput {
  sellerInfo: {
    sellerId: string;
    sellerName: string;
    email?: string;
    address?: string;
  };
  violationDetails: {
    asin: string;
    productName: string;
    infringementType: 'COUNTERFEIT' | 'UNAUTHORIZED' | 'IP_VIOLATION';
    evidenceUrls?: string[];
  };
  legalConfig: {
    state: string;
    brandName: string;
    brandOwner: string;
    attorneyName?: string;
    attorneyEmail?: string;
  };
  deliveryConfig: {
    sendEmail: boolean;
    recipientEmail?: string;
    ccEmails?: string[];
  };
}

export interface CeaseAndDesistResult {
  pdfUrl: string;
  documentId: string;
  emailStatus?: 'SENT' | 'DELIVERED' | 'FAILED' | 'PENDING';
  emailTrackingId?: string;
  generatedAt: Date;
  expiresAt: Date;
}

export interface BuyBoxEvent {
  timestamp: Date;
  sellerId: string;
  sellerName: string;
  price: number;
  duration: number;
  revenueImpact: number;
  eventType: 'GAINED' | 'LOST' | 'PRICE_CHANGE';
}

export interface BuyBoxAnalytics {
  asin: string;
  totalEvents: number;
  ownershipTimeline: BuyBoxEvent[];
  sellerStats: Record<string, {
    totalTime: number;
    percentage: number;
    estimatedRevenue: number;
  }>;
  totalRevenueImpact: number;
  generatedAt: Date;
}

export interface CounterfeitDetectionInput {
  referenceImage: string;
  targetImage: string;
  threshold?: number;
}

export interface CounterfeitResult {
  similarityScore: number;
  isCounterfeit: boolean;
  confidence: number;
  matchedRegions: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    similarity: number;
  }>;
  analysisMethod: 'PHASH' | 'FEATURE_MATCHING';
  processedAt: Date;
}

export interface ApiMetadata {
  requestId: string;
  timestamp: Date;
  processingTime: number;
  rateLimit: {
    limit: number;
    remaining: number;
    reset: number;
  };
}

export interface ApiResponse<T> {
  result: T;
  metadata: ApiMetadata;
}

export interface ApiError {
  error: string;
  code: string;
  requestId: string;
}