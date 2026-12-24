import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const ALL_SECTIONS = ['home', ...NAV_ITEMS.map((item) => item.id)];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(isHome ? ALL_SECTIONS : []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    navigate(`/#${id}`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0E0E0D]/88 backdrop-blur-md border-b border-[#292824]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="editorial-container flex h-16 md:h-[4.5rem] items-center justify-between gap-4"
      >
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setMenuOpen(false);
          }}
          className="group flex flex-col leading-none shrink-0"
        >
          <span className="font-sans text-[0.8rem] font-medium tracking-[0.14em] text-[#F3F1EB] transition-colors group-hover:text-[#C65D3A]">
            {profile.shortName}
          </span>
          <span className="font-meta mt-1 text-[0.6rem] text-[#9A968E]">
            {profile.role}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          <ul className="flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative font-meta text-[0.68rem] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F3F1EB]'
                        : 'text-[#9A968E] hover:text-[#F3F1EB]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#C65D3A]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <span aria-hidden="true" className="h-4 w-px bg-[#292824]" />

          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#F3F1EB] transition-colors duration-200 hover:text-[#C65D3A]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-[#292824] text-[#F3F1EB] transition-colors hover:border-[#F3F1EB]"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className={`md:hidden border-t border-[#292824] bg-[#0E0E0D] transition-all duration-300 ${
          menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="editorial-container py-8 flex flex-col gap-6">
          <ul className="flex flex-col divide-y divide-[#292824]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-baseline justify-between py-4 transition-colors ${
                      isActive ? 'text-[#C65D3A]' : 'text-[#F3F1EB]'
                    }`}
                  >
                    <span className="font-editorial text-3xl leading-none">
                      {item.label}
                    </span>
                    <span className="font-meta text-[#9A968E]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-2 flex items-center justify-between">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 border border-[#F3F1EB] bg-[#F3F1EB] px-5 py-3 font-meta text-[#0E0E0D] transition-colors hover:bg-[#C65D3A] hover:border-[#C65D3A] hover:text-[#F3F1EB]"
            >
              Download Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span className="font-meta text-[#9A968E]">{profile.location}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
