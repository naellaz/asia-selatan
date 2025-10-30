import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainMenuItems = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tokoh', href: '#tokoh' },
  ];

  const exploreMenuItems = [
    { label: 'Awal Masuknya Islam', href: '#awal-masuk' },
    { label: 'Perkembangan Islam', href: '#perkembangan' },
    { label: 'Faktor Internal', href: '#faktor-internal' },
    { label: 'Faktor Eksternal', href: '#faktor-eksternal' },
    { label: 'Kemajuan Peradaban', href: '#kemajuan' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white/90'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection('#beranda')}
            className="flex items-center space-x-2 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3l8 5v8c0 3-2 5-8 8-6-3-8-5-8-8V8l8-5z"/>
              </svg>
            </div>
            <span className="text-slate-800 group-hover:text-amber-700">Islam Asia Selatan</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {mainMenuItems.slice(1).map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="px-4 py-2 rounded-md hover:bg-amber-50 text-slate-700 hover:text-amber-700 transition-colors"
              >
                {item.label}
              </button>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger className="px-4 py-2 rounded-md hover:bg-amber-50 text-slate-700 hover:text-amber-700 transition-colors flex items-center gap-1">
                Jelajahi
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {exploreMenuItems.map((item) => (
                  <DropdownMenuItem
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="cursor-pointer"
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t">
            {[...mainMenuItems.slice(1), ...exploreMenuItems].map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-4 py-3 hover:bg-amber-50 text-slate-700 hover:text-amber-700 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
