import { useState } from "react";
import { Button } from "@/components/ui/button";

interface StickyFiltersProps {
  selectedCategory: string;
  selectedTimeframe: string;
  onCategoryChange: (category: string) => void;
  onTimeframeChange: (timeframe: string) => void;
}

export default function StickyFilters({
  selectedCategory,
  selectedTimeframe,
  onCategoryChange,
  onTimeframeChange
}: StickyFiltersProps) {
  const categories = [
    { id: 'all', label: 'Todas', icon: '🌐' },
    { id: 'futuros', label: 'Futuros', icon: '📈' },
    { id: 'forex', label: 'Forex', icon: '💱' },
    { id: 'pessoal', label: 'Pessoal', icon: '👤' },
    { id: 'cripto', label: 'Cripto', icon: '₿' },
  ];

  const timeframes = [
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'annually', label: 'Annually' },
    { id: 'all', label: 'All' },
  ];

  return (
    <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 p-4">
      <div className="flex flex-wrap items-center gap-4">
        {/* Category Filters - Primary */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Button
              key={category.id}
              data-testid={`filter-category-${category.id}`}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm shadow-md transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </Button>
          ))}
        </div>

        <div className="h-6 w-px bg-slate-600"></div>

        {/* Time Filters - Secondary */}
        <div className="flex gap-1">
          {timeframes.map(timeframe => (
            <Button
              key={timeframe.id}
              data-testid={`filter-timeframe-${timeframe.id}`}
              onClick={() => onTimeframeChange(timeframe.id)}
              variant="ghost"
              size="sm"
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                selectedTimeframe === timeframe.id
                  ? 'text-white bg-slate-700'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {timeframe.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
