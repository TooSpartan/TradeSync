import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DataAnalysisSectionProps {
  categoryData: Array<{ name: string; value: number; percentage: number; color: string; icon: string }>;
  recentPayouts: Array<{
    id: string;
    date: string;
    category: string;
    value: number;
    method: string;
    status: string;
    icon: string;
  }>;
}

export default function DataAnalysisSection({ categoryData, recentPayouts }: DataAnalysisSectionProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Funding por Categoria */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700" data-testid="section-funding-categoria">
        <h3 className="text-lg font-semibold mb-6 text-slate-200">Funding por Categoria</h3>
        
        {/* Pie Chart */}
        <div className="h-64 mb-6 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number) => [formatCurrency(value), 'Valor']}
                labelStyle={{ color: '#CBD5E1' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* Data Table */}
        <div className="space-y-3">
          {categoryData.map((item, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-slate-700 last:border-b-0" data-testid={`category-row-${index}`}>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm font-medium">{item.icon} {item.name}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold" data-testid={`category-value-${index}`}>{formatCurrency(item.value)}</div>
                <div className="text-xs text-slate-400" data-testid={`category-percentage-${index}`}>{item.percentage}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payouts Recentes */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700" data-testid="section-payouts-recentes">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-200">Payouts Recentes</h3>
          <a href="#" className="text-blue-400 hover:text-blue-300 text-sm font-medium" data-testid="link-view-all-payouts">Ver todos →</a>
        </div>
        
        {/* Enhanced Payouts Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">Data</th>
                <th className="text-left py-3 text-slate-400 font-medium">Categoria</th>
                <th className="text-left py-3 text-slate-400 font-medium">Valor</th>
                <th className="text-left py-3 text-slate-400 font-medium">Método</th>
                <th className="text-left py-3 text-slate-400 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentPayouts.map((payout, index) => (
                <tr key={payout.id} data-testid={`payout-row-${index}`}>
                  <td className="py-3 text-slate-300" data-testid={`payout-date-${index}`}>{payout.date}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <span>{payout.icon}</span>
                      <span className="text-slate-300 text-xs" data-testid={`payout-category-${index}`}>{payout.category}</span>
                    </div>
                  </td>
                  <td className="py-3 font-semibold text-emerald-400" data-testid={`payout-value-${index}`}>{formatCurrency(payout.value)}</td>
                  <td className="py-3 text-slate-300" data-testid={`payout-method-${index}`}>{payout.method}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      payout.status === 'Completed' ? 'bg-emerald-900 text-emerald-400' : 'bg-yellow-900 text-yellow-400'
                    }`} data-testid={`payout-status-${index}`}>
                      {payout.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
