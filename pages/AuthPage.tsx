import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen w-full flex-row font-display bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 antialiased">
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Abstract chart" className="h-full w-full object-cover opacity-50 mix-blend-overlay grayscale contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPY6NPKMMM9UYG6PAWSyqsiDe03ZW2yKmtDm5E2KZjRbdGtNcpkHkYCwbEElEvFZOUTdrJe6lShtUZnfZ-Kq4Di_FoNRn_P546choCg_a7yasQtQUN6lJvCpPIEKlIzBwpOpOkTbadE8cmGQQ5leUG7f2t7DTgvYF8dRb9P8yWj8-lnQWH0jD00koXv5envMJpn6gULb8ezJzht9JMZYhXDMt07M5tMz4y1iTTJXyPr9nib_1RY9bwSKsFfwWwK7SLamtc3wT-vik" />
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/95 via-zinc-900/80 to-zinc-800/30"></div>
        </div>
        <div className="relative z-10 w-full max-w-lg px-12">
          <div className="mb-8 h-12 w-12 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-zinc-900/20">
            <span className="material-symbols-outlined text-zinc-900 text-3xl">candlestick_chart</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-6 leading-tight">
            Institutional-grade<br/> execution speed.
          </h1>
          <p className="text-lg text-zinc-300 leading-relaxed mb-8">
            Join over 10,000 professional traders leveraging our proprietary HFT infrastructure for superior market access.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-500 text-xl">verified_user</span>
              <span>SOC2 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-500 text-xl">bolt</span>
              <span>&lt;10ms Latency</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex w-full lg:w-1/2 flex-col bg-white dark:bg-zinc-900">
        <div className="lg:hidden p-6 flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-zinc-900 dark:bg-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-white dark:text-zinc-900 text-lg">candlestick_chart</span>
                </div>
                <span className="font-bold text-lg tracking-tight text-zinc-900 dark:text-white">PropTrade Pro</span>
            </Link>
        </div>
        <div className="flex flex-1 flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Welcome back</h2>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Securely access your trading dashboard</p>
            </div>

            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-200" htmlFor="email">Email Address</label>
                <div className="relative mt-2 rounded-lg shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="material-symbols-outlined text-zinc-400 text-xl">mail</span>
                  </div>
                  <input className="block w-full rounded-lg border-0 py-3.5 pl-10 text-zinc-900 ring-1 ring-inset ring-zinc-200 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-zinc-900 sm:text-sm sm:leading-6 dark:bg-zinc-950 dark:ring-zinc-800 dark:text-white dark:placeholder:text-zinc-600 dark:focus:ring-white" id="email" name="email" placeholder="trader@example.com" type="email" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-200" htmlFor="password">Password</label>
                  <div className="text-sm">
                    <a className="font-semibold text-zinc-900 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300 transition-colors" href="#">Forgot password?</a>
                  </div>
                </div>
                <div className="relative mt-2 rounded-lg shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="material-symbols-outlined text-zinc-400 text-xl">lock</span>
                  </div>
                  <input className="block w-full rounded-lg border-0 py-3.5 pl-10 pr-10 text-zinc-900 ring-1 ring-inset ring-zinc-200 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-zinc-900 sm:text-sm sm:leading-6 dark:bg-zinc-950 dark:ring-zinc-800 dark:text-white dark:placeholder:text-zinc-600 dark:focus:ring-white" id="password" name="password" placeholder="••••••••" type="password" />
                </div>
              </div>

              <div>
                <button type="submit" className="flex w-full justify-center rounded-lg bg-zinc-900 dark:bg-zinc-50 px-3 py-3.5 text-sm font-bold leading-6 text-white dark:text-zinc-900 shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white transition-all active:scale-[0.98]">
                  Sign In to Dashboard
                </button>
              </div>
            </form>
            
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white px-6 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {/* Google & Apple Buttons mockup */}
               <button className="flex w-full items-center justify-center gap-3 rounded-lg bg-white dark:bg-zinc-950 px-3 py-3 text-sm font-semibold text-zinc-900 dark:text-white shadow-sm ring-1 ring-inset ring-zinc-200 dark:ring-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                  <span className="text-sm font-medium">Google</span>
               </button>
               <button className="flex w-full items-center justify-center gap-3 rounded-lg bg-white dark:bg-zinc-950 px-3 py-3 text-sm font-semibold text-zinc-900 dark:text-white shadow-sm ring-1 ring-inset ring-zinc-200 dark:ring-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                  <span className="text-sm font-medium">Apple</span>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
