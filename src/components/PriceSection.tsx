import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { GoldPrice, InternationalPrice, ChartData, Language } from '../types';
import { TRANSLATIONS, DAILY_CHART_DATA, WEEKLY_CHART_DATA, MONTHLY_CHART_DATA } from '../constants';

interface PriceSectionProps {
  prices: GoldPrice[];
  international: InternationalPrice;
  lang: Language;
}

export const PriceSection: React.FC<PriceSectionProps> = ({ prices, international, lang }) => {
  const [chartTab, setChartTab] = useState<'day' | 'week' | 'month'>('week');
  const t = TRANSLATIONS[lang];

  const getChartData = () => {
    switch (chartTab) {
      case 'day': return DAILY_CHART_DATA;
      case 'week': return WEEKLY_CHART_DATA;
      case 'month': return MONTHLY_CHART_DATA;
      default: return WEEKLY_CHART_DATA;
    }
  };

  return (
    <section id="gold-price" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-light mb-4 gold-text-gradient font-semibold">{t.goldPrice}</h2>
        <p className="text-zinc-500">실시간 시세 정보를 확인하세요.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Domestic Price Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-medium flex items-center gap-2">
              <span className="w-1 h-6 gold-gradient rounded-full" />
              {t.domesticPrice}
            </h3>
            <span className="text-xs text-zinc-500">단위: 3.75g (1돈) 기준</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prices.map((price) => (
              <motion.div 
                key={price.id}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-lg font-medium">{lang === 'ko' ? price.name : price.nameEn}</span>
                  <div className={`flex items-center gap-1 text-sm font-bold ${
                    price.change === 'up' ? 'text-red-500' : price.change === 'down' ? 'text-blue-500' : 'text-zinc-500'
                  }`}>
                    {price.change === 'up' ? <TrendingUp size={16} /> : price.change === 'down' ? <TrendingDown size={16} /> : <Minus size={16} />}
                    {price.changeValue.toLocaleString()}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-widest">{t.buyPrice}</p>
                    <p className="text-2xl font-light">₩{price.buyPrice.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1 border-l border-white/10 pl-4">
                    <p className="text-xs text-zinc-500 uppercase tracking-widest">{t.sellPrice}</p>
                    <p className="text-2xl font-light">₩{price.sellPrice.toLocaleString()}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* International Price & Exchange Rate */}
        <div className="space-y-6">
          <h3 className="text-xl font-medium flex items-center gap-2">
            <span className="w-1 h-6 gold-gradient rounded-full" />
            {t.internationalPrice}
          </h3>
          
          <div className="glass-card p-8 rounded-2xl space-y-8">
            <div className="space-y-2">
              <p className="text-xs text-zinc-500 uppercase tracking-widest">International Gold (oz)</p>
              <p className="text-3xl font-light text-gold">${international.goldUsd.toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-zinc-500 uppercase tracking-widest">International Silver (oz)</p>
              <p className="text-3xl font-light text-zinc-300">${international.silverUsd.toLocaleString()}</p>
            </div>
            <div className="pt-6 border-t border-white/10 space-y-2">
              <p className="text-xs text-zinc-500 uppercase tracking-widest">{t.exchangeRate} (USD/KRW)</p>
              <p className="text-2xl font-light">₩{international.exchangeRate.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-600 italic">
              <Info size={12} />
              {t.referenceNote}
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="glass-card p-8 rounded-3xl mb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h3 className="text-xl font-medium">시세 변동 추이</h3>
          <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
            {(['day', 'week', 'month'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setChartTab(tab)}
                className={`px-4 py-1.5 text-xs rounded-md transition-all ${
                  chartTab === tab ? 'bg-gold text-black font-bold' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {t[tab]}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#666" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#666" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                domain={['auto', 'auto']}
                tickFormatter={(val) => `₩${(val / 10000).toFixed(0)}만`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '12px' }}
                itemStyle={{ color: '#D4AF37' }}
                formatter={(value: number) => [`₩${value.toLocaleString()}`, '시세']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#D4AF37" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#D4AF37', strokeWidth: 2, stroke: '#000' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gold Content Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { k: '24K', p: '99.9%', d: '1g 중 0.999g 순금' },
          { k: '18K', p: '75%', d: '1g 중 0.75g 순금' },
          { k: '14K', p: '58.5%', d: '1g 중 0.585g 순금' },
        ].map((item) => (
          <div key={item.k} className="glass-card p-8 rounded-2xl text-center space-y-4">
            <div className="text-3xl font-bold gold-text-gradient">{item.k}</div>
            <div className="text-xl font-light text-white">{item.p}</div>
            <p className="text-sm text-zinc-500">{item.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
