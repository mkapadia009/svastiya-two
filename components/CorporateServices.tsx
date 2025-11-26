import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  BarChart3, 
  Monitor, 
  Stethoscope, 
  Landmark, 
  Factory, 
  Zap, 
  Building, 
  ShoppingBag, 
  Handshake, 
  ShieldCheck,
  Briefcase
} from 'lucide-react';

export const CorporateServices: React.FC = () => {
  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 lg:py-28 px-4 overflow-hidden">
        {/* Background gradient hint */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-block bg-accent px-4 py-1.5 rounded-full text-sm text-text-secondary mb-8 border border-border/10 dark:border-white/5 shadow-sm">
            Corporate Advisory Services
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary mb-6 leading-tight">
            Strategic Financial Advisory <br />
            <span className="text-primary font-bold">for Growing Companies</span>
          </h1>
          
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Empowering businesses with strategic financial guidance, from startup funding to enterprise-level transactions. We partner with companies at every stage of growth.
          </p>
          
          <div className="flex justify-center">
            <Link to="/contact#contact-form" className="bg-primary text-background dark:text-accent px-8 py-3.5 rounded-md font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20 w-full sm:w-auto justify-center">
               <Briefcase size={18} /> Schedule Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Comprehensive Solutions */}
      <section className="py-16 md:py-20 px-4 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary mb-4">Comprehensive Corporate Solutions</h2>
            <p className="text-text-muted text-lg">
              From capital raising to strategic exits, we provide the expertise your business needs to thrive.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <ServiceCard 
              icon={FileText}
              title="Capital Raising & Fundraising"
              description="Strategic guidance for equity and debt financing, from seed rounds to IPOs."
              features={['Equity Financing', 'Debt Structuring', 'Investor Relations', 'Due Diligence Support']}
            />
            <ServiceCard 
              icon={TrendingUp}
              title="Mergers & Acquisitions"
              description="End-to-end M&A advisory services for strategic growth and exit opportunities."
              features={['Buy-side Advisory', 'Sell-side Advisory', 'Valuation Services', 'Deal Structuring']}
            />
            <ServiceCard 
              icon={DollarSign}
              title="Financial Restructuring"
              description="Expert guidance through financial challenges and optimization opportunities."
              features={['Debt Restructuring', 'Operational Improvement', 'Cash Flow Management', 'Turnaround Strategy']}
            />
            <ServiceCard 
              icon={Users}
              title="Corporate Strategy"
              description="Strategic planning and execution support for sustainable business growth."
              features={['Strategic Planning', 'Market Analysis', 'Business Model Design', 'Growth Strategy']}
            />
            <ServiceCard 
              icon={Target}
              title="Venture Capital Services"
              description="Comprehensive support for startups and emerging companies seeking growth capital."
              features={['Pitch Deck Development', 'Financial Modeling', 'Investor Matching', 'Term Sheet Negotiation']}
            />
            <ServiceCard 
              icon={BarChart3}
              title="Financial Planning & Analysis"
              description="Data-driven insights and financial modeling for informed decision making."
              features={['Financial Forecasting', 'Budget Planning', 'Performance Analytics', 'KPI Development']}
            />
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 md:py-24 px-4 bg-accent/20 border-y border-border/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl font-light text-text-primary mb-4">Industries We Serve</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Our expertise spans across diverse sectors, bringing specialized knowledge to your industry.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <IndustryCard icon={Monitor} label="Technology & Software" />
            <IndustryCard icon={Stethoscope} label="Healthcare & Biotech" />
            <IndustryCard icon={Landmark} label="Financial Services" />
            <IndustryCard icon={Factory} label="Manufacturing" />
            <IndustryCard icon={Zap} label="Energy & Utilities" />
            <IndustryCard icon={Building} label="Real Estate" />
            <IndustryCard icon={ShoppingBag} label="Consumer Goods" />
            <IndustryCard icon={Handshake} label="Professional Services" />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 md:py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-light text-text-primary text-center mb-12 md:mb-16">Why Companies Choose Svastiya</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Zap className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Proven Track Record</h3>
              <p className="text-text-muted leading-relaxed">
                Successfully completed over 200+ corporate transactions with a combined value exceeding $2B.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Industry Expertise</h3>
              <p className="text-text-muted leading-relaxed">
                Deep sector knowledge combined with extensive network of investors, partners, and advisors.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-text-primary mb-3">Personalized Approach</h3>
              <p className="text-text-muted leading-relaxed">
                Tailored solutions that align with your business objectives and growth trajectory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-background text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-light text-primary mb-6">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-lg text-text-secondary mb-10">
            Let's discuss how our corporate advisory services can help your business reach its next milestone.
          </p>
          <Link to="/contact#contact-form" className="inline-block bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-10 rounded-md transition-transform hover:-translate-y-1 shadow-lg shadow-primary/20">
            Schedule a Meeting
          </Link>
        </div>
      </section>
    </div>
  );
};

// Helper Components
interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description, features }) => (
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

interface IndustryCardProps {
  icon: React.ElementType;
  label: string;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ icon: Icon, label }) => (
  <div className="bg-accent/50 border border-border/10 dark:border-white/5 p-6 md:p-8 rounded-xl flex flex-col items-center justify-center text-center hover:border-primary/50 hover:bg-accent transition-all duration-300 group cursor-default">
    <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <span className="text-text-primary font-medium">{label}</span>
  </div>
);