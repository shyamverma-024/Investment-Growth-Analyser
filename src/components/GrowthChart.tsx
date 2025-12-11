import { BarChart3 } from 'lucide-react';

type ChartData = {
  company: string;
  ticker: string;
  growth: number;
  revenue: number;
  color: string;
};

type GrowthChartProps = {
  data: ChartData[];
  title: string;
};

export default function GrowthChart({ data, title }: GrowthChartProps) {
  const maxValue = Math.max(...data.map(d => Math.abs(d.growth)));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <BarChart3 className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900">{item.ticker}</span>
                <span className="text-gray-500">{item.company}</span>
              </div>
              <span className={`font-semibold ${item.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {item.growth >= 0 ? '+' : ''}{item.growth.toFixed(1)}%
              </span>
            </div>

            <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
              <div
                className={`absolute h-full rounded-lg transition-all duration-500 ${item.color}`}
                style={{
                  width: `${(Math.abs(item.growth) / maxValue) * 100}%`,
                  left: item.growth < 0 ? 'auto' : '0',
                  right: item.growth < 0 ? '0' : 'auto'
                }}
              />
              <div className="absolute inset-0 flex items-center px-3">
                <span className="text-xs font-medium text-gray-700">
                  ${item.revenue.toFixed(1)}B Revenue
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
