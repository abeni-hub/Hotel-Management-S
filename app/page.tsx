import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { MenuCard } from '@/components/menu-card';
import { PopularSlider } from '@/components/popular-slider';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import { GalleryGrid } from '@/components/gallery-grid';
import { HomeFaq } from '@/components/home-faq';
import { AnimatedCounter } from '@/components/animated-counter';
import { supabase } from '@/lib/supabase';
import type { MenuItem, Testimonial, GalleryItem } from '@/lib/types';
import {
  ArrowRight,
  Star,
  UtensilsCrossed,
  Heart,
  Truck,
  ShieldCheck,
  Clock,
  Coffee,
  Leaf,
  Users,
  PartyPopper,
  Store,
  MapPin,
  Phone,
} from 'lucide-react';

export default async function Home() {
  const [{ data: featuredItems }, { data: bestSellers }, { data: testimonials }, { data: gallery }] =
    await Promise.all([
      supabase.from('menu_items').select('*').eq('is_featured', true).eq('available', true).order('sort_order').limit(6),
      supabase.from('menu_items').select('*').eq('is_best_seller', true).eq('available', true).order('sort_order'),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }).limit(8),
      supabase.from('gallery_items').select('*').order('sort_order'),
    ]);

  return (
    <>
      <Navbar />
      <CartDrawer />

      {/* ===== HERO ===== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/17486827/pexels-photo-17486827.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Ethiopian feast on injera"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 py-32 text-center sm:px-6">
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl text-balance">
            Experience the Authentic
            <br />
            <span className="text-gold-gradient">Taste of Ethiopia</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/70 sm:text-lg">
            Traditional recipes, freshly prepared injera, and the legendary coffee ceremony.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-primary/90"
            >
              Order Online
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/40 p-1">
            <div className="h-1.5 w-0.5 animate-bounce rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="border-b bg-secondary/40 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: Star, label: '5-Star Reviews', sub: 'Google Rated' },
            { icon: Leaf, label: 'Fresh Ingredients', sub: 'Daily Prepared' },
            { icon: UtensilsCrossed, label: 'Authentic', sub: 'Ethiopian Cuisine' },
            { icon: Heart, label: 'Family-Owned', sub: 'Since 2015' },
            { icon: Truck, label: 'Fast Delivery', sub: '& Pickup' },
            { icon: ShieldCheck, label: 'Secure', sub: 'Online Ordering' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 text-center">
              <item.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
              <p className="text-sm font-semibold text-primary">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SIGNATURE DISHES ===== */}
      <section className="bg-grain py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Chef&apos;s Selection
            </p>
            <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
              Signature Dishes
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(featuredItems as MenuItem[] | null)?.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-8 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== POPULAR ORDERS (SLIDER) ===== */}
      {(bestSellers as MenuItem[] | null) && (bestSellers as MenuItem[]).length > 0 && (
        <section className="bg-primary py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Customer Favorites
              </p>
              <h2 className="font-display text-3xl font-bold sm:text-5xl">
                Most Popular Orders
              </h2>
            </div>
            <PopularSlider items={(bestSellers as MenuItem[])} />
          </div>
        </section>
      )}

      {/* ===== COFFEE CEREMONY ===== */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/38519871/pexels-photo-38519871.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Ethiopian coffee ceremony"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-lg">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-white">
              <Coffee className="h-4 w-4 text-accent" />
              <span>A Sacred Tradition</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              The Ethiopian Coffee Ceremony
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Green beans roasted before you, ground by hand, and brewed in a clay jebena.
              Served in three rounds: Abol, Tona, and Baraka.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary/90"
              >
                Book a Ceremony
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/order"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Order Coffee
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="bg-grain py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pexels.com/photos/18765288/pexels-photo-18765288.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="First Cup Ethiopian restaurant interior"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-xl border bg-card p-4 sm:-right-5">
              <p className="font-display text-3xl font-bold text-primary">10+</p>
              <p className="text-xs font-medium text-muted-foreground">Years of Hospitality</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Our Story
            </p>
            <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
              From Addis Ababa to Your Table
            </h2>
            <p className="mt-5 text-muted-foreground">
              Our founder, Mama Almaz, left Addis Ababa carrying her grandmother&apos;s
              recipes and a clay coffee pot. Every dish honors that heritage — injera
              fermented for three days, berbere blended in-house, coffee roasted fresh daily.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div>
                <AnimatedCounter value={50} suffix="+" />
                <p className="text-xs text-muted-foreground">Authentic Dishes</p>
              </div>
              <div>
                <AnimatedCounter value={100} suffix="k+" />
                <p className="text-xs text-muted-foreground">Meals Served</p>
              </div>
              <div>
                <AnimatedCounter value={4} suffix=".9" />
                <p className="text-xs text-muted-foreground">Google Rating</p>
              </div>
            </div>
            <Link
              href="/story"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              Read Our Full Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE FIRST CUP ===== */}
      <section className="bg-secondary/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
              The First Cup Difference
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: UtensilsCrossed, title: 'Authentic Recipes', desc: 'Prepared as in Ethiopian homes.' },
              { icon: Leaf, title: 'Fresh Ingredients', desc: 'Spices blended in-house daily.' },
              { icon: Users, title: 'Family Friendly', desc: 'Welcoming space for all ages.' },
              { icon: Coffee, title: 'Vegan Options', desc: 'Rich plant-based traditions.' },
              { icon: PartyPopper, title: 'Catering', desc: 'We bring the feast to you.' },
              { icon: Coffee, title: 'Coffee Ceremony', desc: 'The full ritual, every weekend.' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Hot and fresh to your door.' },
              { icon: Store, title: 'Easy Pickup', desc: 'Order ahead, skip the wait.' },
            ].map((feature, i) => (
              <div
                key={i}
                className="group rounded-xl border bg-card p-6 transition-colors hover:border-primary/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <feature.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-base font-bold text-primary">{feature.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-grain py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <div className="mb-2 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
              Loved by Our Community
            </h2>
          </div>
          {(testimonials as Testimonial[] | null) && (testimonials as Testimonial[]).length > 0 && (
            <TestimonialCarousel testimonials={testimonials as Testimonial[]} />
          )}
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="bg-secondary/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Moments at First Cup
            </p>
            <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
              A Feast for the Eyes
            </h2>
          </div>
          {(gallery as GalleryItem[] | null) && (gallery as GalleryItem[]).length > 0 && (
            <GalleryGrid items={gallery as GalleryItem[]} />
          )}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <HomeFaq />

      {/* ===== CTA BAND ===== */}
      <section className="relative overflow-hidden bg-primary py-20 text-white">
        <div className="absolute inset-0 bg-grain opacity-20" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            Ready to Taste Ethiopia?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60">
            Order online, book a table, or plan your next event with us.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-primary transition-all hover:bg-white/90"
            >
              Order Online
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CONTACT QUICK INFO ===== */}
      <section className="bg-grain py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          <div className="flex items-start gap-4 rounded-xl border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-primary">Visit Us</h3>
              <p className="text-sm text-muted-foreground">1247 Washington Ave, Minneapolis, MN 55401</p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-xl border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-primary">Call Us</h3>
              <p className="text-sm text-muted-foreground">(612) 555-0148</p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-xl border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-primary">Hours</h3>
              <p className="text-sm text-muted-foreground">Mon–Sun: 11am–10pm</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
