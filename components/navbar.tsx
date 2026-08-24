'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Home' },
  { href: '/reservations', label: 'Reservations' },
  { href: '/catering', label: 'Catering' },
  { href: '/story', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'glass py-1.5' : 'bg-transparent py-3',
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-full gold-gradient transition-transform group-hover:scale-110">
              <Coffee className="h-4.5 w-4.5 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={cn('font-display text-base font-bold tracking-tight transition-colors duration-300', scrolled ? 'text-primary' : 'text-white')}>
                First Cup
              </span>
              <span className={cn('text-[9px] uppercase tracking-[0.2em] transition-colors duration-300', scrolled ? 'text-muted-foreground' : 'text-white/60')}>
                Ethiopian
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full',
                  pathname === link.href
                    ? scrolled ? 'text-white bg-primary' : 'text-white bg-white/15'
                    : scrolled ? 'text-foreground/60 hover:text-primary' : 'text-white/70 hover:text-white',
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openCart}
              className={cn(
                'relative flex h-9 w-9 items-center justify-center rounded-full transition-colors',
                scrolled ? 'bg-secondary text-primary hover:bg-accent/20' : 'glass text-white hover:bg-white/20',
              )}
              aria-label="Open cart"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <div className="hidden sm:block">
              <Button asChild size="sm" className="bg-primary text-white font-semibold hover:bg-primary/90 border-0">
                <Link href="/order">Order Now</Link>
              </Button>
            </div>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-colors lg:hidden',
                scrolled ? 'bg-secondary text-primary' : 'glass text-white',
              )}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-72 bg-background p-6 pt-20 border-l"
            >
              <div className="flex flex-col gap-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      pathname === link.href ? 'bg-primary text-white' : 'text-foreground/80 hover:bg-muted',
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 bg-primary text-white font-semibold hover:bg-primary/90">
                  <Link href="/order">Order Now</Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
