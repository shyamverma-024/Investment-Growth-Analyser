import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Sector = {
  id: string;
  name: string;
  description: string;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  created_at: string;
};

export type Company = {
  id: string;
  name: string;
  ticker: string;
  sector_id: string;
  market_cap: number;
  current_price: number;
  description: string;
  founded_year: number;
  created_at: string;
};

export type PerformanceMetric = {
  id: string;
  company_id: string;
  quarter: string;
  year: number;
  revenue: number;
  profit: number;
  revenue_growth: number;
  profit_margin: number;
  pe_ratio: number;
  created_at: string;
};

export type Recommendation = {
  id: string;
  company_id: string;
  recommendation_type: 'BUY' | 'HOLD' | 'SELL';
  confidence_score: number;
  target_price: number;
  rationale: string;
  growth_potential: number;
  risk_assessment: string;
  created_at: string;
};
