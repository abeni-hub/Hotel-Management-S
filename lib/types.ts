export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
};

export type MenuItem = {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  spice_level: number;
  calories: number | null;
  prep_time_min: number | null;
  ingredients: string[] | null;
  allergens: string[] | null;
  is_vegetarian: boolean;
  is_vegan: boolean;
  is_gluten_free: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  rating: number;
  sort_order: number;
  available: boolean;
};

export type MenuItemWithCategory = MenuItem & {
  category: Category | null;
};

export type CartItem = {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
  notes?: string;
};

export type Order = {
  id: string;
  tracking_number: string;
  fulfillment_type: 'pickup' | 'delivery';
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  delivery_address: string | null;
  delivery_notes: string | null;
  subtotal: number;
  delivery_fee: number;
  tax: number;
  tip: number;
  total: number;
  payment_method: string;
  status: string;
  notes: string | null;
  estimated_ready_at: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  menu_item_id: string | null;
  name: string;
  price: number;
  quantity: number;
  notes: string | null;
};

export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  party_size: number;
  reservation_date: string;
  reservation_time: string;
  special_requests: string | null;
  status: string;
};

export type CateringInquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  event_type: string;
  event_date: string | null;
  guest_count: number | null;
  budget: string | null;
  message: string | null;
  status: string;
};

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  source: string;
  avatar_url: string | null;
};

export type GalleryItem = {
  id: string;
  image_url: string;
  caption: string | null;
  category: string;
  sort_order: number;
};
