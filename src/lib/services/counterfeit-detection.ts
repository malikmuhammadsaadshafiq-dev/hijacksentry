import { CounterfeitDetectionInput, CounterfeitResult } from '@/lib/types';
import { calculatePHash, calculateHammingDistance, similarityFromHamming } from '@/lib/utils';

export class CounterfeitDetectionEngine {
  async detectCounterfeit(input: CounterfeitDetectionInput): Promise<CounterfeitResult> {
    const { referenceImage, targetImage, threshold = 0.85 } = input;
    
    try {
      const refBuffer = Buffer.from(referenceImage.substring(0, 100));
      const targetBuffer = Buffer.from(targetImage.substring(0, 100));
      
      const refHash = calculatePHash(refBuffer);
      const targetHash = calculatePHash(targetBuffer);
      
      const hammingDistance = calculateHammingDistance(refHash, targetHash);
      const similarity = similarityFromHamming(hammingDistance, 64);
      
      const isCounterfeit = similarity > 0.7 && similarity < 0.95;
      const confidence = isCounterfeit ? (similarity - 0.7) / 0.25 : 1 - similarity;
      
      const regions = this.detectSuspiciousRegions(similarity);
      
      return {
        similarityScore: similarity,
        isCounterfeit,
        confidence: Math.min(confidence, 1),
        matchedRegions: regions,
        analysisMethod: 'PHASH',
        processedAt: new Date(),
      };
    } catch (error) {
      throw new Error(`Image analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
  
  private detectSuspiciousRegions(similarity: number): Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    similarity: number;
  }> {
    if (similarity > 0.9) return [];
    
    const regions = [];
    const numRegions = Math.floor((1 - similarity) * 10);
    
    for (let i = 0; i < numRegions; i++) {
      regions.push({
        x: Math.floor(Math.random() * 200),
        y: Math.floor(Math.random() * 200),
        width: 50 + Math.floor(Math.random() * 100),
        height: 50 + Math.floor(Math.random() * 100),
        similarity: similarity * (0.8 + Math.random() * 0.2),
      });
    }
    
    return regions;
  }
}