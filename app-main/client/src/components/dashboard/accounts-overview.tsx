interface Account {
  id: string;
  name: string;
  type: string;
  icon: string;
  balance: number;
  split: number;
  currency: string;
  status: 'active' | 'paused';
}

interface AccountsOverviewProps {
  accounts: Account[];
}

export default function AccountsOverview({ accounts }: AccountsOverviewProps) {
  const formatCurrency = (value: number, currency: string) => {
    const localeMap: { [key: string]: string } = {
      'USD': 'en-US',
      'BRL': 'pt-BR'
    };
    
    return new Intl.NumberFormat(localeMap[currency] || 'en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700" data-testid="section-accounts-overview">
      <h3 className="text-lg font-semibold mb-6 text-slate-200">Visão Geral das Contas</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {accounts.map((account, index) => (
          <div 
            key={account.id} 
            className={`bg-slate-700 rounded-lg p-4 ${account.status === 'paused' ? 'opacity-60' : ''}`}
            data-testid={`account-card-${index}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{account.icon}</span>
              <div>
                <h4 className="font-medium text-slate-200" data-testid={`account-name-${index}`}>{account.name}</h4>
                <p className="text-xs text-slate-400" data-testid={`account-type-${index}`}>
                  {account.type}{account.status === 'paused' ? ' - Paused' : ''}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Balance:</span>
                <span className="font-medium text-emerald-400" data-testid={`account-balance-${index}`}>
                  {formatCurrency(account.balance, account.currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Split:</span>
                <span className="font-medium" data-testid={`account-split-${index}`}>{account.split}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
