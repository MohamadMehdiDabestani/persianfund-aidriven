import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const RulesPage: React.FC = () => {
    // Simple state for accordion if we wanted controlled inputs, 
    // but standard <details> tag works fine for this implementation as per HTML source.

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 font-display text-zinc-900 dark:text-zinc-50 antialiased min-h-screen flex flex-col transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="px-4 md:px-10 lg:px-40 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-4">
                <div className="size-8 text-zinc-900 dark:text-zinc-100">
                    <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                </div>
                <h2 className="text-zinc-900 dark:text-white text-lg font-bold tracking-tight">PropTrade Pro</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
                <Link to="/dashboard" className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 text-sm font-medium transition-colors">Dashboard</Link>
                <a href="#" className="text-zinc-900 dark:text-zinc-50 text-sm font-medium">Trading Rules</a>
            </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <div className="relative w-full py-12 md:py-16 lg:py-20 px-4 md:px-10 lg:px-40 bg-zinc-900 border-b border-zinc-800">
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-cover bg-center opacity-30 mix-blend-overlay grayscale" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8YBIgr9T2_wrfkI24KIaKUGei8-haNyDSEzQW6niRHiO8WxKSmBBcBHcqqXFNrNODkBMuDxAnm9CCVMthY4n59WH_gCeNIJ3g9DUsztK9NDgq4sm9wS4A4plI8I1mDRoRCy_xgAgeipynJYnqva5eRlIMH0c4RmUemH0pv6IFlNzxEh3bUGfebWX6I_H8aT94oFYqQVD5GPECg8mtk3wmcXFEU04ZHj4AKfNm3WXH4m-MVc_LlqCDFGHQw3r0TXhu4joNXck0kCI")' }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950/90"></div>
            </div>
            <div className="relative z-10 max-w-[960px] mx-auto text-center flex flex-col items-center gap-6">
                <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">Trading Rules & Guidelines</h1>
                <p className="text-zinc-400 text-base md:text-lg max-w-2xl font-light leading-relaxed">Master the guidelines to keep your funded account active. Understanding our risk parameters is the key to long-term profitability.</p>
                <div className="w-full max-w-lg mt-4">
                    <div className="flex w-full items-stretch rounded-xl h-14 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden ring-1 ring-zinc-900/5 transition-all focus-within:ring-2 focus-within:ring-zinc-500">
                        <div className="flex items-center justify-center pl-4 text-zinc-400"><span className="material-symbols-outlined">search</span></div>
                        <input className="w-full bg-transparent border-none focus:ring-0 text-zinc-900 dark:text-white placeholder:text-zinc-400 px-4 text-base" placeholder="Search for a rule (e.g. 'drawdown', 'news')..."/>
                        <button className="bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-bold px-6 h-full transition-colors">Search</button>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex-1 w-full px-4 md:px-10 lg:px-40 py-12 bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-[960px] mx-auto flex flex-col gap-16">
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-zinc-900 dark:text-white text-2xl font-bold tracking-tight">General Trading Rules</h2>
                        <a href="#" className="text-zinc-600 dark:text-zinc-400 text-sm font-medium hover:text-zinc-900 dark:hover:text-zinc-200 hover:underline flex items-center gap-1 transition-colors">Download PDF <span className="material-symbols-outlined text-[18px]">download</span></a>
                    </div>
                    <div className="flex flex-col gap-4">
                        {[
                            { title: 'Daily Drawdown Limits', icon: 'trending_down', tag: 'Hard Breach', tagColor: 'rose', content: 'The Daily Drawdown limit is set at 5% of your initial account balance. This is calculated based on your equity at 5:00 PM EST each day.', formula: 'Formula: Daily Limit = (Previous Day Equity) - (5% of Initial Balance)' },
                            { title: 'Maximum Trailing Drawdown', icon: 'waterfall_chart', tag: 'Hard Breach', tagColor: 'rose', content: 'The Maximum Trailing Drawdown is 10%. This drawdown trails your highest recorded equity (High Water Mark) until the trailing drawdown reaches your initial starting balance.' },
                            { title: 'News Trading Restrictions', icon: 'newspaper', tag: 'Soft Breach', tagColor: 'amber', content: 'Trading is restricted 2 minutes before and after high-impact (red folder) news events associated with the currency pair you are trading.' },
                            { title: 'Weekend Holding Policy', icon: 'event_busy', tag: 'Soft Breach', tagColor: 'amber', content: 'All positions must be closed by Friday 5:00 PM EST. Any open positions at this time will be automatically closed by our risk system.' }
                        ].map((rule, i) => (
                            <details key={i} className="group flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm transition-all hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700" open={i === 0}>
                                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-900 dark:text-zinc-100">
                                            <span className="material-symbols-outlined">{rule.icon}</span>
                                        </div>
                                        <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                                            <p className="text-zinc-900 dark:text-white text-base font-semibold">{rule.title}</p>
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-${rule.tagColor}-100 text-${rule.tagColor}-700 dark:bg-${rule.tagColor}-900/30 dark:text-${rule.tagColor}-400 uppercase tracking-wide w-fit mt-1 md:mt-0`}>{rule.tag}</span>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-zinc-400 transition-transform group-open:rotate-180">expand_more</span>
                                </summary>
                                <div className="px-5 pb-5 pt-0 text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed border-t border-zinc-100 dark:border-zinc-800/50">
                                    <p className="mt-4">{rule.content}</p>
                                    {rule.formula && <div className="mt-3 p-3 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-100 dark:border-zinc-800 rounded-lg text-xs font-mono text-zinc-500 dark:text-zinc-400">{rule.formula}</div>}
                                </div>
                            </details>
                        ))}
                    </div>
                </section>
            </div>
        </div>
      </main>
    </div>
  );
};
