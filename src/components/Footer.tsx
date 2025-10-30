export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickLinks = [
    { label: 'Awal Masuknya Islam', href: '#awal-masuk' },
    { label: 'Perkembangan Islam', href: '#perkembangan' },
    { label: 'Tokoh-Tokoh Penting', href: '#tokoh' },
    { label: 'Kemajuan Peradaban', href: '#kemajuan' },
  ];

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center border border-amber-500/30">
                  <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3l8 5v8c0 3-2 5-8 8-6-3-8-5-8-8V8l8-5z"/>
                  </svg>
                </div>
                <span>Islam Asia Selatan</span>
              </div>
              <p className="text-white/70 text-sm">
                Website edukasi tentang sejarah dan perkembangan Islam di Asia Selatan
              </p>
            </div>
            
            <div>
              <div className="mb-3">Navigasi Cepat</div>
              <ul className="space-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-white/70 hover:text-white transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <div className="mb-3">Kontak</div>
              <p className="text-sm text-white/70 mb-2">
                Website ini dibuat untuk tujuan edukasi dan pembelajaran
              </p>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
            <p>© 2025 Website Edukasi – Perkembangan Islam di Asia Selatan</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
