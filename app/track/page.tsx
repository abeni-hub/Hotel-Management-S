'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import type { Order, OrderItem } from '@/lib/types';
import {
  Search,
  Package,
  ChefHat,
  Flame,
  CheckCircle,
  Truck,
  Home,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const stages = [
  { key: 'received', label: 'Order Received', icon: Package, desc: 'We got your order' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, desc: 'Washing & chopping' },
  { key: 'cooking', label: 'Cooking', icon: Flame, desc: 'On the stove now' },
  { key: 'ready', label: 'Ready', icon: CheckCircle, desc: 'Ready for pickup' },
  { key: 'driver_assigned', label: 'Driver Assigned', icon: Truck, desc: 'On the way to you' },
  { key: 'delivered', label: 'Delivered', icon: Home, desc: 'Enjoy your meal!' },
];

export default function TrackPage() {
  const params = useSearchParams();
  const [trackingNumber, setTrackingNumber] = useState(params.get('number') || '');
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const trackOrder = async (number: string) => {
    if (!number) return;
    setLoading(true);
    setSearched(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('tracking_number', number.toUpperCase())
        .maybeSingle();

      if (error) throw error;
      setOrder(data as Order | null);

      if (data) {
        const { data: items } = await supabase
          .from('order_items')
          .select('*')
          .eq('order_id', data.id);
        setOrderItems((items as OrderItem[]) || []);
      }
    } catch {
      setOrder(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (params.get('number')) {
      trackOrder(params.get('number')!);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentStageIndex = order
    ? Math.max(0, stages.findIndex((s) => s.key === order.status))
    : 0;

  return (
    <>
      <Navbar />
      <CartDrawer />
      <div className="min-h-screen bg-grain pt-20">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
            <Package className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
              Track Your Order
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Enter your tracking number to see the status of your order in real time.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            {/* Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                trackOrder(trackingNumber);
              }}
              className="flex gap-3"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="e.g. FC-AB12CD"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit" disabled={loading} className="bg-primary text-white font-semibold hover:bg-primary/90">
                {loading ? 'Searching...' : 'Track'}
              </Button>
            </form>

            {/* Results */}
            {searched && !loading && !order && (
              <div className="mt-8 rounded-2xl border bg-card p-8 text-center">
                <p className="font-display text-xl font-bold text-primary">Order not found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check your tracking number and try again. It should look like FC-XXXXXX.
                </p>
              </div>
            )}

            {order && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-2xl border bg-card p-6 sm:p-8"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Tracking Number</p>
                    <p className="font-display text-2xl font-bold text-primary">{order.tracking_number}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="font-display text-2xl font-bold text-primary">${Number(order.total).toFixed(2)}</p>
                  </div>
                </div>

                {/* ETA */}
                {order.estimated_ready_at && order.status !== 'delivered' && (
                  <div className="mt-6 flex items-center gap-3 rounded-xl bg-accent/10 p-4">
                    <Clock className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm font-semibold text-primary">Estimated {order.fulfillment_type === 'pickup' ? 'pickup' : 'delivery'} time</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.estimated_ready_at).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                )}

                {/* Stages */}
                <div className="mt-8 space-y-1">
                  {stages.map((stage, i) => {
                    const isComplete = i < currentStageIndex;
                    const isCurrent = i === currentStageIndex;
                    const isFuture = i > currentStageIndex;
                    // For pickup orders, skip driver_assigned stage
                    if (order.fulfillment_type === 'pickup' && stage.key === 'driver_assigned') {
                      return null;
                    }
                    return (
                      <div key={stage.key} className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={cn(
                              'flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all',
                              isComplete && 'bg-primary border-transparent text-white',
                              isCurrent && 'border-accent bg-accent/10 text-accent',
                              isFuture && 'border-border bg-card text-muted-foreground',
                            )}
                          >
                            <stage.icon className="h-5 w-5" />
                          </div>
                          {i < stages.length - 1 && (
                            <div className={cn('my-1 h-8 w-0.5', isComplete ? 'bg-accent' : 'bg-border')} />
                          )}
                        </div>
                        <div className="pt-1.5">
                          <p className={cn(
                            'font-semibold',
                            isFuture ? 'text-muted-foreground' : 'text-primary',
                          )}>
                            {stage.label}
                          </p>
                          <p className="text-sm text-muted-foreground">{stage.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Items */}
                {orderItems.length > 0 && (
                  <div className="mt-8 border-t pt-6">
                    <p className="mb-3 font-display text-lg font-bold text-primary">Order Details</p>
                    <div className="space-y-2">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span className="text-foreground">{item.quantity}× {item.name}</span>
                          <span className="font-semibold text-primary">${(Number(item.price) * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
