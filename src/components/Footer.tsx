import { Link } from "react-router-dom";
import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  brand: string;
  basePath: string;
  links: { label: string; path: string }[];
}

const Footer = ({ brand, basePath, links }: FooterProps) => (
  <footer className="industrial-gradient text-primary-foreground">
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3 className="font-display text-xl font-bold mb-4">{brand}</h3>
          <p className="text-primary-foreground/60 text-sm leading-relaxed">
            Leading provider of industrial engineering solutions, manufacturing excellence, and innovative insulation systems.
          </p>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-accent hover:text-accent/80 transition-colors text-sm"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Quick Links</h4>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-center gap-2"><Phone size={14} /> +44 (0) 1onal 234 567</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@{brand.toLowerCase().replace(/\s/g, '')}.com</li>
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5" /> Industrial Estate, Sheffield, UK</li>
          </ul>
        </div>

        {/* Certifications */}
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Certifications</h4>
          <div className="space-y-2 text-sm text-primary-foreground/70">
            <p>ISO 9001:2015</p>
            <p>ISO 14001:2015</p>
            <p>OHSAS 18001</p>
            <p>CE Marking</p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/40">
        © {new Date().getFullYear()} {brand}. All rights reserved. | Demo Presentation Only
      </div>
    </div>
  </footer>
);

export default Footer;
