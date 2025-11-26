import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  TrendingUp, 
  Coins, 
  LineChart, 
  Landmark, 
  FileText, 
  BookOpen,
  Video,
  ClipboardCheck
} from 'lucide-react';

export const KnowledgeHub: React.FC = () => {
  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 px-4 overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary mb-6">
            Investment <span className="text-primary font-bold">Knowledge Hub</span>
          </h1>
          <p className="text-text-muted text-lg max-w-3xl mx-auto mb-16 leading-relaxed">
            Explore our comprehensive guide to alternative investment products. From REITs to 
            private equity, discover opportunities beyond traditional assets.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 max-w-4xl mx-auto bg-accent border border-border/10 dark:border-white/5 rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="text-center border-b md:border-b-0 md:border-r border-border/10 dark:border-white/10 pb-6 md:pb-0 last:border-0 last:pb-0">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">6+</div>
              <div className="text-sm text-text-secondary">Alternative Investment Categories</div>
            </div>
            <div className="text-center border-b md:border-b-0 md:border-r border-border/10 dark:border-white/10 pb-6 md:pb-0 last:border-0 last:pb-0">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">₹5L+</div>
              <div className="text-sm text-text-secondary">Minimum Investment Options</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">25%</div>
              <div className="text-sm text-text-secondary">Maximum Expected Returns</div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Investment Products Grid */}
      <section className="py-16 md:py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary mb-4">Alternative Investment Products</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Diversify your portfolio with these carefully curated alternative investment 
              opportunities, each offering unique risk-return profiles and market exposures.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ProductCard 
              icon={Building2}
              tag="Real Estate"
              title="Real Estate Investment Trusts (REITs)"
              description="Diversified real estate exposure through publicly traded trusts offering regular income and capital appreciation potential."
              stats={{
                risk: { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-500' },
                minInv: '₹5 Lakhs',
                returns: '8-12% p.a.'
              }}
              features={['Regular dividends', 'Liquidity', 'Professional management', 'Diversification']}
            />

            <ProductCard 
              icon={TrendingUp}
              tag="Private Equity"
              title="Private Equity Funds"
              description="Direct investment in private companies with high growth potential, typically with 5-7 year investment horizons."
              stats={{
                risk: { label: 'High', color: 'bg-red-500/20 text-red-600 dark:text-red-500' },
                minInv: '₹1 Crore',
                returns: '15-25% p.a.'
              }}
              features={['High growth potential', 'Active management', 'Long-term horizon', 'Exclusive access']}
            />

            <ProductCard 
              icon={Coins}
              tag="Commodities"
              title="Commodity Futures"
              description="Investment in physical commodities like gold, silver, oil, and agricultural products through futures contracts."
              stats={{
                risk: { label: 'High', color: 'bg-red-500/20 text-red-600 dark:text-red-500' },
                minInv: '₹2 Lakhs',
                returns: 'Variable'
              }}
              features={['Inflation hedge', 'Portfolio diversification', 'Global exposure', 'Leverage options']}
            />

            <ProductCard 
              icon={LineChart}
              tag="Hedge Funds"
              title="Alternative Investment Funds (AIFs)"
              description="Sophisticated investment strategies including long-short equity, market neutral, and arbitrage strategies."
              stats={{
                risk: { label: 'Medium-High', color: 'bg-orange-500/20 text-orange-600 dark:text-orange-500' },
                minInv: '₹1 Crore',
                returns: '12-18% p.a.'
              }}
              features={['Market neutral strategies', 'Professional management', 'Risk mitigation', 'Alpha generation']}
            />

            <ProductCard 
              icon={Landmark}
              tag="Infrastructure"
              title="Infrastructure Investment Trusts (InvITs)"
              description="Investment in income-generating infrastructure assets like highways, power transmission, and telecommunications."
              stats={{
                risk: { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-500' },
                minInv: '₹10 Lakhs',
                returns: '8-14% p.a.'
              }}
              features={['Stable cash flows', 'Regulated returns', 'Essential services', 'Long-term contracts']}
            />

            <ProductCard 
              icon={FileText}
              tag="Structured Products"
              title="Market Linked Debentures"
              description="Debt instruments with returns linked to market indices, offering principal protection with upside potential."
              stats={{
                risk: { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-500' },
                minInv: '₹5 Lakhs',
                returns: '6-15% p.a.'
              }}
              features={['Principal protection', 'Market participation', 'Fixed tenure', 'Tax efficiency']}
            />
          </div>
        </div>
      </section>

      {/* Investment Education */}
      <section className="py-16 md:py-24 px-4 bg-background border-t border-border/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl font-light text-text-primary mb-4">Investment Education</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Enhance your investment knowledge with our educational resources and market insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <EducationCard 
              icon={BookOpen}
              title="Market Research Reports"
              description="In-depth analysis of market trends and investment opportunities across various asset classes."
            />
            <EducationCard 
              icon={Video}
              title="Investment Webinars"
              description="Regular educational sessions with our experts covering alternative investment strategies."
            />
            <EducationCard 
              icon={ClipboardCheck}
              title="Risk Assessment Tools"
              description="Interactive tools to help you understand your risk profile and suitable investment options."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary/5 px-4 border-t border-border/10 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-light text-primary mb-6">
            Ready to Explore Alternative Investments?
          </h2>
          <p className="text-lg text-text-secondary mb-10">
            Our experts are ready to help you navigate the world of alternative investments and build a diversified portfolio tailored to your goals.
          </p>
          <Link to="/contact#contact-form" className="inline-block bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-10 rounded-md transition-transform hover:-translate-y-1 shadow-lg shadow-primary/20">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

// Helper Components

interface ProductCardProps {
  icon: React.ElementType;
  tag: string;
  title: string;
  description: string;
  stats: {
    risk: { label: string; color: string };
    minInv: string;
    returns: string;
  };
  features: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({ icon: Icon, tag, title, description, stats, features }) => (
  <div className="bg-accent border border-border/10 dark:border-white/5 rounded-xl p-6 md:p-8 hover:border-primary/30 transition-all duration-300 relative group shadow-sm hover:shadow-md">
    {/* Header */}
    <div className="flex justify-between items-start mb-6">
      <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <span className="bg-background/50 text-text-secondary text-xs px-3 py-1 rounded-full border border-border/10 dark:border-white/10 font-medium h-fit">
        {tag}
      </span>
    </div>

    {/* Content */}
    <h3 className="text-xl font-bold text-text-primary mb-3">{title}</h3>
    <p className="text-text-muted text-sm mb-8 leading-relaxed h-auto md:h-16">
      {description}
    </p>

    {/* Stats Grid */}
    <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8 bg-background/50 p-4 rounded-lg border border-border/10 dark:border-white/5">
      <div>
        <div className="text-xs text-text-muted mb-1">Risk Level</div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stats.risk.color}`}>
          {stats.risk.label}
        </span>
      </div>
      <div>
        <div className="text-xs text-text-muted mb-1">Min Investment</div>
        <div className="text-sm font-semibold text-text-primary">{stats.minInv}</div>
      </div>
      <div>
        <div className="text-xs text-text-muted mb-1">Expected Returns</div>
        <div className="text-sm font-semibold text-primary">{stats.returns}</div>
      </div>
    </div>

    {/* Features */}
    <div className="mb-8">
      <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">Key Features:</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {feature}
          </div>
        ))}
      </div>
    </div>

    {/* Actions */}
    <div className="flex gap-4">
      <Link 
        to="/contact#contact-form" 
        className="flex-1 bg-primary text-background dark:text-accent text-sm font-semibold py-2.5 rounded hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
      >
        Learn More 
      </Link>
    </div>
  </div>
);

interface EducationCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const EducationCard: React.FC<EducationCardProps> = ({ icon: Icon, title, description }) => (
  <div className="bg-accent border border-border/10 dark:border-white/5 p-6 md:p-8 rounded-xl text-center hover:border-primary/30 transition-all duration-300 h-full shadow-sm">
    <div className="flex justify-center mb-6">
       {/* Use a subtle circle bg for icon */}
       <div className="w-12 h-12 rounded-full border border-border/10 dark:border-white/10 flex items-center justify-center bg-background/50">
         <Icon className="w-6 h-6 text-primary" />
       </div>
    </div>
    <h3 className="text-lg font-bold text-text-primary mb-3">{title}</h3>
    <p className="text-text-muted text-sm leading-relaxed">
      {description}
    </p>
  </div>
);