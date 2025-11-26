import React from 'react';
import { TrendingUp, Users, Target } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-light text-text-primary text-center mb-12 md:mb-20">Why Choose Svastiya</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-normal text-text-primary mb-3">Proven Track Record</h3>
            <p className="text-text-muted leading-relaxed">
              Over ₹200 Cr+ in assets under management with consistent performance across market cycles.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Users className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-normal text-text-primary mb-3">Personalized Approach</h3>
            <p className="text-text-muted leading-relaxed">
              Tailored strategies that align with your specific goals, risk tolerance, and timeline.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Target className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-normal text-text-primary mb-3">Comprehensive Solutions</h3>
            <p className="text-text-muted leading-relaxed">
              End-to-end financial services from investment advisory to corporate transactions.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};