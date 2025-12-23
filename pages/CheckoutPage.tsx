import React from 'react';
import { Link } from 'react-router-dom';

export const CheckoutPage: React.FC = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-display antialiased min-h-screen flex flex-col">
       <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-2xl">ssid_chart</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">PropTrade Pro</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center text-sm text-zinc-500 dark:text-zinc-400 gap-1">
                            <span className="material-symbols-outlined text-[18px]">lock</span>
                            <span>Secure SSL Encryption</span>
                        </div>
                        <button className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-primary transition-colors">Help</button>
                    </div>
                </div>
            </div>
       </header>

       <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Secure Checkout</h1>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8">Complete your purchase to start your trading challenge.</p>
                {/* Progress Steps Mockup */}
                <div className="max-w-2xl mx-auto">
                    <div className="relative flex items-center justify-between w-full">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-zinc-200 dark:bg-zinc-800 -z-10"></div>
                        <div className="flex flex-col items-center gap-2 bg-zinc-50 dark:bg-zinc-950 px-2">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center"><span className="material-symbols-outlined text-sm font-bold">check</span></div>
                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Account</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 bg-zinc-50 dark:bg-zinc-950 px-2">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center"><span className="material-symbols-outlined text-sm font-bold">check</span></div>
                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Review</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 bg-zinc-50 dark:bg-zinc-950 px-2">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 ring-4 ring-primary/10"><span className="text-sm font-bold">3</span></div>
                            <span className="text-xs font-bold text-primary">Payment</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Order Summary Sidebar */}
                <div className="lg:col-span-5 xl:col-span-4 order-2 lg:order-1">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden sticky top-24">
                        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30">
                            <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-zinc-400">shopping_cart</span> Order Summary
                            </h2>
                        </div>
                        <div className="p-6 space-y-4">
                             <div className="space-y-3 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1"><p className="text-zinc-900 dark:text-white font-medium">HFT Challenge</p><p className="text-xs text-zinc-500">Standard Aggressive</p></div>
                                    <span className="text-zinc-900 dark:text-white font-medium">$499.00</span>
                                </div>
                                <div className="flex justify-between items-center text-sm"><span className="text-zinc-500 dark:text-zinc-400">Platform</span><span className="text-zinc-700 dark:text-zinc-300 font-medium">MetaTrader 5</span></div>
                                <div className="flex justify-between items-center text-sm"><span className="text-zinc-500 dark:text-zinc-400">Account Size</span><span className="text-zinc-700 dark:text-zinc-300 font-medium">$100,000</span></div>
                             </div>
                             <div className="flex gap-2 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                                <input type="text" className="flex-1 rounded-lg border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:ring-primary focus:border-primary dark:text-white placeholder-zinc-400" placeholder="Discount code" />
                                <button className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">Apply</button>
                             </div>
                             <div className="space-y-2">
                                <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400"><span>Subtotal</span><span>$499.00</span></div>
                                <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-500"><span>Discount</span><span>-$0.00</span></div>
                                <div className="flex justify-between items-center pt-3 mt-2 border-t border-zinc-100 dark:border-zinc-800">
                                    <span className="text-base font-bold text-zinc-900 dark:text-white">Total</span>
                                    <div className="text-right"><span className="block text-xl font-bold text-zinc-900 dark:text-white tracking-tight">$499.00</span><span className="text-xs text-zinc-400 font-normal">USD</span></div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="lg:col-span-7 xl:col-span-8 order-1 lg:order-2">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8">
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Payment Details</h2>
                            <p className="text-zinc-500 dark:text-zinc-400 text-sm">Select your preferred payment method below.</p>
                        </div>
                        
                        <div className="mb-8">
                            <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl">
                                <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white dark:bg-zinc-700 shadow-sm text-primary font-medium text-sm transition-all ring-1 ring-zinc-200 dark:ring-zinc-600">
                                    <span className="material-symbols-outlined">credit_card</span> Credit Card
                                </button>
                                <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 font-medium text-sm transition-all">
                                    <span className="material-symbols-outlined">currency_bitcoin</span> Crypto
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Contact Information</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-zinc-400 text-[20px]">mail</span></div>
                                    <input type="email" className="block w-full pl-10 rounded-lg border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 placeholder-zinc-400" placeholder="email@example.com" defaultValue="user@example.com"/>
                                </div>
                            </div>
                            <hr className="border-zinc-100 dark:border-zinc-800"/>
                            
                            <div className="space-y-4">
                                <div className="space-y-3">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-zinc-400 text-[20px]">credit_card</span></div>
                                        <input type="text" className="block w-full pl-10 rounded-lg border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 font-mono placeholder-zinc-400" placeholder="0000 0000 0000 0000"/>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-zinc-400 text-[20px]">calendar_today</span></div>
                                            <input type="text" className="block w-full pl-10 rounded-lg border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 font-mono placeholder-zinc-400" placeholder="MM / YY"/>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-zinc-400 text-[20px]">lock</span></div>
                                            <input type="text" className="block w-full pl-10 rounded-lg border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 font-mono placeholder-zinc-400" placeholder="CVC"/>
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-zinc-400 text-[20px]">person</span></div>
                                        <input type="text" className="block w-full pl-10 rounded-lg border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 placeholder-zinc-400" placeholder="Name on card"/>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="pt-4">
                                <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-[0.99]">
                                    <span className="material-symbols-outlined">lock</span> Pay $499.00 Securely
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
       </main>
    </div>
  );
};
