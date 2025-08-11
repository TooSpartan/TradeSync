interface SummaryCardsProps {
  patrimonio: { value: number; change: number };
  funding: { value: number; change: number };
  proximoPayout: { value: number; days: number };
  contas: { active: number; total: number };
}

export default function SummaryCards({ patrimonio, funding, proximoPayout, contas }: SummaryCardsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getChangeIndicator = (change: number) => {
    if (change > 0) return { text: `+${change.toFixed(1)}%`, className: 'status-positive' };
    if (change < 0) return { text: `${change.toFixed(1)}%`, className: 'status-negative' };
    return { text: '0.0%', className: 'status-neutral' };
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Patrimônio Card */}
      <div className="gradient-emerald rounded-xl p-6 text-white shadow-xl" data-testid="card-patrimonio">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <span className="text-2xl">💰</span>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getChangeIndicator(patrimonio.change).className}`}>
            {getChangeIndicator(patrimonio.change).text}
          </span>
        </div>
        <h3 className="text-sm font-medium text-emerald-100 mb-1">Patrimônio</h3>
        <p className="text-3xl font-bold" data-testid="value-patrimonio">{formatCurrency(patrimonio.value)}</p>
        <p className="text-sm text-emerald-200 mt-2">Earnings this period</p>
      </div>

      {/* Funding Card */}
      <div className="gradient-blue rounded-xl p-6 text-white shadow-xl" data-testid="card-funding">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <span className="text-2xl">📊</span>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getChangeIndicator(funding.change).className}`}>
            {getChangeIndicator(funding.change).text}
          </span>
        </div>
        <h3 className="text-sm font-medium text-blue-100 mb-1">Funding</h3>
        <p className="text-3xl font-bold" data-testid="value-funding">{formatCurrency(funding.value)}</p>
        <p className="text-sm text-blue-200 mt-2">Total funding + equity</p>
      </div>

      {/* Próximo Payout Card */}
      <div className="gradient-purple rounded-xl p-6 text-white shadow-xl" data-testid="card-proximo-payout">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <span className="text-2xl">⏰</span>
          </div>
        </div>
        <h3 className="text-sm font-medium text-purple-100 mb-1">Próximo Payout</h3>
        <p className="text-3xl font-bold" data-testid="value-proximo-payout">{formatCurrency(proximoPayout.value)}</p>
        <p className="text-sm text-purple-200 mt-2">Expected in {proximoPayout.days} days</p>
      </div>

      {/* Contas Card */}
      <div className="gradient-orange rounded-xl p-6 text-white shadow-xl" data-testid="card-contas">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <span className="text-2xl">🏦</span>
          </div>
        </div>
        <h3 className="text-sm font-medium text-orange-100 mb-1">Contas</h3>
        <p className="text-3xl font-bold" data-testid="value-contas">{contas.active}</p>
        <p className="text-sm text-orange-200 mt-2">Active accounts</p>
      </div>
    </div>
  );
}
