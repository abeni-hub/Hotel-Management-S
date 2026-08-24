'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { MenuItem } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { toast } from 'sonner';

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
      className="group relative overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/30"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image_url}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Hover overlay: description + add button */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
          <p className="mb-3 text-sm leading-relaxed text-white line-clamp-2">
            {item.description}
          </p>
          <button
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between p-4">
        <h3 className="font-display text-base font-bold text-foreground">
          {item.name}
        </h3>
        <span className="font-display text-lg font-bold text-primary">
          ${Number(item.price).toFixed(2)}
        </span>
      </div>
    </motion.div>
  );
}
