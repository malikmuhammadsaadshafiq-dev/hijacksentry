import { RiskScoreResult, RiskFactor } from '@/lib/types';

const COUNTERFEIT_DB = new Set([
  'SELLER999',
  'BADACTOR123',
  'COUNTERFEIT01',
  'FAKEGOODS LLC',
  'A2Q3JY9NO8JRZZ',
]);

export class RiskScoringEngine {
  async calculateRiskScore(
    sellerId: string,
    sellerName: string = '',
    additionalData?: {
      inventory?: number;
      feedbackRating?: number;
      accountAge?: number;
      price?: number;
      avgMarketPrice?: number;
    }
  ): Promise<RiskScoreResult> {
    const factors: RiskFactor[] = [];
    let totalScore = 0;
    
    if (COUNTERFEIT_DB.has(sellerId) || COUNTERFEIT_DB.has(sellerName)) {
      factors.push({
        type: 'COUNTERFEIT_DB',
        severity: 'CRITICAL',
        description: 'Seller found in known counterfeit database',
        score: 40,
      });
      totalScore += 40;
    }
    
    if (additionalData) {
      const { inventory, feedbackRating, accountAge, price, avgMarketPrice } = additionalData;
      
      if (inventory !== undefined && feedbackRating !== undefined) {
        if (inventory > 1000 && feedbackRating < 90) {
          factors.push({
            type: 'INVENTORY_PATTERN',
            severity: 'HIGH',
            description: 'High inventory volume with low feedback rating',
            score: 25,
          });
          totalScore += 25;
        }
      }
      
      if (accountAge !== undefined && inventory !== undefined) {
        if (accountAge < 30 && inventory > 500) {
          factors.push({
            type: 'ACCOUNT_AGE',
            severity: 'MEDIUM',
            description: 'New account with unusually high inventory',
            score: 20,
          });
          totalScore += 20;
        }
      }
      
      if (price !== undefined && avgMarketPrice !== undefined && avgMarketPrice > 0) {
        if (price < avgMarketPrice * 0.6) {
          factors.push({
            type: 'PRICE_ANOMALY',
            severity: 'HIGH',
            description: 'Pricing significantly below market average (potential counterfeit)',
            score: 30,
          });
          totalScore += 30;
        }
      }
      
      if (feedbackRating !== undefined && feedbackRating < 85) {
        factors.push({
          type: 'FEEDBACK_RATING',
          severity: 'LOW',
          description: `Low feedback rating: ${feedbackRating}%`,
          score: 10,
        });
        totalScore += 10;
      }
    }
    
    totalScore = Math.min(totalScore, 100);
    
    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
    if (totalScore >= 80) riskLevel = 'CRITICAL';
    else if (totalScore >= 60) riskLevel = 'HIGH';
    else if (totalScore >= 30) riskLevel = 'MEDIUM';
    
    const recommendations: string[] = [];
    if (riskLevel === 'CRITICAL') {
      recommendations.push('Immediate cease and desist recommended');
      recommendations.push('Prepare Brand Registry complaint');
      recommendations.push('Document all listings for evidence');
    } else if (riskLevel === 'HIGH') {
      recommendations.push('Send warning letter');
      recommendations.push('Monitor inventory levels closely');
      recommendations.push('Verify authenticity of products');
    } else if (riskLevel === 'MEDIUM') {
      recommendations.push('Add to watch list');
      recommendations.push('Weekly monitoring recommended');
    }
    
    return {
      sellerId,
      overallScore: totalScore,
      riskLevel,
      factors,
      recommendations,
      lastAnalyzed: new Date(),
    };
  }
}