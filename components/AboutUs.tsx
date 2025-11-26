import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Award } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">
      {/* Our Evolution Section */}
      <section className="py-16 md:py-28 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-text-primary text-center mb-10 md:mb-16">
            Our Evolution
          </h1>
          
          <div className="space-y-6 md:space-y-8 text-text-secondary text-base md:text-lg leading-relaxed text-left">
            <p>
              Svastiya Financial Services was born with a vision to provide new age financial advisory 
              services aided by technology in today's fast-moving economic world. Our journey represents 
              the perfect convergence of deep financial expertise and cutting-edge technology solutions.
            </p>
            <p>
              Our unique approach combines traditional financial wisdom with modern technological 
              capabilities, allowing us to deliver advisory services with a difference. We understand that in 
              today's dynamic markets, clients need more than just advice – they need intelligent, 
              technology-enabled solutions that can adapt and evolve.
            </p>
            <p>
              Today, we manage over ₹200 crores in assets and have successfully advised on numerous 
              corporate transactions, serving 500+ clients across India and globally. Our integrated 
              approach leverages technology to provide faster, more accurate, and more personalized 
              financial advisory services.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 md:py-24 px-4 bg-accent/20 border-y border-border/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-light text-text-primary text-center mb-12 md:mb-20">
            Our Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
            {/* Value 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <TrendingUp className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Technology-Enabled Growth</h3>
              <p className="text-text-muted leading-relaxed">
                We leverage cutting-edge technology to deliver faster, more accurate, and personalized financial 
                solutions that drive sustainable growth.
              </p>
            </div>

            {/* Value 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Client-First Innovation</h3>
              <p className="text-text-muted leading-relaxed">
                Every solution we develop is tailored to your unique needs, combining personalized service with 
                innovative technology for superior outcomes.
              </p>
            </div>

            {/* Value 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Excellence & Integrity</h3>
              <p className="text-text-muted leading-relaxed">
                We maintain the highest standards of professionalism and transparency, building trust 
                through consistent excellence and ethical practices.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Simple CTA for continuity */}
      <section className="py-16 md:py-24 bg-background text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-light text-primary mb-6">
            Join Our Journey
          </h2>
          <p className="text-lg text-text-secondary mb-10">
            Discover how our technology-driven approach can work for you.
          </p>
          <Link to="/contact#contact-form" className="inline-block bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-10 rounded-md transition-transform hover:-translate-y-1 shadow-lg shadow-primary/20">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};