import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Impact', href: '/impact' },
    { name: 'Get Involved', href: '/get-involved' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-peace border-b border-border/50 sticky top-0 z-50 backdrop-blur-sm bg-background/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
              <Heart className="h-6 w-6 text-compassion" />
              Hope for Gaza
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive(item.href) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild variant="urgent" size="sm">
                <Link to="/donate">Donate Now</Link>
              </Button>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-border/50 py-4">
              <nav className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      isActive(item.href) ? 'text-primary' : 'text-muted-foreground'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button asChild variant="urgent" size="sm" className="w-fit">
                  <Link to="/donate" onClick={() => setIsMenuOpen(false)}>
                    Donate Now
                  </Link>
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-solidarity text-peace">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Organization Info */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl mb-4">
                <Heart className="h-6 w-6 text-compassion" />
                Hope for Gaza
              </div>
              <p className="text-peace/80 mb-4">
                Providing emergency relief — food, medicine, clean water, and shelter — 
                for families affected by the ongoing humanitarian crisis.
              </p>
              <div className="flex gap-4">
                <Facebook className="h-5 w-5 text-peace/60 hover:text-peace cursor-pointer transition-colors" />
                <Instagram className="h-5 w-5 text-peace/60 hover:text-peace cursor-pointer transition-colors" />
                <Twitter className="h-5 w-5 text-peace/60 hover:text-peace cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-peace/80">
                <li><Link to="/about" className="hover:text-peace transition-colors">About Us</Link></li>
                <li><Link to="/impact" className="hover:text-peace transition-colors">Our Impact</Link></li>
                <li><Link to="/get-involved" className="hover:text-peace transition-colors">Get Involved</Link></li>
                <li><Link to="/contact" className="hover:text-peace transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-peace/80">
                <li><a href="#" className="hover:text-peace transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-peace transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-peace transition-colors">Donation Policy</a></li>
                <li><a href="#" className="hover:text-peace transition-colors">Financial Transparency</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-peace/20 mt-8 pt-8 text-center text-peace/60">
            <p>&copy; 2024 Hope for Gaza. All rights reserved. 100% of donations go directly to relief efforts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;