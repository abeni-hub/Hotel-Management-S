'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, Send } from 'lucide-react';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send (no backend email configured)
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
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
              src="https://images.pexels.com/photos/279768/pexels-photo-279768.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
            <MapPin className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
              Get in Touch
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Questions, feedback, or just want to say hello? We would love to hear from you.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            {/* Info */}
            <div>
              <h2 className="font-display text-3xl font-bold text-primary">Visit First Cup</h2>
              <p className="mt-2 text-muted-foreground">
                We are located in the heart of Minneapolis. Come hungry, leave happy.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  { icon: MapPin, title: 'Address', text: '1247 Washington Ave, Minneapolis, MN 55401' },
                  { icon: Phone, title: 'Phone', text: '(612) 555-0148', href: 'tel:+16125550148' },
                  { icon: Mail, title: 'Email', text: 'hello@firstcupethiopian.com', href: 'mailto:hello@firstcupethiopian.com' },
                  { icon: Clock, title: 'Hours', text: 'Mon–Thu: 11am–9pm\nFri–Sat: 11am–10pm\nSun: 10am–8pm' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="whitespace-pre-line text-sm text-muted-foreground hover:text-accent">
                          {item.text}
                        </a>
                      ) : (
                        <p className="whitespace-pre-line text-sm text-muted-foreground">{item.text}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick action buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="bg-primary text-white font-semibold hover:bg-primary/90">
                  <a href="tel:+16125550148">
                    <Phone className="mr-2 h-4 w-4" /> Call Now
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="https://wa.me/16125550148" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="https://maps.google.com/?q=1247+Washington+Ave+Minneapolis+MN" target="_blank" rel="noopener noreferrer">
                    <Navigation className="mr-2 h-4 w-4" /> Directions
                  </a>
                </Button>
              </div>

              {/* Map embed */}
              <div className="mt-8 overflow-hidden rounded-2xl border">
                <iframe
                  title="First Cup Ethiopian location"
                  src="https://www.google.com/maps?q=1247+Washington+Ave+Minneapolis+MN&output=embed"
                  className="h-72 w-full"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={submit} className="rounded-2xl border bg-card p-6 sm:p-8">
                <h2 className="mb-6 font-display text-2xl font-bold text-primary">
                  Send Us a Message
                </h2>
                <div className="grid gap-5">
                  <div>
                    <Label htmlFor="contact-name">Your Name</Label>
                    <Input id="contact-name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email</Label>
                    <Input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="contact-msg">Message</Label>
                    <Textarea id="contact-msg" required value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="mt-1.5" rows={5} placeholder="How can we help you?" />
                  </div>
                </div>
                <Button type="submit" disabled={loading} size="lg" className="mt-6 w-full bg-primary text-white font-semibold hover:bg-primary/90">
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && <Send className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
