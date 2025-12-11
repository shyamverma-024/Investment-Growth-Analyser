import { TrendingUp, TrendingDown, DollarSign, Target, AlertCircle } from 'lucide-react';

type KPIData = {
  totalCompanies: number;
  avgGrowth: number;
  strongBuys: number;
  totalMarketCap: number;
  topPerformer: string;
  avgConfidence: number;
};

type KPICardsProps = {
  data: KPIData;
};

export default function KPICards({ data }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Companies</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data.totalCompanies}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg Revenue Growth</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data.avgGrowth.toFixed(1)}%</p>
          </div>
          <div className={`p-3 rounded-lg ${data.avgGrowth >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
            {data.avgGrowth >= 0 ? (
              <TrendingUp className="w-6 h-6 text-green-600" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-600" />
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Strong Buy Signals</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data.strongBuys}</p>
          </div>
          <div className="bg-emerald-100 p-3 rounded-lg">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Market Cap</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">${data.totalMarketCap.toFixed(1)}B</p>
          </div>
          <div className="bg-amber-100 p-3 rounded-lg">
            <DollarSign className="w-6 h-6 text-amber-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Top Performer</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{data.topPerformer}</p>
          </div>
          <div className="bg-violet-100 p-3 rounded-lg">
            <Target className="w-6 h-6 text-violet-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg Confidence</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{data.avgConfidence.toFixed(0)}%</p>
          </div>
          <div className="bg-cyan-100 p-3 rounded-lg">
            <AlertCircle className="w-6 h-6 text-cyan-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
