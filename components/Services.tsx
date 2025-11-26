import React from 'react';
import { PieChart, Building2 } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-20 bg-background relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl font-light text-text-primary mb-4">Complete Financial Solutions</h2>
          <p className="text-text-muted">
            From individual wealth management to corporate financial advisory, we provide comprehensive solutions tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 */}
          <div className="bg-accent rounded-xl p-6 md:p-10 border border-border/10 dark:border-white/5 hover:border-primary/30 transition-all duration-300 group shadow-lg dark:shadow-none">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full group-hover:bg-primary/20 transition-colors">
                <PieChart className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl text-center font-light text-text-primary mb-4">Investment Advisory Services</h3>
            <p className="text-text-muted text-center mb-8">
              Comprehensive wealth management solutions for individuals and families.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Portfolio Management
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Asset Allocation
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Alternative Investments
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Wealth Planning
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-accent rounded-xl p-6 md:p-10 border border-border/10 dark:border-white/5 hover:border-primary/30 transition-all duration-300 group shadow-lg dark:shadow-none">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full group-hover:bg-primary/20 transition-colors">
                <Building2 className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl text-center font-light text-text-primary mb-4">Corporate Advisory Services</h3>
            <p className="text-text-muted text-center mb-8">
              Strategic financial guidance for growing companies and enterprises.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Capital Raising
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                M&A Advisory
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Financial Restructuring
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                Corporate Strategy
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};