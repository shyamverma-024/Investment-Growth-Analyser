import { useState, useEffect } from 'react';
import { BarChart3, RefreshCw } from 'lucide-react';
import { supabase, Company, Sector, PerformanceMetric, Recommendation } from '../lib/supabase';
import KPICards from './KPICards';
import GrowthChart from './GrowthChart';
import RecommendationsPanel from './RecommendationsPanel';
import CompaniesTable from './CompaniesTable';

type CompanyWithSector = Company & {
  sector: Sector | null;
};

type RecommendationWithCompany = Recommendation & {
  company: Company;
};

export default function Dashboard() {
  const [companies, setCompanies] = useState<CompanyWithSector[]>([]);
  const [recommendations, setRecommendations] = useState<RecommendationWithCompany[]>([]);
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [companiesRes, recsRes, metricsRes] = await Promise.all([
        supabase
          .from('companies')
          .select(`
            *,
            sector:sectors(*)
          `),
        supabase
          .from('recommendations')
          .select(`
            *,
            company:companies(*)
          `)
          .order('confidence_score', { ascending: false })
          .limit(10),
        supabase
          .from('performance_metrics')
          .select('*')
          .order('year', { ascending: false })
      ]);

      if (companiesRes.data) setCompanies(companiesRes.data as CompanyWithSector[]);
      if (recsRes.data) setRecommendations(recsRes.data as RecommendationWithCompany[]);
      if (metricsRes.data) setMetrics(metricsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateKPIs = () => {
    const latestMetrics = metrics.filter(m => m.year === 2024);
    const avgGrowth = latestMetrics.length > 0
      ? latestMetrics.reduce((sum, m) => sum + m.revenue_growth, 0) / latestMetrics.length
      : 0;

    const strongBuys = recommendations.filter(
      r => r.recommendation_type === 'BUY' && r.confidence_score >= 75
    ).length;

    const totalMarketCap = companies.reduce((sum, c) => sum + c.market_cap, 0);

    const topPerformerMetric = latestMetrics.reduce((max, m) =>
      m.revenue_growth > max.revenue_growth ? m : max
    , latestMetrics[0] || { revenue_growth: 0, company_id: '' });

    const topPerformer = companies.find(c => c.id === topPerformerMetric?.company_id)?.ticker || 'N/A';

    const avgConfidence = recommendations.length > 0
      ? recommendations.reduce((sum, r) => sum + r.confidence_score, 0) / recommendations.length
      : 0;

    return {
      totalCompanies: companies.length,
      avgGrowth,
      strongBuys,
      totalMarketCap,
      topPerformer,
      avgConfidence
    };
  };

  const getChartData = () => {
    const latestMetrics = metrics.filter(m => m.year === 2024 && m.quarter === 'Q2 2024');

    return latestMetrics
      .map(m => {
        const company = companies.find(c => c.id === m.company_id);
        return {
          company: company?.name || '',
          ticker: company?.ticker || '',
          growth: m.revenue_growth,
          revenue: m.revenue / 1000,
          color: m.revenue_growth >= 0 ? 'bg-green-500' : 'bg-red-500'
        };
      })
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 8);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />
          <p className="text-gray-600 font-medium">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Investment Dashboard</h1>
              <p className="text-gray-600">Real-time growth analysis and recommendations for investment banking</p>
            </div>
            <button
              onClick={loadData}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <KPICards data={calculateKPIs()} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GrowthChart data={getChartData()} title="Revenue Growth by Company (Q2 2024)" />
            <RecommendationsPanel recommendations={recommendations} />
          </div>

          <CompaniesTable companies={companies} />
        </div>
      </div>
    </div>
  );
}
