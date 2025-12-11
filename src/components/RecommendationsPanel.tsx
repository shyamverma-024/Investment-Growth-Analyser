import { TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { Recommendation, Company } from '../lib/supabase';

type RecommendationWithCompany = Recommendation & {
  company: Company;
};

type RecommendationsPanelProps = {
  recommendations: RecommendationWithCompany[];
};

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  const getRecommendationColor = (type: string) => {
    switch (type) {
      case 'BUY':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'SELL':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'HOLD':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'BUY':
        return <TrendingUp className="w-4 h-4" />;
      case 'SELL':
        return <TrendingDown className="w-4 h-4" />;
      case 'HOLD':
        return <Minus className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Investment Recommendations</h3>

      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{rec.company.ticker}</h4>
                  <span className="text-sm text-gray-600">{rec.company.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getRecommendationColor(rec.recommendation_type)}`}>
                    {getRecommendationIcon(rec.recommendation_type)}
                    <span>{rec.recommendation_type}</span>
                  </span>
                  <span className="text-xs text-gray-500">
                    Confidence: {rec.confidence_score.toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-600">Target Price</p>
                <p className="text-lg font-bold text-gray-900">${rec.target_price.toFixed(2)}</p>
                <p className="text-xs text-green-600">+{rec.growth_potential.toFixed(1)}% upside</p>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <p className="text-xs font-medium text-gray-600 mb-1">Rationale</p>
                <p className="text-sm text-gray-700">{rec.rationale}</p>
              </div>

              {rec.risk_assessment && (
                <div className="flex items-start space-x-2 bg-amber-50 border border-amber-200 rounded-lg p-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-amber-900">Risk Assessment</p>
                    <p className="text-xs text-amber-700">{rec.risk_assessment}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
