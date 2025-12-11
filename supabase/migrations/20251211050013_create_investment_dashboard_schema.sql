/*
  # Investment Banking Dashboard Schema

  ## Overview
  This migration creates the database schema for an investment banking recommendation system
  that analyzes growth metrics and provides actionable insights.

  ## New Tables

  ### 1. sectors
  Stores industry sector information
  - `id` (uuid, primary key)
  - `name` (text) - Sector name (e.g., Technology, Healthcare)
  - `description` (text) - Sector description
  - `risk_level` (text) - LOW, MEDIUM, HIGH
  - `created_at` (timestamp)

  ### 2. companies
  Stores company information for analysis
  - `id` (uuid, primary key)
  - `name` (text) - Company name
  - `ticker` (text) - Stock ticker symbol
  - `sector_id` (uuid) - Foreign key to sectors
  - `market_cap` (numeric) - Market capitalization in billions
  - `current_price` (numeric) - Current stock price
  - `description` (text) - Company description
  - `founded_year` (integer) - Year founded
  - `created_at` (timestamp)

  ### 3. performance_metrics
  Stores quarterly performance data
  - `id` (uuid, primary key)
  - `company_id` (uuid) - Foreign key to companies
  - `quarter` (text) - e.g., Q1 2024
  - `year` (integer) - Year
  - `revenue` (numeric) - Revenue in millions
  - `profit` (numeric) - Profit in millions
  - `revenue_growth` (numeric) - Revenue growth percentage
  - `profit_margin` (numeric) - Profit margin percentage
  - `pe_ratio` (numeric) - Price to earnings ratio
  - `created_at` (timestamp)

  ### 4. recommendations
  Stores AI-generated investment recommendations
  - `id` (uuid, primary key)
  - `company_id` (uuid) - Foreign key to companies
  - `recommendation_type` (text) - BUY, HOLD, SELL
  - `confidence_score` (numeric) - 0-100 confidence level
  - `target_price` (numeric) - Projected target price
  - `rationale` (text) - Explanation of recommendation
  - `growth_potential` (numeric) - Expected growth percentage
  - `risk_assessment` (text) - Risk analysis
  - `created_at` (timestamp)

  ## Security
  - Enable RLS on all tables
  - Add policies for authenticated users to read all data
  - Add policies for authenticated users to manage data

  ## Indexes
  - Index on company ticker symbols for fast lookup
  - Index on sector_id for efficient filtering
  - Index on performance metrics by company and year
*/

-- Create sectors table
CREATE TABLE IF NOT EXISTS sectors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text DEFAULT '',
  risk_level text DEFAULT 'MEDIUM' CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH')),
  created_at timestamptz DEFAULT now()
);

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  ticker text UNIQUE NOT NULL,
  sector_id uuid REFERENCES sectors(id) ON DELETE SET NULL,
  market_cap numeric DEFAULT 0,
  current_price numeric DEFAULT 0,
  description text DEFAULT '',
  founded_year integer,
  created_at timestamptz DEFAULT now()
);

-- Create performance_metrics table
CREATE TABLE IF NOT EXISTS performance_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  quarter text NOT NULL,
  year integer NOT NULL,
  revenue numeric DEFAULT 0,
  profit numeric DEFAULT 0,
  revenue_growth numeric DEFAULT 0,
  profit_margin numeric DEFAULT 0,
  pe_ratio numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(company_id, quarter, year)
);

-- Create recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  recommendation_type text NOT NULL CHECK (recommendation_type IN ('BUY', 'HOLD', 'SELL')),
  confidence_score numeric DEFAULT 0 CHECK (confidence_score >= 0 AND confidence_score <= 100),
  target_price numeric DEFAULT 0,
  rationale text DEFAULT '',
  growth_potential numeric DEFAULT 0,
  risk_assessment text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_companies_ticker ON companies(ticker);
CREATE INDEX IF NOT EXISTS idx_companies_sector ON companies(sector_id);
CREATE INDEX IF NOT EXISTS idx_performance_company_year ON performance_metrics(company_id, year);
CREATE INDEX IF NOT EXISTS idx_recommendations_company ON recommendations(company_id);

-- Enable Row Level Security
ALTER TABLE sectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for sectors
CREATE POLICY "Anyone can view sectors"
  ON sectors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert sectors"
  ON sectors FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update sectors"
  ON sectors FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for companies
CREATE POLICY "Anyone can view companies"
  ON companies FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert companies"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update companies"
  ON companies FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for performance_metrics
CREATE POLICY "Anyone can view performance metrics"
  ON performance_metrics FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert performance metrics"
  ON performance_metrics FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update performance metrics"
  ON performance_metrics FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for recommendations
CREATE POLICY "Anyone can view recommendations"
  ON recommendations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert recommendations"
  ON recommendations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update recommendations"
  ON recommendations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
