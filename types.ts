export interface ProductData {
  name: string;
  description: string;
}

export interface CompetitorData {
  id: number;
  asin: string;
  title: string;
  features: string; // Combined bullet points for simplicity in input
}

export interface GeneratedListing {
  title: string;
  bulletPoints: string[];
  description: string;
  searchTerms: string;
  reasoning: string;
}

export enum AppStep {
  PRODUCT_INFO = 1,
  COMPETITOR_ANALYSIS = 2,
  RESULTS = 3,
}