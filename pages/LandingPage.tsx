import React from 'react';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 overflow-x-hidden antialiased">
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:bg-zinc-950/90 dark:border-zinc-800">
        <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-[1280px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="size-8 rounded bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[20px]">candlestick_chart</span>
            </div>
            <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Persianfund</h2>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
            <div className="flex items-center gap-8">
              <a href="#" className="text-zinc-900 dark:text-zinc-400 text-sm font-medium hover:text-primary transition-colors">How it Works</a>
              <Link to="/challenges" className="text-zinc-900 dark:text-zinc-400 text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
              <Link to="/rules" className="text-zinc-900 dark:text-zinc-400 text-sm font-medium hover:text-primary transition-colors">FAQ</Link>
              <Link to="/auth" className="text-zinc-900 dark:text-zinc-400 text-sm font-medium hover:text-primary transition-colors">Login</Link>
            </div>
            <Link to="/challenges" className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold shadow-md shadow-blue-500/20">
              <span className="truncate">Get Funded</span>
            </Link>
          </div>
          <button className="md:hidden text-zinc-900 dark:text-white">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <header className="relative w-full py-20 lg:py-32 bg-zinc-50 dark:bg-zinc-950">
        <div className="layout-container flex justify-center">
          <div className="layout-content-container flex flex-col max-w-[960px] px-4 md:px-10 text-center items-center gap-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              High Frequency Trading Ready
            </div>
            <h1 className="text-zinc-900 dark:text-white text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-[-0.033em]">
              Unlock Your Trading <br className="hidden md:block"/>
              <span className="text-primary bg-clip-text">Potential</span>
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl font-normal leading-relaxed max-w-[640px]">
              Join the elite prop firm designed for high-frequency traders. Access up to $200k in capital and keep up to 90% of your profits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
              <Link to="/challenges" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-primary/90 hover:-translate-y-0.5 transition-all shadow-lg shadow-blue-600/20">
                Get Funded
              </Link>
              <Link to="/rules" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white text-base font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
                View Rules
              </Link>
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2">
              No credit card required for trial • Instant setup
            </p>
          </div>
        </div>
      </header>
      
      <section className="border-y border-zinc-200 bg-zinc-100 dark:bg-zinc-900/50 dark:border-zinc-800">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                {[
                    { label: 'Total Payouts', value: '$5M+' },
                    { label: 'Funded Traders', value: '10k+' },
                    { label: 'Payout Speed', value: '24h' },
                    { label: 'Profit Split', value: '90%' },
                ].map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium uppercase tracking-wide">{stat.label}</p>
                        <p className="text-zinc-900 dark:text-white text-3xl font-black tracking-tight">{stat.value}</p>
                    </div>
                ))}
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 opacity-60 grayscale">
                <span className="text-sm font-semibold text-zinc-400 mr-4">Supported Platforms:</span>
                <div className="flex items-center gap-8 flex-wrap justify-center">
                    {['terminal', 'dataset', 'query_stats'].map((icon, i) => (
                        <div key={i} className="flex items-center gap-2 text-zinc-800 dark:text-zinc-200 font-bold text-xl">
                            <span className="material-symbols-outlined">{icon}</span> {i === 0 ? 'MetaTrader 4' : i === 1 ? 'cTrader' : 'TradingView'}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10">
            <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="flex flex-col gap-6 md:w-1/3 md:sticky md:top-24">
                    <h2 className="text-zinc-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">
                        Why Choose <br/>
                        <span className="text-primary">Persianfund?</span>
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400 text-base font-normal leading-relaxed">
                        Built by traders, for traders. We provide the ultra-low latency infrastructure you need to succeed in today's markets.
                    </p>
                    <button className="flex w-fit items-center justify-center rounded-lg h-10 px-5 border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-sm font-bold">
                        View All Features
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                    {[
                        { title: 'Fast Payouts', icon: 'bolt', desc: 'Withdraw your profits instantly via Crypto or Bank Transfer. No waiting periods, get paid when you win.' },
                        { title: 'No Hidden Rules', icon: 'verified_user', desc: 'Transparent objectives. No trailing drawdown. Trade news freely without restrictions or fine print.' },
                        { title: 'Scale up to 20K', icon: 'trending_up', desc: 'Prove your consistency and get access to significant capital quickly as you grow your portfolio.' },
                        { title: '24/7 Support', icon: 'support_agent', desc: 'Our dedicated team of traders is available around the clock to assist you with any technical issues.' }
                    ].map((feature, i) => (
                        <div key={i} className="group flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-lg transition-all hover:border-primary/20 dark:bg-zinc-900 dark:border-zinc-800">
                            <div className="size-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined text-[32px]">{feature.icon}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-zinc-900 dark:text-white text-xl font-bold">{feature.title}</h3>
                                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      <section className="py-10 px-4 md:px-10 max-w-[1280px] mx-auto">
        <div className="rounded-2xl overflow-hidden relative bg-zinc-900 aspect-[21/9] flex items-center justify-center" style={{ backgroundImage: 'linear-gradient(rgba(13, 108, 242, 0.2), rgba(0, 0, 0, 0.8)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBL85LFndsywOWcagiwAv0SkVyEjbTpAGdrYYnkxd7USpdEOUi0llKSgul5l4q0TIIZetxgQHj3wJQ169MqcrxrW01sV69Ra5SCa57DcAzGEuZD-kkOWQvNJ3kUoLasiDvYwl8i8BmHxGo0liGF0UrRkZBbq82laoA6mMMYFyKgZllZeyhcJt3JQjVj1pUUFMB15IMDtKbyTq1-1B0nG4HF3yL0khNUIsaXKXAX1VXlNvdLdQ0xnKL2cwKYEPYuWbn2-gyfZdnq3BA")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="text-center p-6 max-w-2xl relative z-10">
                <h2 className="text-white text-3xl md:text-5xl font-black mb-4">Master the Markets</h2>
                <p className="text-white/80 text-lg">Experience execution speeds under 20ms and true raw spreads.</p>
            </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-zinc-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-4">
                    Choose Your <span className="text-primary">Challenge Size</span>
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-lg">
                    Select from our most popular account sizes. Fair rules, instant funding potential, and scaling up to $2M.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { name: 'Micro', price: '$5,000', popular: false },
                    { name: 'Mini', price: '$10,000', popular: false },
                    { name: 'Standard', price: '$15,000', popular: true },
                    { name: 'Pro', price: '$20,000', popular: false }
                ].map((plan, i) => (
                    <div key={i} className={`relative flex flex-col p-6 bg-white dark:bg-zinc-900 rounded-xl border ${plan.popular ? 'border-primary/40 dark:border-primary/40 ring-1 ring-primary/10 shadow-lg shadow-primary/5' : 'border-zinc-200 dark:border-zinc-800'} hover:shadow-xl hover:border-primary/50 transition-all duration-300 group`}>
                        {plan.popular && <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>}
                        <div className="mb-4">
                            <span className={`text-sm font-bold ${plan.popular ? 'text-primary' : 'text-zinc-500 dark:text-zinc-400'} uppercase tracking-wider`}>{plan.name}</span>
                            <h3 className="text-3xl font-black text-zinc-900 dark:text-white mt-1">{plan.price}</h3>
                            <p className="text-xs text-zinc-400 mt-1">Virtual Funds</p>
                        </div>
                        <div className="w-full h-px bg-zinc-100 dark:bg-zinc-800 my-4"></div>
                        <ul className="flex flex-col gap-3 mb-8 flex-1">
                            <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                                <span className="material-symbols-outlined text-emerald-500 text-[18px]">trending_up</span>
                                <span><strong>8%</strong> Profit Target</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                                <span className="material-symbols-outlined text-rose-500 text-[18px]">trending_down</span>
                                <span><strong>5%</strong> Max Daily Loss</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                                <span className="material-symbols-outlined text-rose-500 text-[18px]">percent</span>
                                <span><strong>10%</strong> Max Total Loss</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                                <span className="material-symbols-outlined text-zinc-400 text-[18px]">schedule</span>
                                <span>No Time Limit</span>
                            </li>
                        </ul>
                        <Link to="/checkout" className={`w-full py-3 rounded-lg font-bold text-sm border flex items-center justify-center transition-all ${plan.popular ? 'bg-primary text-white border-primary hover:bg-primary/90 shadow-md shadow-primary/20' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border-zinc-200 dark:border-zinc-700 group-hover:bg-primary group-hover:border-primary group-hover:text-white'}`}>
                            Start Challenge
                        </Link>
                    </div>
                ))}
            </div>
            <div className="flex justify-center">
                <Link to="/challenges" className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg border-2 border-zinc-200 hover:border-primary text-zinc-900 dark:text-white dark:border-zinc-800 dark:hover:border-primary font-bold transition-all group">
                    View All Challenges
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
            </div>
        </div>
      </section>

      <section className="relative py-20 lg:py-32 bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
        <div className="max-w-[960px] mx-auto px-4 md:px-10 text-center relative z-10">
            <h2 className="text-zinc-900 dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mb-6">
                Ready to Start Your Journey?
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
                Join thousands of traders who are already funded and trading with our capital. No risk to your personal funds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/challenges" className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-lg font-bold hover:bg-primary/90 hover:scale-105 transition-all shadow-xl shadow-primary/30">
                    Get Funded Now
                </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-zinc-500">
                <span className="material-symbols-outlined text-emerald-500 text-lg">check_circle</span>
                <span>Instant account delivery</span>
            </div>
        </div>
      </section>

      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 pt-16 pb-8">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
                <div className="col-span-2 lg:col-span-2 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="size-6 rounded bg-primary flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-[14px]">candlestick_chart</span>
                        </div>
                        <h2 className="text-zinc-900 dark:text-white text-lg font-bold">Persianfund</h2>
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-xs">
                        Empowering traders worldwide with capital and technology. Trade freely, scale quickly, and keep your profits.
                    </p>
                    <div className="flex gap-4 mt-2">
                        <a className="text-zinc-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
                        <a className="text-zinc-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
                        <a className="text-zinc-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">rss_feed</span></a>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-zinc-900 dark:text-white font-bold text-sm uppercase tracking-wider">Company</h3>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">About Us</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Careers</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Press</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Contact</a>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-zinc-900 dark:text-white font-bold text-sm uppercase tracking-wider">Legal</h3>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Terms of Service</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Privacy Policy</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Risk Disclosure</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Cookie Policy</a>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-zinc-900 dark:text-white font-bold text-sm uppercase tracking-wider">Support</h3>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">Help Center</a>
                    <a className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" href="#">FAQ</a>
                    <Link className="text-zinc-500 dark:text-zinc-400 text-sm hover:text-primary" to="/rules">Trading Rules</Link>
                </div>
            </div>
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-zinc-400 text-xs">© 2024 Persianfund. All rights reserved.</p>
                <div className="flex gap-6">
                    <span className="text-zinc-400 text-xs">English (US)</span>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};