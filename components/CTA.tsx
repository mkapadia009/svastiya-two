import React from 'react';
import { Link } from 'react-router-dom';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-primary/5 border-y border-border/10 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-4xl font-light text-primary mb-6">
          Ready to Start Your Financial Journey?
        </h2>
        <p className="text-lg text-text-secondary mb-10">
          Join hundreds of satisfied clients who trust Svastiya for their financial growth.
        </p>
        <Link to="/contact#contact-form" className="inline-block bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-10 rounded-md transition-transform hover:-translate-y-1 shadow-lg shadow-primary/20">
          Schedule Consultation
        </Link>
      </div>
    </section>
  );
};