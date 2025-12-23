import React from 'react';
import { Link } from 'react-router-dom';

const plans = [
    { size: '5K', price: '$49', isPopular: false },
    { size: '10K', price: '$99', isPopular: false },
    { size: '15K', price: '$149', isPopular: false },
    { size: '20K', price: '$199', isPopular: true },
];

export const ChallengesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex flex-col">
       <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-4">
                <div className="size-8 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl icon-filled">candlestick_chart</span>
                </div>
                <h2 className="text-xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">PropTrade Pro</h2>
            </Link>
            <div className="flex items-center gap-3">
                <Link to="/auth" className="hidden sm:flex h-9 px-4 items-center justify-center rounded bg-transparent border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                    Login
                </Link>
                <button className="h-9 px-4 flex items-center justify-center rounded bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-700 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-sm font-bold transition-colors shadow-sm">
                    Get Funded
                </button>
            </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
        <section className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
                Start Your Prop Trading Journey
            </h1>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-xl">
                Select an evaluation account size that fits your strategy. Pass the challenge and keep up to 90% of your profits.
            </p>
        </section>

        <div className="flex justify-center">
            <div className="flex p-1 bg-zinc-200 dark:bg-zinc-800 rounded-lg">
                <button className="px-6 py-2 rounded-md bg-white dark:bg-zinc-700 shadow-sm text-sm font-semibold text-zinc-900 dark:text-zinc-50 transition-all ring-1 ring-black/5 dark:ring-white/5">Evaluation</button>
                <button className="px-6 py-2 rounded-md text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all">Instant Funding</button>
            </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan) => (
                <div key={plan.size} className={`group relative flex flex-col rounded-xl bg-white dark:bg-zinc-900 p-6 transition-all hover:shadow-xl hover:-translate-y-1 ${plan.isPopular ? 'border-2 border-primary shadow-xl shadow-primary/5 transform scale-105 z-10' : 'border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}>
                    {plan.isPopular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-sm">
                            Best Value
                        </div>
                    )}
                    <div className="mb-6">
                        <h3 className={`text-lg font-bold mb-2 ${plan.isPopular ? 'text-primary' : 'text-zinc-500 dark:text-zinc-400'}`}>{plan.size} Account</h3>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">{plan.price}</span>
                            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">/ one-time</span>
                        </div>
                    </div>
                    <div className="space-y-4 mb-8 flex-1">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                                <span className="material-symbols-outlined text-emerald-500 text-[20px]">target</span>
                                Profit Target
                            </span>
                            <span className="font-bold text-zinc-900 dark:text-zinc-200">8%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                                <span className="material-symbols-outlined text-rose-500 text-[20px] icon-filled">trending_down</span>
                                Max Daily Loss
                            </span>
                            <span className="font-bold text-zinc-900 dark:text-zinc-200">5%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                                <span className="material-symbols-outlined text-rose-500 text-[20px] icon-filled">dangerous</span>
                                Max Total Loss
                            </span>
                            <span className="font-bold text-zinc-900 dark:text-zinc-200">10%</span>
                        </div>
                        <div className="border-t border-zinc-100 dark:border-zinc-800 my-4"></div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">Refundable Fee</span>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">Yes</span>
                        </div>
                    </div>
                    <Link to="/checkout" className={`w-full py-3 rounded-lg font-bold transition-all shadow-md flex items-center justify-center ${plan.isPopular ? 'bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-700 dark:hover:bg-zinc-300 text-white dark:text-zinc-900' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700'}`}>
                        Select Plan
                    </Link>
                </div>
            ))}
        </section>
      </main>
    </div>
  );
};
