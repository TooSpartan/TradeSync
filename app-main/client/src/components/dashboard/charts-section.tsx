import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartsSectionProps {
  patrimonioData: Array<{ month: string; value: number }>;
  fundingData: Array<{ name: string; value: number; color: string }>;
}

export default function ChartsSection({ patrimonioData, fundingData }: ChartsSectionProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatYAxisTick = (value: number) => {
    return '$' + (value / 1000) + 'k';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Patrimônio Chart */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700" data-testid="chart-patrimonio">
        <h3 className="text-lg font-semibold mb-4 text-slate-200">Patrimônio ao Longo do Tempo</h3>
        <div className="h-80 relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={patrimonioData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="#94A3B8"
                fontSize={12}
              />
              <YAxis 
                stroke="#94A3B8"
                fontSize={12}
                tickFormatter={formatYAxisTick}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number) => [formatCurrency(value), 'Patrimônio']}
                labelStyle={{ color: '#CBD5E1' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#10B981" 
                strokeWidth={3}
                fill="rgba(16, 185, 129, 0.1)"
                dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10B981', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Funding Chart */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700" data-testid="chart-funding">
        <h3 className="text-lg font-semibold mb-4 text-slate-200">Funding por Conta</h3>
        <div className="h-80 relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fundingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="#94A3B8"
                fontSize={12}
              />
              <YAxis 
                stroke="#94A3B8"
                fontSize={12}
                tickFormatter={formatYAxisTick}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number) => [formatCurrency(value), 'Funding']}
                labelStyle={{ color: '#CBD5E1' }}
              />
              <Bar 
                dataKey="value" 
                fill="#3B82F6"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
