import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Car className="h-6 w-6 text-primary" />
              <span className="text-2xl font-bold tracking-tight">Go<span className="text-primary">More</span></span>
            </Link>
            <p className="text-sm text-secondary-foreground/70 max-w-xs">
              More Places. More Memories. Sri Lanka's trusted peer-to-peer vehicle rental platform.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/vehicles" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">Find a Vehicle</Link></li>
              <li><Link to="/register-owner" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">List Your Vehicle</Link></li>
              <li><Link to="/how-it-works" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">How it Works</Link></li>
              <li><Link to="/contact" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/terms" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cancellation" className="text-sm text-secondary-foreground/70 hover:text-white transition-colors">Cancellation Policy</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-secondary-foreground/70">123 Galle Road, Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-secondary-foreground/70">+94 11 234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-secondary-foreground/70">hello@gomore.lk</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} GoMore. All rights reserved.
          </p>
          <div className="flex gap-4">
             {/* Fake trust badges */}
             <span className="text-xs font-semibold px-2 py-1 bg-white/5 rounded text-white/50 border border-white/10">Secure Payments</span>
             <span className="text-xs font-semibold px-2 py-1 bg-white/5 rounded text-white/50 border border-white/10">Verified Owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
