import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { time: '09:30', value: 10000 },
    { time: '10:30', value: 12500 },
    { time: '11:30', value: 11200 },
    { time: '12:30', value: 15800 },
    { time: '13:30', value: 19000 },
    { time: '14:30', value: 22500 },
    { time: '15:30', value: 24392 },
  ];

export const AccountPage: React.FC = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1400px] mx-auto w-full">
        <nav aria-label="Breadcrumb" className="flex mb-6">
            <ol className="flex items-center space-x-2">
                <li><a href="#" className="text-zinc-500 hover:text-primary dark:text-zinc-400 transition-colors text-sm font-medium">Dashboard</a></li>
                <li className="text-zinc-400 dark:text-zinc-600">/</li>
                <li><a href="#" className="text-zinc-500 hover:text-primary dark:text-zinc-400 transition-colors text-sm font-medium">Accounts</a></li>
                <li className="text-zinc-400 dark:text-zinc-600">/</li>
                <li><span aria-current="page" className="text-zinc-900 dark:text-zinc-50 text-sm font-medium">Account #12345</span></li>
            </ol>
        </nav>
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Account #12345</h1>
                    <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">Active</span>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">Pro HFT Strategy • Started Jan 2023</p>
            </div>
            <div className="flex flex-wrap gap-3">
                <button className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"><span className="material-symbols-outlined text-[20px] mr-2">add_card</span> Deposit Funds</button>
                <button className="inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-700 dark:text-zinc-200 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"><span className="material-symbols-outlined text-[20px] mr-2">payments</span> Withdraw</button>
                <button className="inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-zinc-700 dark:text-zinc-200 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"><span className="material-symbols-outlined text-[20px]">settings</span></button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            {/* Credentials Card */}
            <div className="lg:col-span-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50">
                    <h2 className="font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[20px]">badge</span> Credentials</h2>
                </div>
                <div>
                    <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
                        <div className="flex flex-col"><span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">Login</span><span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 font-mono">8829102</span></div>
                        <button className="text-zinc-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><span className="material-symbols-outlined text-[18px]">content_copy</span></button>
                    </div>
                    <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
                        <div className="flex flex-col"><span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">Server</span><span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">PropFirm-Live-04</span></div>
                        <button className="text-zinc-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><span className="material-symbols-outlined text-[18px]">content_copy</span></button>
                    </div>
                    <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
                         <div className="flex flex-col"><span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">Password</span><span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 font-mono tracking-widest">••••••••••</span></div>
                         <div className="flex gap-2 opacity-0 group-hover:opacity-100"><button className="text-zinc-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">visibility</span></button><button className="text-zinc-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">content_copy</span></button></div>
                    </div>
                    <div className="grid grid-cols-2 bg-zinc-50 dark:bg-zinc-800/20">
                        <div className="p-4 border-r border-b border-zinc-100 dark:border-zinc-800"><span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">Leverage</span><span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">1:100</span></div>
                        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800"><span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">Balance</span><span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">$124,500.00</span></div>
                    </div>
                </div>
            </div>

            {/* Performance Overview */}
            <div className="lg:col-span-8 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-6">
                    <div><h2 className="font-bold text-zinc-900 dark:text-zinc-50 text-lg">Performance Overview</h2><p className="text-sm text-zinc-500 dark:text-zinc-400">Win/Loss ratio based on last 1,420 trades</p></div>
                    <select className="bg-zinc-50 dark:bg-zinc-800 border-none text-sm rounded-lg px-3 py-2 text-zinc-700 dark:text-zinc-200 focus:ring-primary cursor-pointer"><option>All Time</option><option>This Month</option></select>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 flex-1">
                    {/* SVG Donut Chart Replacement */}
                    <div className="relative w-48 h-48 shrink-0">
                         <svg className="transform -rotate-90" height="100%" viewBox="0 0 100 100" width="100%">
                            <circle className="text-zinc-100 dark:text-zinc-800" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="12"></circle>
                            <circle className="text-primary" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="171 251" strokeLinecap="round" strokeWidth="12"></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">68%</span>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Win Rate</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Total Profit</span><span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tracking-tight">+$24,392</span><span className="text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded w-fit">+12.4%</span></div>
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Trades</span><span className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 font-mono tracking-tight">1,420</span><span className="text-xs text-zinc-400">Avg 42/day</span></div>
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Sharpe Ratio</span><span className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 font-mono tracking-tight">2.14</span><span className="text-xs text-zinc-400">Top 5%</span></div>
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Winning Trades</span><span className="text-lg font-bold text-primary font-mono tracking-tight">966</span></div>
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Losing Trades</span><span className="text-lg font-bold text-zinc-500 dark:text-zinc-400 font-mono tracking-tight">454</span></div>
                        <div className="flex flex-col gap-1"><span className="text-xs font-medium text-zinc-400 uppercase">Max Drawdown</span><span className="text-lg font-bold text-rose-500 font-mono tracking-tight">-4.2%</span></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Trade History Table */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col">
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2"><span className="material-symbols-outlined text-zinc-400">history</span> Trade History</h3>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 font-semibold text-sm transition-colors whitespace-nowrap"><span className="material-symbols-outlined text-[18px]">download</span> Export CSV</button>
                </div>
            </div>
            <div className="overflow-x-auto w-full">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800">
                        <tr>
                            <th className="px-6 py-3 font-semibold">ID</th><th className="px-6 py-3 font-semibold">Symbol</th><th className="px-6 py-3 font-semibold">Type</th>
                            <th className="px-6 py-3 font-semibold whitespace-nowrap">Open Time</th><th className="px-6 py-3 font-semibold text-right">Profit</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {[
                             { id: '#992831', symbol: 'EURUSD', type: 'BUY', time: 'Oct 24, 10:23:41', profit: '+$125.00', color: 'emerald' },
                             { id: '#992830', symbol: 'GBPJPY', type: 'SELL', time: 'Oct 24, 09:15:22', profit: '+$250.00', color: 'emerald' },
                             { id: '#992829', symbol: 'XAUUSD', type: 'BUY', time: 'Oct 24, 08:30:00', profit: '-$70.00', color: 'rose' },
                             { id: '#992828', symbol: 'US30', type: 'SELL', time: 'Oct 24, 08:10:11', profit: '+$100.00', color: 'emerald' },
                             { id: '#992827', symbol: 'BTCUSD', type: 'BUY', time: 'Oct 23, 23:55:10', profit: '+$25.00', color: 'emerald' },
                        ].map((trade, i) => (
                            <tr key={i} className="bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-6 py-4 font-mono text-zinc-500 dark:text-zinc-400">{trade.id}</td>
                                <td className="px-6 py-4 font-bold text-zinc-900 dark:text-zinc-50">{trade.symbol}</td>
                                <td className="px-6 py-4"><span className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-bold ${trade.type === 'BUY' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'}`}>{trade.type}</span></td>
                                <td className="px-6 py-4 text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{trade.time}</td>
                                <td className={`px-6 py-4 text-right font-mono font-bold ${trade.color === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>{trade.profit}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};
