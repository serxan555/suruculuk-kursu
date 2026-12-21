import { Menu, PencilLine, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { mainNav } from '../../config/navigation';
import { useModal } from '../../hooks/useModal';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../utils/cn';
import { Logo } from '../common/Logo';
import { PageContainer } from '../common/PageContainer';
import { PrimaryButton } from '../common/PrimaryButton';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(10);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const mobileMenuRef = useModal<HTMLDivElement>(menuOpen, () => setMenuOpen(false));

  return (
    <>
      <header
        data-surface="dark"
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300',
          scrolled
            ? 'border-white/10 bg-navy-950/95 shadow-[0_16px_38px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-transparent bg-navy-950',
        )}
      >
        <PageContainer className="flex h-[72px] items-center justify-between gap-3 lg:h-[80px]">
          <Link
            to="/"
            className="rounded-2xl"
          >
            <Logo />
          </Link>

          <nav aria-label="Əsas naviqasiya" className="hidden items-center lg:flex lg:gap-x-2 xl:gap-x-5">
            {mainNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-md px-2 py-2 text-[0.79rem] font-bold whitespace-nowrap transition-colors duration-200 xl:px-2.5 xl:text-[0.875rem]',
                    isActive ? 'text-neon-400' : 'text-white/78 hover:text-white',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-2 -bottom-[3px] h-[2.5px] rounded-full bg-neon-400 transition-all duration-300 xl:inset-x-2.5',
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden lg:flex">
              <PrimaryButton
                to="/elaqe#qeydiyyat"
                icon={<PencilLine className="size-4 shrink-0" strokeWidth={2.3} aria-hidden="true" />}
                iconAfter={false}
                className="min-h-[44px] px-4 py-3 text-[0.78rem] whitespace-nowrap xl:px-6 xl:text-[0.86rem]"
              >
                Qeydiyyatdan keç
              </PrimaryButton>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Naviqasiya menyusunu aç"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/30 hover:bg-white/10 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </PageContainer>
      </header>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Naviqasiya menyusu"
          tabIndex={-1}
          data-surface="dark"
          className="menu-enter fixed inset-0 z-[80] flex flex-col bg-navy-950 text-white outline-none"
        >
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-20 top-24 size-72 rounded-full bg-neon-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 border-b border-white/10">
            <PageContainer className="flex h-[72px] items-center justify-between gap-3">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl"
              >
                <Logo />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Menyunu bağla"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/10"
              >
                <X className="size-5" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </PageContainer>
          </div>

          <div className="relative z-10 flex-1 overflow-y-auto">
            <PageContainer className="flex min-h-full flex-col pb-8 pt-5">
              <p className="mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-white/60">
                Naviqasiya
              </p>
              <nav aria-label="Mobil naviqasiya">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {mainNav.map((item, index) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center justify-between gap-4 py-4 font-display text-[1.38rem] font-bold tracking-[-0.025em] transition-colors',
                            isActive ? 'text-neon-400' : 'text-white hover:text-neon-300',
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-center gap-3">
                              <span
                                className={cn(
                                  'text-[0.65rem] font-extrabold tracking-[0.14em]',
                                  isActive ? 'text-neon-400/80' : 'text-white/65',
                                )}
                              >
                                0{index + 1}
                              </span>
                              {item.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                'size-1.5 rounded-full',
                                isActive ? 'bg-neon-400' : 'bg-white/20',
                              )}
                            />
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-8">
                <PrimaryButton
                  to="/elaqe#qeydiyyat"
                  fullWidth
                  size="lg"
                  icon={<PencilLine className="size-[18px]" aria-hidden="true" />}
                  iconAfter={false}
                >
                  Qeydiyyatdan keç
                </PrimaryButton>
                <p className="mt-4 text-center text-[0.8rem] leading-6 text-white/65">
                  Sürücülüyə ilk addımını bizimlə at.
                </p>
              </div>
            </PageContainer>
          </div>
        </div>
      )}
    </>
  );
}
