'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { PartyPopper, Check, Building2, Heart, Users, Briefcase, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';

const eventTypes = [
  { id: 'corporate', label: 'Corporate Catering', icon: Briefcase, desc: 'Business lunches & meetings' },
  { id: 'wedding', label: 'Wedding Catering', icon: Heart, desc: 'Make your special day unforgettable' },
  { id: 'private', label: 'Private Event', icon: Building2, desc: 'Birthdays, anniversaries & more' },
  { id: 'coffee', label: 'Coffee Ceremony', icon: Coffee, desc: 'Traditional ceremony for your gathering' },
];

const budgets = ['Under $500', '$500–$1,000', '$1,000–$2,500', '$2,500–$5,000', '$5,000+'];

export default function CateringPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'corporate',
    eventDate: '',
    guestCount: 20,
    budget: '',
    message: '',
  });

  const update = (key: string, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('catering_inquiries').insert({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        event_type: form.eventType,
        event_date: form.eventDate || null,
        guest_count: form.guestCount,
        budget: form.budget || null,
        message: form.message || null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast.success('Inquiry submitted! We will be in touch soon.');
    } catch {
      toast.error('Could not submit inquiry. Please try again.');
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <CartDrawer />
      <div className="min-h-screen bg-grain pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/37555492/pexels-photo-37555492.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
            <PartyPopper className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
              Catering &amp; Events
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Bring the warmth and flavor of Ethiopia to your next event. From corporate
              lunches to weddings, we craft memorable experiences around authentic cuisine.
            </p>
          </div>
        </section>

        {/* Event types */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                What Can We Cater?
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {eventTypes.map((type, i) => (
                <motion.button
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => update('eventType', type.id)}
                  className={cn(
                    'group flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all',
                    form.eventType === type.id
                      ? 'border-accent bg-accent/5'
                      : 'border-border bg-card hover:border-accent/50',
                  )}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <type.icon className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-primary">{type.label}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{type.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="bg-secondary/30 py-16 sm:py-24">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                  <Check className="h-10 w-10 text-white" />
                </div>
                <h2 className="font-display text-3xl font-bold text-primary">Inquiry Received!</h2>
                <p className="text-muted-foreground">
                  Thank you, {form.name}. We have received your catering inquiry and will
                  contact you at {form.email} within 24 hours with a customized quote.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4">
                  Submit Another Inquiry
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border bg-card p-6 sm:p-8">
                <h2 className="mb-6 font-display text-2xl font-bold text-primary">
                  Request a Quote
                </h2>
                <div className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="c-name">Full Name</Label>
                      <Input id="c-name" required value={form.name} onChange={(e) => update('name', e.target.value)} className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="c-phone">Phone</Label>
                      <Input id="c-phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="c-email">Email</Label>
                    <Input id="c-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="mt-1.5" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="c-date">Event Date</Label>
                      <Input id="c-date" type="date" value={form.eventDate} onChange={(e) => update('eventDate', e.target.value)} className="mt-1.5" min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div>
                      <Label htmlFor="c-guests">Guest Count</Label>
                      <Input id="c-guests" type="number" min={1} value={form.guestCount} onChange={(e) => update('guestCount', parseInt(e.target.value) || 1)} className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label>Budget Range</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => update('budget', b)}
                          className={cn(
                            'rounded-full px-4 py-2 text-sm font-medium transition-all',
                            form.budget === b
                              ? 'bg-primary text-white'
                              : 'bg-secondary text-primary hover:bg-accent/20',
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="c-message">Tell us about your event</Label>
                    <Textarea id="c-message" value={form.message} onChange={(e) => update('message', e.target.value)} className="mt-1.5" rows={4} placeholder="Menu preferences, dietary needs, setup details, timing..." />
                  </div>
                </div>
                <Button type="submit" disabled={loading} size="lg" className="mt-6 w-full bg-primary text-white font-semibold hover:bg-primary/90">
                  {loading ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </form>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
