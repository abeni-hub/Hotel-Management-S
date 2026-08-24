import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { OrderClient } from '@/components/order-client';
import { supabase } from '@/lib/supabase';
import type { Category, MenuItem } from '@/lib/types';

export const metadata = {
  title: 'Order Online — Menu & Pickup/Delivery',
  description:
    'Browse the full First Cup Ethiopian menu. Filter by category, search dishes, add to cart, and order online for pickup or delivery.',
};

export default async function OrderPage() {
  const [{ data: categories }, { data: menuItems }] = await Promise.all([
    supabase.from('categories').select('*').order('sort_order'),
    supabase.from('menu_items').select('*').eq('available', true).order('sort_order'),
  ]);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <OrderClient
        categories={(categories as Category[]) || []}
        menuItems={(menuItems as MenuItem[]) || []}
      />
      <Footer />
    </>
  );
}
