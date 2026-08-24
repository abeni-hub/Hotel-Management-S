'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Lightbox } from '@/components/lightbox';
import type { GalleryItem } from '@/lib/types';

const categoryLabels: Record<string, string> = {
  food: 'Food',
  drinks: 'Drinks',
  restaurant: 'Restaurant',
  coffee: 'Coffee',
  kitchen: 'Kitchen',
  events: 'Events',
  customers: 'Customers',
};

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['all', ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered = filter === 'all' ? items : items.filter((i) => i.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-primary text-white'
                : 'border border-border bg-card text-primary hover:bg-secondary'
            }`}
          >
            {cat === 'all' ? 'All' : categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: (i % 4) * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-border cursor-pointer break-inside-avoid"
            onClick={() => setLightboxIndex(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image_url}
              alt={item.caption || ''}
              loading="lazy"
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            {item.caption && (
              <p className="absolute bottom-3 left-3 right-3 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.caption}
              </p>
            )}
          </motion.div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
