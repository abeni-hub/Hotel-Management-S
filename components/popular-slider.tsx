'use client';

import { useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Plus } from 'lucide-react';
import type { MenuItem } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { toast } from 'sonner';

export function PopularSlider({ items }: { items: MenuItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const { addItem } = useCart();

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector('[data-card]')?.clientWidth || 320;
    el.scrollBy({ left: dir === 'left' ? -(cardWidth + 24) : cardWidth + 24, behavior: 'smooth' });
  };

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onScroll={updateArrows}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            data-card
            className="group relative w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border bg-card sm:w-[320px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image_url || ''}
                alt={item.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                <p className="mb-3 text-sm leading-relaxed text-white line-clamp-2">{item.description}</p>
                <button
                  onClick={() => { addItem(item); toast.success(`${item.name} added to cart`); }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4">
              <h3 className="font-display text-base font-bold text-foreground">{item.name}</h3>
              <span className="font-display text-lg font-bold text-primary">${Number(item.price).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!canPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <Link
          href="/order"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
