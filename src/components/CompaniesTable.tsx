import { useState } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';
import { Company, Sector } from '../lib/supabase';

type CompanyWithSector = Company & {
  sector: Sector | null;
};

type CompaniesTableProps = {
  companies: CompanyWithSector[];
};

export default function CompaniesTable({ companies }: CompaniesTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof Company>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: keyof Company) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedCompanies = companies
    .filter(company =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.sector?.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Companies Overview</h3>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('ticker')}
                  className="flex items-center space-x-1 font-semibold text-gray-700 hover:text-gray-900"
                >
                  <span>Ticker</span>
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 font-semibold text-gray-700 hover:text-gray-900"
                >
                  <span>Company</span>
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <span className="font-semibold text-gray-700">Sector</span>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('market_cap')}
                  className="flex items-center justify-end space-x-1 font-semibold text-gray-700 hover:text-gray-900 ml-auto"
                >
                  <span>Market Cap</span>
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('current_price')}
                  className="flex items-center justify-end space-x-1 font-semibold text-gray-700 hover:text-gray-900 ml-auto"
                >
                  <span>Price</span>
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <span className="font-semibold text-gray-700">Founded</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedCompanies.map((company) => (
              <tr
                key={company.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className="font-mono font-semibold text-blue-600">{company.ticker}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium text-gray-900">{company.name}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                    {company.sector?.name || 'N/A'}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-gray-900">${company.market_cap.toFixed(2)}B</span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="font-medium text-gray-900">${company.current_price.toFixed(2)}</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="text-gray-600">{company.founded_year}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSortedCompanies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No companies found matching your search.</p>
        </div>
      )}
    </div>
  );
}
