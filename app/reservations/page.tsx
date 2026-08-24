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
import { CalendarCheck, Clock, Users, Check, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

const timeSlots = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '17:00', '17:30', '18:00', '18:30', '19:00',
  '19:30', '20:00', '20:30',
];

const partySizes = [1, 2, 3, 4, 5, 6, 7, 8];

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    partySize: 2,
    date: '',
    time: '',
    specialRequests: '',
  });

  const update = (key: string, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('reservations').insert({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        party_size: form.partySize,
        reservation_date: form.date,
        reservation_time: form.time,
        special_requests: form.specialRequests || null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast.success('Reservation request submitted!');
    } catch {
      toast.error('Could not submit reservation. Please try again.');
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
              src="https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
            <CalendarCheck className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
              Reserve Your Table
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Join us for an unforgettable Ethiopian dining experience. Whether it is
              a romantic dinner, family gathering, or the coffee ceremony — we will
              save you a seat.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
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
                <h2 className="font-display text-3xl font-bold text-primary">Reservation Requested!</h2>
                <p className="text-muted-foreground">
                  Thank you, {form.name}. We have received your request for a party of {form.partySize} on{' '}
                  {form.date} at {form.time}. A confirmation email will be sent to {form.email} shortly.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4">
                  Make Another Reservation
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border bg-card p-6 sm:p-8">
                <div className="grid gap-5">
                  <div>
                    <Label htmlFor="r-name">Full Name</Label>
                    <Input id="r-name" required value={form.name} onChange={(e) => update('name', e.target.value)} className="mt-1.5" placeholder="Jane Doe" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="r-email">Email</Label>
                      <Input id="r-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="mt-1.5" placeholder="jane@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="r-phone">Phone</Label>
                      <Input id="r-phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="mt-1.5" placeholder="(612) 555-0123" />
                    </div>
                  </div>

                  {/* Party size */}
                  <div>
                    <Label>Party Size</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {partySizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => update('partySize', size)}
                          className={cn(
                            'flex h-11 w-11 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all',
                            form.partySize === size
                              ? 'gold-gradient border-transparent text-primary-foreground'
                              : 'border-border text-primary hover:border-accent/50',
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="r-date">Date</Label>
                      <Input id="r-date" type="date" required value={form.date} onChange={(e) => update('date', e.target.value)} className="mt-1.5" min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div>
                      <Label htmlFor="r-time">Time</Label>
                      <select
                        id="r-time"
                        required
                        value={form.time}
                        onChange={(e) => update('time', e.target.value)}
                        className="mt-1.5 flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="r-requests">Special Requests (optional)</Label>
                    <Textarea id="r-requests" value={form.specialRequests} onChange={(e) => update('specialRequests', e.target.value)} className="mt-1.5" placeholder="High chair, window seat, birthday celebration, coffee ceremony..." rows={3} />
                  </div>
                </div>

                <Button type="submit" disabled={loading} size="lg" className="mt-6 w-full bg-primary text-white font-semibold hover:bg-primary/90">
                  {loading ? 'Submitting...' : 'Request Reservation'}
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  We will confirm your reservation by email within 2 hours during business hours.
                </p>
              </form>
            )}

            {/* Info cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Clock, title: 'Hours', text: 'Mon–Sun: 11am–10pm' },
                { icon: Users, title: 'Party Size', text: 'Up to 8 guests online' },
                { icon: Phone, title: 'Large Groups', text: 'Call (612) 555-0148' },
              ].map((card, i) => (
                <div key={i} className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center">
                  <card.icon className="h-6 w-6 text-primary" />
                  <p className="text-sm font-semibold text-primary">{card.title}</p>
                  <p className="text-xs text-muted-foreground">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
