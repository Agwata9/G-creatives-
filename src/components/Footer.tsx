import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, Phone, Power } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Power className="w-6 h-6 fill-current" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                G-creative
              </span>
            </Link>
            <p className="text-white/50 leading-relaxed mb-8">
              Crafting premium digital experiences that help brands stand out in a crowded marketplace.
            </p>
            <div className="flex gap-4">
              {/* Social icons could go here too */}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/50">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Services</h4>
            <ul className="space-y-4 text-white/50">
              <li><Link to="/#services" className="hover:text-primary transition-colors">Branding & Identity</Link></li>
              <li><Link to="/#services" className="hover:text-primary transition-colors">Web Design</Link></li>
              <li><Link to="/#services" className="hover:text-primary transition-colors">Digital Marketing</Link></li>
              <li><Link to="/#services" className="hover:text-primary transition-colors">UI/UX Strategy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8">Contact Info</h4>
            <ul className="space-y-6 text-white/50">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Creative Studio, Design District, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@gcreative.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-sm">
          <p>© {new Date().getFullYear()} G Creative Studio. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
