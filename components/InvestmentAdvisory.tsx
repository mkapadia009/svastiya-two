import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  PieChart, 
  Briefcase, 
  Building2, 
  ScrollText, 
  TrendingUp, 
  Users, 
  Coins, 
  BarChart3, 
  Globe, 
  UserCheck, 
  ShieldCheck, 
  Star,
  Landmark
} from 'lucide-react';

export const InvestmentAdvisory: React.FC = () => {
  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 lg:py-28 px-4 overflow-hidden">
        {/* Background gradient hint */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-block bg-accent px-4 py-1.5 rounded-full text-sm text-text-secondary mb-8 border border-border/10 dark:border-white/5 shadow-sm">
            Investment Advisory Services
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary mb-6 leading-tight">
            Grow Your Wealth <br />
            <span className="text-primary font-bold">With Expert Guidance</span>
          </h1>
          
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            From portfolio management to alternative investments, we provide personalized investment strategies that help you achieve your financial aspirations.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact#contact-form" className="bg-primary text-background dark:text-accent px-8 py-3.5 rounded-md font-bold hover:bg-primary/90 transition-all flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5">
               Start Your Investment Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Comprehensive Solutions */}
      <section className="py-16 md:py-20 px-4 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary mb-4">Comprehensive Investment Solutions</h2>
            <p className="text-text-muted text-lg">
              Our investment advisory services are designed to help you build, preserve, and grow your wealth over time.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <SolutionCard 
              icon={PieChart}
              title="Portfolio Management"
              description="Comprehensive portfolio strategies tailored to your risk profile and financial goals."
              features={['Asset Allocation', 'Risk Management', 'Performance Monitoring', 'Rebalancing']}
            />
            <SolutionCard 
              icon={Briefcase}
              title="Investment Advisory"
              description="Expert guidance on asset allocation across traditional and alternative investments."
              features={['Investment Strategy', 'Market Analysis', 'Due Diligence', 'Investment Selection']}
            />
            <SolutionCard 
              icon={Building2}
              title="Alternative Investments"
              description="Access to private equity, real estate, and other exclusive investment opportunities."
              features={['Private Equity', 'Real Estate', 'Hedge Funds', 'Structured Products']}
            />
            <SolutionCard 
              icon={ScrollText}
              title="Wealth Planning"
              description="Strategic planning for wealth preservation and generational transfer."
              features={['Estate Planning', 'Tax Optimization', 'Succession Planning', 'Trust Services']}
            />
            <SolutionCard 
              icon={TrendingUp}
              title="Market Analysis"
              description="In-depth market research and trend analysis to inform investment decisions."
              features={['Economic Research', 'Sector Analysis', 'Risk Assessment', 'Opportunity Identification']}
            />
            <SolutionCard 
              icon={Users}
              title="Family Office Services"
              description="Dedicated support for high-net-worth individuals and families."
              features={['Consolidated Reporting', 'Family Governance', 'Next-Gen Education', 'Lifestyle Management']}
            />
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="py-16 md:py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl font-light text-text-primary mb-4">Investment Opportunities</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Access a diverse range of investment options across multiple asset classes and markets.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl mx-auto">
            <OpportunityCard icon={Coins} label="Mutual Funds" />
            <OpportunityCard icon={BarChart3} label="Equity Markets" />
            <OpportunityCard icon={Landmark} label="Fixed Income" />
            <OpportunityCard icon={Globe} label="International Markets" />
            <OpportunityCard icon={UserCheck} label="Private Equity" />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 md:py-20 px-4 bg-accent/20 border-y border-border/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-light text-text-primary text-center mb-12 md:mb-16">Why Choose Our Investment Advisory</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Star className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Personalized Strategies</h3>
              <p className="text-text-muted leading-relaxed">
                Every investment strategy is tailored to your unique financial goals, risk tolerance, and timeline.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Risk Management</h3>
              <p className="text-text-muted leading-relaxed">
                Sophisticated risk management techniques to protect and preserve your wealth across market cycles.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <TrendingUp className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Proven Performance</h3>
              <p className="text-text-muted leading-relaxed">
                Track record of delivering consistent returns and helping clients achieve their financial objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-background text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-light text-primary mb-6">
            Ready to Grow Your Wealth?
          </h2>
          <p className="text-lg text-text-secondary mb-10">
            Let's create a personalized investment strategy that aligns with your financial goals.
          </p>
          <Link to="/contact#contact-form" className="inline-block bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-10 rounded-md transition-all hover:-translate-y-1 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

// Helper Components
interface SolutionCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}

const SolutionCard: React.FC<SolutionCardProps> = ({ icon: Icon, title, description, features }) => (
  <div className="bg-accent rounded-xl p-8 border border-border/10 dark:border-white/5 hover:border-primary/30 transition-all duration-300 group h-full hover:shadow-lg hover:shadow-primary/5">
    <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
      <Icon className="w-7 h-7 text-primary" />
    </div>
    <h3 className="text-xl font-semibold text-text-primary mb-3">{title}</h3>
    <p className="text-text-muted text-sm mb-6 leading-relaxed border-b border-border/10 dark:border-white/5 pb-6">
      {description}
    </p>
    <ul className="space-y-3">
      {features.map((item, idx) => (
        <li key={idx} className="flex items-center gap-3 text-sm text-text-secondary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

interface OpportunityCardProps {
  icon: React.ElementType;
  label: string;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ icon: Icon, label }) => (
  <div className="bg-accent/50 border border-border/10 dark:border-white/5 p-6 md:p-8 rounded-xl flex flex-col items-center justify-center text-center hover:border-primary/50 hover:bg-accent transition-all duration-300 group cursor-default min-w-[160px] md:min-w-[200px] flex-1">
    <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <span className="text-text-primary font-medium text-lg">{label}</span>
  </div>
);