import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-accent pt-20 pb-10 border-t border-border/10 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Logo className="h-12 w-auto" />
            </div>
             <div className="text-sm font-semibold text-text-primary uppercase tracking-wider mt-1">
              Financial Advisors LLP
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Growing wealth through expert guidance and sustainable investment strategies.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-text-primary font-medium mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <span>contact@svastiya.com</span>
              </li>
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <span>+91 98202 25970</span>
              </li>
              <li className="flex items-start gap-3 text-text-secondary text-sm">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/about" 
                  className="text-text-secondary hover:text-primary text-sm transition-colors text-left"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/hub" 
                  className="text-text-secondary hover:text-primary text-sm transition-colors text-left"
                >
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact#contact-form" 
                  className="text-text-secondary hover:text-primary text-sm transition-colors text-left"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Placeholder */}
           <div>
             {/* Can be used for extra links or newsletter in future */}
          </div>

        </div>

        <div className="border-t border-border/10 dark:border-white/5 pt-8 text-center">
          <p className="text-text-muted text-xs">
            © 2025 Traverse TEC Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};