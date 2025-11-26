import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Target } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 lg:pt-40 lg:pb-32 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary leading-tight">
              Grow Your <br />
              <span className="text-primary font-bold">Wealth Naturally</span>
            </h1>
            <p className="text-text-muted text-lg max-w-lg">
              Expert investment advisory services rooted in deep market knowledge. Let us help you cultivate long-term financial prosperity with sustainable, growth-focused strategies.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/contact#contact-form" className="bg-primary text-background dark:text-accent px-8 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all flex items-center gap-2">
                Start Your Journey <ArrowRight size={18} />
              </Link>
              <Link to="/hub" className="bg-transparent border border-text-secondary text-text-secondary px-8 py-3 rounded-md font-medium hover:border-primary hover:text-primary transition-all">
                Explore Investment Options
              </Link>
            </div>
          </div>

          {/* Right Content - Cards */}
          <div className="w-full lg:w-5/12">
            <div className="bg-accent rounded-2xl p-6 md:p-8 shadow-2xl border border-border/10 dark:border-white/5 relative">
              {/* Decorative faint glow behind card */}
              <div className="absolute -inset-1 bg-primary/20 blur-xl -z-10 rounded-full opacity-20"></div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                    <TrendingUp className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-text-primary font-semibold text-lg">Portfolio Growth</h3>
                    <p className="text-text-muted text-sm mt-1">Sustainable returns over time focused on compounding wealth.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                    <ShieldCheck className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-text-primary font-semibold text-lg">Risk Management</h3>
                    <p className="text-text-muted text-sm mt-1">Protecting your investments through strategic diversification.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                    <Target className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-text-primary font-semibold text-lg">Goal Planning</h3>
                    <p className="text-text-muted text-sm mt-1">Tailored objectives aligned with your life milestones.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};