import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, HeartHandshake, Phone, Globe, ChevronDown } from 'lucide-react';
import { ORG_INFO } from '../data/organization';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Activities', to: '/activities' },
  { label: 'Our Areas', to: '/our-areas/regional-area' },
  { label: 'Management', to: '/management' },
  { label: 'Member', to: '/team' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

const INITIATIVE_LINKS = [
  { label: 'Women Empowerment', to: '/women-empowerment' },
  { label: 'Healthcare & Social Welfare', to: '/healthcare-welfare' },
];

const AREA_LINKS = [
  { label: 'Regional Area', to: '/our-areas/regional-area' },
  { label: 'Working Area', to: '/our-areas/working-area' },
];

export default function Navbar({ onOpenSupport }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top utility bar */}
      <div className="hidden bg-[#004D26] text-white/90 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-medium text-[#83C900]">
              Working Area: {ORG_INFO.workingArea}
            </span>
            <span className="hidden md:inline text-white/60">|</span>
            <span className="hidden md:inline text-white/85">
              Reg. No. 04001 &bull; 12A &amp; 80G Registered &bull; CSR00091400
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={ORG_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-[#83C900]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F28C00]" />
              <span>{ORG_INFO.phone}</span>
            </a>
            <a
              href={ORG_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#83C900]"
            >
              <Globe className="h-3.5 w-3.5 text-[#F28C00]" />
              <span>{ORG_INFO.domain}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navbar */}
      <nav
        aria-label="Primary navigation"
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#006B32]/15 bg-white/95 shadow-md backdrop-blur-md'
            : 'border-[#006B32]/10 bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 py-2.5 sm:px-4 lg:px-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
          >
            <img
              src="/logo.png"
              alt="GREENS OF SOCIAL SOCIETY logo"
              className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-14"
            />

          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {PRIMARY_LINKS.map((item) => {
              if (item.to === '/activities' || item.to === '/our-areas/regional-area') {
                const isActivities = item.to === '/activities';
                const dropdownKey = isActivities ? 'activities' : 'areas';
                const isGroupActive = isActivities
                  ? location.pathname === '/activities' ||
                    location.pathname === '/women-empowerment' ||
                    location.pathname === '/healthcare-welfare'
                  : location.pathname === '/programs' ||
                    location.pathname.startsWith('/our-areas');
                const subLinks = isActivities
                  ? [{ label: 'All 6 Activity Pillars', to: '/activities' }, ...INITIATIVE_LINKS]
                  : AREA_LINKS;

                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(dropdownKey)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `inline-flex items-center gap-1 rounded-lg px-2 py-2 text-[13px] xl:px-2.5 xl:text-sm font-medium transition whitespace-nowrap ${
                            isActive || isGroupActive
                              ? 'bg-[#F4FAF3] text-[#006B32] font-semibold'
                              : 'text-[#24352B] hover:bg-[#F4FAF3] hover:text-[#006B32]'
                          }`
                        }
                      >
                        {item.label}
                        <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                      </NavLink>
                    </div>
                    {openDropdown === dropdownKey && (
                      <div className="absolute left-0 top-full pt-1 w-64">
                        <div className="rounded-xl border border-[#006B32]/15 bg-white p-1.5 shadow-xl">
                          {subLinks.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#24352B] hover:bg-[#F4FAF3] hover:text-[#006B32]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-2 py-2 text-[13px] xl:px-2.5 xl:text-sm font-medium transition whitespace-nowrap ${
                      isActive
                        ? 'bg-[#F4FAF3] text-[#006B32] font-semibold'
                        : 'text-[#24352B] hover:bg-[#F4FAF3] hover:text-[#006B32]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          {/* CTA & Mobile trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#d97d00] focus:outline-none focus:ring-2 focus:ring-[#F28C00]/50 sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer"
            >
              <HeartHandshake className="h-4 w-4" />
              <span>Donate / Support Us</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-[#006B32]/20 p-2 text-[#004D26] transition hover:bg-[#F4FAF3] lg:hidden"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-[#006B32]/10 bg-white px-4 pb-5 pt-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {PRIMARY_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#F4FAF3] text-[#006B32] font-semibold'
                        : 'text-[#24352B] hover:bg-[#F4FAF3]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="my-1 border-t border-[#006B32]/10 pt-2">
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#006B32]/70">
                  Our Areas
                </p>
                {AREA_LINKS.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#F4FAF3] text-[#006B32] font-semibold'
                          : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
              <div className="my-1 border-t border-[#006B32]/10 pt-2">
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#006B32]/70">
                  Dedicated Initiatives
                </p>
                {INITIATIVE_LINKS.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#F4FAF3] text-[#006B32] font-semibold'
                          : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-2 flex flex-col gap-2 rounded-xl bg-[#F4FAF3] p-3 text-xs text-[#24352B]">
                <a href={ORG_INFO.phoneHref} className="inline-flex items-center gap-2 font-medium text-[#004D26]">
                  <Phone className="h-3.5 w-3.5 text-[#F28C00]" />
                  {ORG_INFO.phone}
                </a>
                <a
                  href={ORG_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#004D26]"
                >
                  <Globe className="h-3.5 w-3.5 text-[#F28C00]" />
                  {ORG_INFO.domain}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
