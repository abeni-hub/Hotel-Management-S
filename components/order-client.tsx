'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MenuCard } from '@/components/menu-card';
import type { Category, MenuItem } from '@/lib/types';
import { cn } from '@/lib/utils';

export function OrderClient({
  categories,
  menuItems,
}: {
  categories: Category[];
  menuItems: MenuItem[];
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<'all' | 'vegan' | 'vegetarian' | 'gluten-free'>('all');

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeCategory !== 'all' && item.category_id) {
        const cat = categories.find((c) => c.id === item.category_id);
        if (!cat || cat.slug !== activeCategory) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        if (
          !item.name.toLowerCase().includes(q) &&
          !item.description?.toLowerCase().includes(q)
        )
          return false;
      }
      if (dietFilter === 'vegan' && !item.is_vegan) return false;
      if (dietFilter === 'vegetarian' && !item.is_vegetarian) return false;
      if (dietFilter === 'gluten-free' && !item.is_gluten_free) return false;
      return true;
    });
  }, [menuItems, categories, activeCategory, search, dietFilter]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/17486836/pexels-photo-17486836.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
            Order Online
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Pickup or delivery — your favorite Ethiopian dishes, freshly prepared and ready when you are.
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="sticky top-16 z-30 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Diet filters */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              {(['all', 'vegan', 'vegetarian', 'gluten-free'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDietFilter(d)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-xs font-medium transition-all',
                    dietFilter === d
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-primary hover:bg-accent/20',
                  )}
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Category pills */}
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all',
                activeCategory === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-primary hover:bg-accent/20',
              )}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all',
                  activeCategory === cat.slug
                    ? 'bg-primary text-white'
                    : 'bg-secondary text-primary hover:bg-accent/20',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu grid */}
      <section className="bg-grain py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
              <UtensilsCrossed className="h-12 w-12 text-muted-foreground" />
              <div>
                <p className="font-display text-xl font-bold text-primary">No dishes found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filters.
                </p>
              </div>
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-muted-foreground">
                Showing {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filtered.map((item, i) => (
                    <MenuCard key={item.id} item={item} index={i} />
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
