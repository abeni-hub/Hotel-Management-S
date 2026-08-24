'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    category: 'Delivery',
    question: 'Do you offer delivery?',
    answer: 'Yes! We deliver within a 5-mile radius of our restaurant. Delivery fees vary by distance, and orders over $50 qualify for free delivery. Typical delivery time is 30–45 minutes.',
  },
  {
    category: 'Pickup',
    question: 'How does pickup work?',
    answer: 'Order online, select pickup, and choose your preferred time. We will text and email you when your order is ready. Simply walk in and grab your bag — no waiting required.',
  },
  {
    category: 'Reservations',
    question: 'Can I reserve a table?',
    answer: 'Absolutely. You can book a table online through our Reservations page. We accept reservations for parties of up to 12. For larger groups, please use our Catering inquiry form.',
  },
  {
    category: 'Catering',
    question: 'Do you cater events?',
    answer: 'Yes! We cater corporate lunches, weddings, birthday parties, and private events. We offer customizable menus, coffee ceremonies, and full-service options. Submit an inquiry on our Catering page for a quote.',
  },
  {
    category: 'Vegan',
    question: 'Are there vegan options?',
    answer: 'Ethiopian cuisine has a rich tradition of vegan fasting dishes. We offer many fully plant-based options including Misir Wat, Yekik Alicha, Azifa, and our Beyaynetu platter can be made entirely vegan.',
  },
  {
    category: 'Gluten Free',
    question: 'Is the food gluten-free?',
    answer: 'Our injera is made from 100% teff flour, which is naturally gluten-free. Most of our wats and stews are gluten-free as well. Look for the GF badge on menu items or ask our staff.',
  },
  {
    category: 'Coffee',
    question: 'What is the coffee ceremony?',
    answer: 'The Ethiopian coffee ceremony is a traditional ritual where green coffee beans are roasted, ground, and brewed before you. It is served in three rounds over about 45 minutes. Join us every weekend — reservations recommended.',
  },
  {
    category: 'Parking',
    question: 'Is parking available?',
    answer: 'Yes, we have a free parking lot adjacent to the restaurant with 20 spaces. Street parking is also available on Washington Ave.',
  },
  {
    category: 'Payment',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, Amex), Apple Pay, Google Pay, cash, and First Cup gift cards. Online orders can be paid securely at checkout.',
  },
];

export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-grain py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Got Questions?
          </p>
          <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                    {faq.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-primary">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
