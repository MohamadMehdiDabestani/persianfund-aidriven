import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const data = [
  { time: '09:30', value: 10000 },
  { time: '10:30', value: 12500 },
  { time: '11:30', value: 11200 },
  { time: '12:30', value: 15800 },
  { time: '13:30', value: 19000 },
  { time: '14:30', value: 22500 },
  { time: '15:30', value: 24392 },
];

export const DashboardPage: React.FC = () => {
  return (
    <div className="p-4 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Command Center</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Real-time market overview & performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Market Open
          </span>
          <button className="bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric Cards */}
        {[
          { label: 'Total Balance', value: '$2,450,200.00', icon: 'account_balance_wallet', sub: 'Last Updated: 1m ago', isUp: null },
          { label: 'Total Equity', value: '$2,510,430.50', icon: 'show_chart', sub: '2.4% vs yesterday', isUp: true },
          { label: 'Daily P&L', value: '+$15,230.00', icon: 'payments', sub: '+0.6%', isUp: true, isProgress: true }
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-[80px] text-zinc-900 dark:text-zinc-100">{card.icon}</span>
            </div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{card.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className={`text-3xl font-bold tracking-tight ${card.isProgress ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-white'}`}>{card.value}</span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {card.isProgress ? (
                <>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{card.sub}</span>
                </>
              ) : card.isUp === true ? (
                <>
                  <span className="flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined text-[16px] mr-0.5">arrow_upward</span>
                    2.4%
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">vs yesterday</span>
                </>
              ) : (
                <div className="px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                  {card.sub}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col">
          <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-white">Portfolio Performance</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Net Asset Value Growth</p>
            </div>
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg border border-zinc-200 dark:border-zinc-700">
              {['1H', '1D', '1W', '1M', 'YTD'].map((t) => (
                <button key={t} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${t === '1W' ? 'bg-white dark:bg-zinc-600 text-zinc-900 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10' : 'text-zinc-600 dark:text-zinc-400 hover:bg-white dark:hover:bg-zinc-700 hover:shadow-sm'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 p-6 h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d6cf2" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0d6cf2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" className="dark:stroke-zinc-800" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#71717a'}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#0d6cf2" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col h-full">
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-white">Active Algorithms</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-2">
              {[
                { name: 'VWAP Sniper', symbol: 'AAPL', profit: '+1.2%', time: '2h 4m', status: 'active', color: 'emerald' },
                { name: 'Mean Reversion', symbol: 'TSLA', profit: '+0.8%', time: '45m', status: 'active', color: 'emerald' },
                { name: 'Grid Trend', symbol: 'BTC-USD', profit: '-0.1%', time: '12m', status: 'active', color: 'amber' },
                { name: 'Arbitrage Alpha', symbol: 'Multi', profit: 'Stopped', time: 'Ended: 10:30', status: 'stopped', color: 'zinc' },
              ].map((algo, i) => (
                <div key={i} className={`p-3 rounded-lg border transition-colors cursor-pointer ${algo.status === 'stopped' ? 'bg-zinc-50 dark:bg-zinc-800/20 border-zinc-100 dark:border-zinc-800 opacity-60' : 'border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:border-zinc-200 dark:hover:border-zinc-700'}`}>
                   <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <div className={`size-2 rounded-full bg-${algo.color === 'zinc' ? 'zinc-400' : algo.color + '-500'}`}></div>
                        <span className="font-semibold text-sm text-zinc-900 dark:text-white">{algo.name}</span>
                      </div>
                      <span className={`text-xs font-medium ${algo.profit.startsWith('+') ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-500'}`}>{algo.profit}</span>
                   </div>
                   <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
                      <span>{algo.symbol === 'Multi' ? 'Multi-Exchange' : `Running on ${algo.symbol}`}</span>
                      <span>{algo.status === 'active' ? `Active: ${algo.time}` : algo.time}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-3 border-t border-zinc-100 dark:border-zinc-800">
            <button className="w-full py-2 text-sm text-zinc-900 dark:text-zinc-100 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors border border-dashed border-zinc-300 dark:border-zinc-700">
              View All Strategies
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-white">Order Blotter</h3>
          <button className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 font-medium transition-colors">Export CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400">
              <tr>
                <th className="px-6 py-3 font-medium">Time</th>
                <th className="px-6 py-3 font-medium">Ticker</th>
                <th className="px-6 py-3 font-medium">Side</th>
                <th className="px-6 py-3 font-medium text-right">Quantity</th>
                <th className="px-6 py-3 font-medium text-right">Price</th>
                <th className="px-6 py-3 font-medium text-right">Notional</th>
                <th className="px-6 py-3 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
              {[
                { time: '14:32:45', ticker: 'AAPL', side: 'BUY', qty: '1,500', price: '$182.45', notional: '$273,675.00', status: 'Filled' },
                { time: '14:31:12', ticker: 'TSLA', side: 'SELL', qty: '500', price: '$245.30', notional: '$122,650.00', status: 'Filled' },
                { time: '14:30:05', ticker: 'NVDA', side: 'BUY', qty: '200', price: '$485.10', notional: '$97,020.00', status: 'Filled' },
                { time: '14:28:55', ticker: 'AMD', side: 'SELL', qty: '1,000', price: '$105.20', notional: '$105,200.00', status: 'Partial' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-zinc-500 dark:text-zinc-400 font-mono text-xs">{row.time}</td>
                  <td className="px-6 py-4 font-semibold text-zinc-900 dark:text-white">{row.ticker}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${row.side === 'BUY' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 border-rose-200 dark:border-rose-800/50'}`}>{row.side}</span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-zinc-600 dark:text-zinc-400">{row.qty}</td>
                  <td className="px-6 py-4 text-right font-mono text-zinc-900 dark:text-zinc-200">{row.price}</td>
                  <td className="px-6 py-4 text-right font-mono text-zinc-900 dark:text-zinc-200">{row.notional}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 text-xs ${row.status === 'Partial' ? 'text-amber-500' : 'text-zinc-500 dark:text-zinc-400'}`}>
                      <span className={`size-1.5 rounded-full ${row.status === 'Partial' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></span> {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-center">
          <button className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors">View All Orders</button>
        </div>
      </div>
    </div>
  );
};
