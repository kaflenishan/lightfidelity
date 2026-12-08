import { useEffect, useState } from 'react';
import { Maximize2, Menu, Minimize2, Moon, Sun, X } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('lifi-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lifi-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser blocks fullscreen
    }
  };

  const navItems = [
    { href: '#top', label: '3D Model' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#simulator', label: 'Live Beam Demo' },
    { href: '#documentary', label: 'Introduction' },
    { href: '#applications', label: 'Uses' },
    { href: '#comparison', label: 'Li-Fi vs Wi-Fi' },
  ];

  return (
    <>
      <header className="nav">
        <div className="container nav__inner">
          <a href="#top" className="nav__brand">
            <span className="nav__dot" aria-hidden="true" />
            <span>Li-Fi · Light Fidelity</span>
          </a>

          <nav className="nav__links" aria-label="Exhibition sections">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span>{theme === 'dark' ? 'Bright' : 'Dark'}</span>
            </button>

            <button
              type="button"
              className="nav__icon-btn"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit exhibition fullscreen' : 'Enter exhibition fullscreen'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="nav__kiosk-label">
                {isFullscreen ? 'Exit Kiosk' : 'Kiosk'}
              </span>
            </button>

            <button
              type="button"
              className="nav__menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="nav__mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
