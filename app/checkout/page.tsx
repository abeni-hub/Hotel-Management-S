'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/lib/cart-context';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import {
  Check,
  ChevronLeft,
  Store,
  Truck,
  CreditCard,
  Banknote,
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  Receipt,
  PartyPopper,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { id: 0, label: 'Fulfillment', icon: Truck },
  { id: 1, label: 'Your Info', icon: User },
  { id: 2, label: 'Address', icon: MapPin },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Review', icon: Receipt },
  { id: 5, label: 'Done', icon: Check },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');

  const [form, setForm] = useState({
    fulfillmentType: 'pickup' as 'pickup' | 'delivery',
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'cash' as 'cash' | 'card',
    tip: 0,
  });

  const deliveryFee = form.fulfillmentType === 'delivery' ? 4.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax + form.tip;

  const update = (key: string, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const next = () => {
    if (step === 0 && form.fulfillmentType === 'delivery' && subtotal < 15) {
      toast.error('Minimum $15 order for delivery');
      return;
    }
    setStep((s) => Math.min(s + 1, 5));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const placeOrder = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          fulfillment_type: form.fulfillmentType,
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          delivery_address: form.fulfillmentType === 'delivery' ? form.address : null,
          delivery_notes: form.notes || null,
          subtotal,
          delivery_fee: deliveryFee,
          tax,
          tip: form.tip,
          total,
          payment_method: form.paymentMethod,
          status: 'received',
          estimated_ready_at: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        })
        .select('id, tracking_number')
        .single();

      if (error) throw error;

      if (data) {
        await supabase.from('order_items').insert(
          items.map((item) => ({
            order_id: data.id,
            menu_item_id: item.menu_item_id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            notes: item.notes || null,
          })),
        );
        setTrackingNumber(data.tracking_number);
        clearCart();
        setStep(5);
      }
    } catch {
      toast.error('Could not place your order. Please try again.');
    }
    setLoading(false);
  };

  if (items.length === 0 && step !== 5) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20 text-center">
          <Receipt className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="font-display text-2xl font-bold text-primary">Your cart is empty</p>
            <p className="mt-1 text-muted-foreground">Add some dishes before checking out.</p>
          </div>
          <Button onClick={() => router.push('/order')} className="bg-primary text-white font-semibold hover:bg-primary/90">
            Browse Menu
          </Button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <div className="min-h-screen bg-grain pt-24">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <h1 className="mb-8 font-display text-3xl font-bold text-primary sm:text-4xl">
            Checkout
          </h1>

          {/* Progress */}
          {step < 5 && (
            <div className="mb-10 flex items-center justify-between">
              {steps.slice(0, 5).map((s, i) => (
                <div key={s.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all',
                        i <= step
                          ? 'bg-primary border-transparent text-white'
                          : 'border-border bg-card text-muted-foreground',
                      )}
                    >
                      {i < step ? <Check className="h-5 w-5" /> : <s.icon className="h-4 w-4" />}
                    </div>
                    <span className={cn('text-[10px] font-medium', i <= step ? 'text-primary' : 'text-muted-foreground')}>
                      {s.label}
                    </span>
                  </div>
                  {i < 4 && (
                    <div className={cn('mx-2 h-0.5 flex-1 rounded', i < step ? 'bg-accent' : 'bg-border')} />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {/* Step 0: Fulfillment */}
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="mb-6 font-display text-xl font-bold text-primary">
                    How would you like your order?
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <button
                      onClick={() => update('fulfillmentType', 'pickup')}
                      className={cn(
                        'flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all',
                        form.fulfillmentType === 'pickup'
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-accent/50',
                      )}
                    >
                      <Store className="h-10 w-10 text-primary" />
                      <div>
                        <p className="font-display text-lg font-bold text-primary">Pickup</p>
                        <p className="text-sm text-muted-foreground">Ready in ~25 min</p>
                      </div>
                    </button>
                    <button
                      onClick={() => update('fulfillmentType', 'delivery')}
                      className={cn(
                        'flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all',
                        form.fulfillmentType === 'delivery'
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-accent/50',
                      )}
                    >
                      <Truck className="h-10 w-10 text-primary" />
                      <div>
                        <p className="font-display text-lg font-bold text-primary">Delivery</p>
                        <p className="text-sm text-muted-foreground">35–50 min • $4.99 fee</p>
                      </div>
                    </button>
                  </div>
                  {form.fulfillmentType === 'delivery' && subtotal < 15 && (
                    <p className="mt-4 rounded-xl bg-warning/10 p-3 text-sm text-warning">
                      Minimum $15 order required for delivery. Current subtotal: ${subtotal.toFixed(2)}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Step 1: Contact info */}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="mb-6 font-display text-xl font-bold text-primary">Your Information</h2>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Jane Doe" className="mt-1.5" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="jane@email.com" className="mt-1.5" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="(612) 555-0123" className="mt-1.5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Address */}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="mb-6 font-display text-xl font-bold text-primary">
                    {form.fulfillmentType === 'delivery' ? 'Delivery Address' : 'Pickup Details'}
                  </h2>
                  {form.fulfillmentType === 'delivery' ? (
                    <div className="grid gap-4">
                      <div>
                        <Label htmlFor="address">Street Address</Label>
                        <Input id="address" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="123 Main St, Apt 4" className="mt-1.5" />
                      </div>
                      <div>
                        <Label htmlFor="notes">Delivery Notes (optional)</Label>
                        <Input id="notes" value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Ring doorbell, leave at door..." className="mt-1.5" />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-secondary/50 p-6 text-center">
                      <Store className="mx-auto mb-3 h-10 w-10 text-primary" />
                      <p className="font-display text-lg font-bold text-primary">First Cup Ethiopian</p>
                      <p className="text-sm text-muted-foreground">1247 Washington Ave, Minneapolis, MN 55401</p>
                      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-primary">
                        <Clock className="h-4 w-4" />
                        <span>Ready in approximately 25 minutes</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="mb-6 font-display text-xl font-bold text-primary">Payment Method</h2>
                  <div className="grid gap-3">
                    <button
                      onClick={() => update('paymentMethod', 'card')}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border-2 p-4 transition-all',
                        form.paymentMethod === 'card' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50',
                      )}
                    >
                      <CreditCard className="h-6 w-6 text-primary" />
                      <div className="text-left">
                        <p className="font-semibold text-primary">Credit / Debit Card</p>
                        <p className="text-xs text-muted-foreground">Visa, Mastercard, Amex, Apple Pay, Google Pay</p>
                      </div>
                    </button>
                    <button
                      onClick={() => update('paymentMethod', 'cash')}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border-2 p-4 transition-all',
                        form.paymentMethod === 'cash' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50',
                      )}
                    >
                      <Banknote className="h-6 w-6 text-primary" />
                      <div className="text-left">
                        <p className="font-semibold text-primary">Cash on Pickup</p>
                        <p className="text-xs text-muted-foreground">Pay when you collect your order</p>
                      </div>
                    </button>
                  </div>

                  {/* Tip selection */}
                  <div className="mt-6">
                    <p className="mb-3 text-sm font-semibold text-primary">Add a tip for our team</p>
                    <div className="flex gap-2">
                      {[0, 10, 15, 20].map((pct) => {
                        const amount = (subtotal * pct) / 100;
                        return (
                          <button
                            key={pct}
                            onClick={() => update('tip', amount)}
                            className={cn(
                              'flex-1 rounded-xl border-2 p-3 text-center transition-all',
                              form.tip === amount ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50',
                            )}
                          >
                            <p className="text-sm font-bold text-primary">{pct === 0 ? 'No tip' : `${pct}%`}</p>
                            {pct > 0 && <p className="text-xs text-muted-foreground">${amount.toFixed(2)}</p>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Review */}
              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="mb-6 font-display text-xl font-bold text-primary">Review Your Order</h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between border-b pb-3">
                        <div>
                          <p className="font-semibold text-foreground">{item.quantity}× {item.name}</p>
                          <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                        </div>
                        <p className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 space-y-2 rounded-2xl bg-secondary/50 p-4">
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    {deliveryFee > 0 && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery Fee</span><span>${deliveryFee.toFixed(2)}</span></div>}
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                    {form.tip > 0 && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tip</span><span>${form.tip.toFixed(2)}</span></div>}
                    <div className="flex justify-between border-t pt-2 font-display text-lg font-bold text-primary"><span>Total</span><span>${total.toFixed(2)}</span></div>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                    <p><span className="font-semibold text-primary">Name:</span> {form.name}</p>
                    <p><span className="font-semibold text-primary">Type:</span> {form.fulfillmentType === 'pickup' ? 'Pickup' : 'Delivery'}</p>
                    <p><span className="font-semibold text-primary">Payment:</span> {form.paymentMethod === 'card' ? 'Credit Card' : 'Cash on Pickup'}</p>
                    {form.fulfillmentType === 'delivery' && form.address && (
                      <p><span className="font-semibold text-primary">Address:</span> {form.address}</p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 5: Confirmation */}
              {step === 5 && (
                <motion.div key="s5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-4 py-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-primary"
                  >
                    <PartyPopper className="h-10 w-10 text-white" />
                  </motion.div>
                  <h2 className="font-display text-3xl font-bold text-primary">Order Confirmed!</h2>
                  <p className="text-muted-foreground">Thank you, {form.name}. Your order is being prepared.</p>
                  <div className="mt-4 rounded-2xl bg-secondary/50 p-6">
                    <p className="text-sm text-muted-foreground">Your tracking number</p>
                    <p className="font-display text-2xl font-bold text-primary">{trackingNumber}</p>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Estimated ready time: ~30 minutes</span>
                  </div>
                  <p className="text-xs text-muted-foreground">A confirmation email has been sent to {form.email}</p>
                  <Button onClick={() => router.push(`/track?number=${trackingNumber}`)} className="mt-4 bg-primary text-white font-semibold hover:bg-primary/90">
                    Track Your Order
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            {step < 5 && (
              <div className="mt-8 flex items-center justify-between">
                {step > 0 ? (
                  <Button variant="outline" onClick={prev} size="lg">
                    <ChevronLeft className="mr-1 h-4 w-4" /> Back
                  </Button>
                ) : <div />}
                {step < 4 ? (
                  <Button onClick={next} size="lg" className="bg-primary text-white font-semibold hover:bg-primary/90">
                    Continue
                  </Button>
                ) : (
                  <Button onClick={placeOrder} disabled={loading} size="lg" className="bg-primary text-white font-semibold hover:bg-primary/90">
                    {loading ? 'Placing order...' : `Place Order — $${total.toFixed(2)}`}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
