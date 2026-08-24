'use client';

import Link from 'next/link';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email });
      if (error?.code === '23505') {
        toast.success("You're already on the list!");
      } else if (error) {
        toast.error('Something went wrong. Please try again.');
      } else {
        toast.success('Welcome to the First Cup family! Check your inbox.');
        setEmail('');
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-grain opacity-30" />

      {/* Newsletter band */}
      <div className="relative border-b border-primary-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Join the First Cup Family
            </h3>
            <p className="mt-2 text-primary-foreground/70">
              Get exclusive offers, new dish announcements, and invitations to our coffee ceremonies.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex gap-3">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground placeholder:text-primary-foreground/40"
            />
            <Button
              type="submit"
              disabled={loading}
              className="shrink-0 bg-white text-primary font-semibold hover:bg-white/90 border-0"
            >
              <Send className="mr-2 h-4 w-4" />
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient">
              <Coffee className="h-5 w-5 text-primary" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold">First Cup</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/50">
                Ethiopian
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/60">
            Bringing the warmth, hospitality, and bold flavors of Ethiopia to your table.
            Family-owned. Authentically Ethiopian.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-primary"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-primary"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-primary"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-accent">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: '/order', label: 'Order Online' },
              { href: '/reservations', label: 'Reservations' },
              { href: '/catering', label: 'Catering & Events' },
              { href: '/story', label: 'Our Story' },
              { href: '/track', label: 'Track Your Order' },
              { href: '/contact', label: 'Contact Us' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-primary-foreground/60 transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-accent">
            Visit Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>1247 Washington Ave, Minneapolis, MN 55401</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href="tel:+16125550148" className="hover:text-accent">(612) 555-0148</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a href="mailto:hello@firstcupethiopian.com" className="hover:text-accent">
                hello@firstcupethiopian.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                Mon–Thu: 11am–9pm<br />
                Fri–Sat: 11am–10pm<br />
                Sun: 10am–8pm
              </span>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-accent">
            Information
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              'Privacy Policy',
              'Terms of Service',
              'Accessibility',
              'Careers',
              'Gift Cards',
              'Rewards Program',
            ].map((label) => (
              <li key={label}>
                <a href="#" className="text-primary-foreground/60 transition-colors hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-primary-foreground/40 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} First Cup Ethiopian Restaurant. All rights reserved.</p>
          <p>Crafted with warmth, served with hospitality.</p>
        </div>
      </div>
    </footer>
  );
}
