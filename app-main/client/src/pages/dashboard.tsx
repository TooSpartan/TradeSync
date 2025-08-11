import { useState, useMemo } from "react";
import Navigation from "@/components/layout/navigation";
import StickyFilters from "@/components/layout/sticky-filters";
import SummaryCards from "@/components/dashboard/summary-cards";
import ChartsSection from "@/components/dashboard/charts-section";
import DataAnalysisSection from "@/components/dashboard/data-analysis-section";
import AccountsOverview from "@/components/dashboard/accounts-overview";

// Sample data - in a real app, this would come from API calls
const sampleAccounts = [
  {
    id: '1',
    name: 'Alpha Prop - Futuros',
    type: 'Funded Account',
    icon: '🏦',
    balance: 48000,
    split: 80,
    currency: 'USD',
    status: 'active' as const,
    category: 'futuros'
  },
  {
    id: '2',
    name: 'Omega Prop - Forex',
    type: 'Challenge',
    icon: '💱',
    balance: 12000,
    split: 75,
    currency: 'USD',
    status: 'active' as const,
    category: 'forex'
  },
  {
    id: '3',
    name: 'My Personal',
    type: 'Personal Account',
    icon: '👤',
    balance: 18000,
    split: 100,
    currency: 'BRL',
    status: 'active' as const,
    category: 'pessoal'
  },
  {
    id: '4',
    name: 'CryptoHive',
    type: 'Funded - Paused',
    icon: '₿',
    balance: 9200,
    split: 70,
    currency: 'USD',
    status: 'paused' as const,
    category: 'cripto'
  }
];

const samplePayouts = [
  {
    id: '1',
    date: '07/08',
    category: 'Futuros',
    value: 2500,
    method: 'Bank Wire',
    status: 'Completed',
    icon: '📈'
  },
  {
    id: '2',
    date: '03/08',
    category: 'Forex',
    value: 1200,
    method: 'Wise',
    status: 'Completed',
    icon: '💱'
  },
  {
    id: '3',
    date: '20/07',
    category: 'Pessoal',
    value: 3000,
    method: 'PIX',
    status: 'Completed',
    icon: '👤'
  },
  {
    id: '4',
    date: '10/08',
    category: 'Forex',
    value: 400,
    method: 'Wise',
    status: 'Pending',
    icon: '💱'
  }
];

const patrimonioData = [
  { month: 'Jan', value: 98000 },
  { month: 'Feb', value: 105000 },
  { month: 'Mar', value: 102000 },
  { month: 'Apr', value: 115000 },
  { month: 'May', value: 122000 },
  { month: 'Jun', value: 118000 },
  { month: 'Jul', value: 125000 },
  { month: 'Aug', value: 127890 }
];

const fundingData = [
  { name: 'Alpha Prop', value: 48000, color: '#3B82F6' },
  { name: 'Omega Prop', value: 12000, color: '#10B981' },
  { name: 'Personal', value: 18000, color: '#8B5CF6' },
  { name: 'CryptoHive', value: 9200, color: '#F59E0B' }
];

const categoryData = [
  { name: 'Futuros', value: 48000, percentage: 54.5, color: '#3B82F6', icon: '📈' },
  { name: 'Forex', value: 12000, percentage: 13.6, color: '#10B981', icon: '💱' },
  { name: 'Pessoal', value: 18000, percentage: 20.5, color: '#8B5CF6', icon: '👤' },
  { name: 'Cripto', value: 9200, percentage: 10.4, color: '#F59E0B', icon: '₿' }
];

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('weekly');

  // Filter accounts based on selected category
  const filteredAccounts = useMemo(() => {
    if (selectedCategory === 'all') return sampleAccounts;
    return sampleAccounts.filter(account => account.category === selectedCategory);
  }, [selectedCategory]);

  // Calculate summary data
  const summaryData = useMemo(() => {
    const activeAccounts = filteredAccounts.filter(acc => acc.status === 'active');
    const totalFunding = activeAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    
    return {
      patrimonio: { value: 127890, change: 12.5 },
      funding: { value: totalFunding, change: -2.1 },
      proximoPayout: { value: 4250, days: 3 },
      contas: { active: activeAccounts.length, total: filteredAccounts.length }
    };
  }, [filteredAccounts]);

  if (currentPage !== 'dashboard') {
    return (
      <div className="flex h-screen overflow-hidden">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6">
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-slate-200 mb-4">
                {currentPage === 'accounts' && 'Gerenciamento de Contas'}
                {currentPage === 'payouts' && 'Histórico de Payouts'}
                {currentPage === 'reports' && 'Relatórios Detalhados'}
              </h2>
              <p className="text-slate-400">Esta seção está em desenvolvimento.</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <StickyFilters 
          selectedCategory={selectedCategory}
          selectedTimeframe={selectedTimeframe}
          onCategoryChange={setSelectedCategory}
          onTimeframeChange={setSelectedTimeframe}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <SummaryCards {...summaryData} />
          
          <ChartsSection 
            patrimonioData={patrimonioData}
            fundingData={fundingData}
          />
          
          <DataAnalysisSection 
            categoryData={categoryData}
            recentPayouts={samplePayouts}
          />
          
          <AccountsOverview accounts={filteredAccounts} />
        </main>
      </div>
    </div>
  );
}
