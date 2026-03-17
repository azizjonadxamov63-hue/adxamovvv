import { Link } from "react-router-dom";
import { Target, Instagram, Send, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg">Adxamov's IELTS</span>
            </div>
            <p className="text-accent-foreground/60 text-sm leading-relaxed mb-6">
              Your premium IELTS preparation platform. Achieve your target band score with expert guidance, smart tools, and proven strategies.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/adxamovv_7" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-accent-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://t.me/adxamovv7" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-accent-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Me", path: "/about" },
                { label: "IELTS Tools", path: "/tools" },
                { label: "Practice Materials", path: "/practice" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm text-accent-foreground/60 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* IELTS Skills */}
          <div>
            <h4 className="font-heading font-semibold mb-4">IELTS Skills</h4>
            <div className="flex flex-col gap-2 text-sm text-accent-foreground/60">
              <span>Listening Practice</span>
              <span>Reading Practice</span>
              <span>Writing Practice</span>
              <span>Speaking Practice</span>
              <span>Vocabulary Builder</span>
              <span>Grammar Tips</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:azizjonadxamov63@gmail.com" className="flex items-center gap-2 text-sm text-accent-foreground/60 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                azizjonadxamov63@gmail.com
              </a>
              <a href="tel:+998903471310" className="flex items-center gap-2 text-sm text-accent-foreground/60 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                +998 90 347 13 10
              </a>
            </div>
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-2">Newsletter</h5>
              <div className="flex gap-2">
                <input type="email" placeholder="Your email" className="flex-1 px-3 py-2 rounded-lg bg-accent-foreground/10 border border-accent-foreground/10 text-sm text-accent-foreground placeholder:text-accent-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary" />
                <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-accent-foreground/40">
            © {new Date().getFullYear()} Adxamov's IELTS. All rights reserved.
          </p>
          <p className="text-sm text-accent-foreground/40">
            Built for IELTS excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
