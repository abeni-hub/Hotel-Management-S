import { createClient } from '@supabase/supabase-js';
import { writeFileSync, mkdirSync } from 'fs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const OUT_DIR = 'public/preview';
mkdirSync(OUT_DIR, { recursive: true });

const [{ data: categories }, { data: menuItems }, { data: testimonials }, { data: gallery }] = await Promise.all([
  supabase.from('categories').select('*').order('sort_order'),
  supabase.from('menu_items').select('*').eq('available', true).order('sort_order'),
  supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
  supabase.from('gallery_items').select('*').order('sort_order'),
]);

const featured = (menuItems || []).filter((i) => i.is_featured);
const bestSellers = (menuItems || []).filter((i) => i.is_best_seller);

const tailwindConfig = `
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          coffee: { 50:'#f7f5f0',100:'#ede8de',200:'#dccfc0',300:'#c6b09a',400:'#a98a6e',500:'#8a6a4f',600:'#6f5238',700:'#4a3825',800:'#3a2a1a',900:'#2d1f12' },
          gold: { 400:'#e9a923',500:'#c8841a',600:'#a36414' },
          olive: { 500:'#5e7029',600:'#4a5820' },
        },
        fontFamily: {
          display: ['Playfair Display','Georgia','serif'],
          body: ['Open Sans','system-ui','sans-serif'],
        },
      },
    },
  };
`;

const head = (title, desc) => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Open+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>${tailwindConfig}</script>
<style>
  body { font-family: 'Open Sans', system-ui, sans-serif; }
  .font-display { font-family: 'Playfair Display', Georgia, serif; }
  .glass { background: rgba(255,255,255,0.88); backdrop-filter: blur(20px) saturate(140%); -webkit-backdrop-filter: blur(20px) saturate(140%); }
  .glass-dark { background: rgba(45,31,18,0.6); backdrop-filter: blur(20px); }
  .gold-gradient { background: linear-gradient(135deg, #e9a923, #a36414); }
  .text-gold-gradient { background: linear-gradient(135deg, #e9a923, #a36414); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .bg-grain { background-image: radial-gradient(rgba(74,56,37,0.025) 1px, transparent 1px); background-size: 24px 24px; }
  html { scroll-behavior: smooth; }
  ::selection { background-color: rgba(233,169,35,0.25); }
  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: #ede8de; }
  ::-webkit-scrollbar-thumb { background: rgba(74,56,37,0.3); border-radius: 999px; }
  .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes fade-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes bounce-slow { 0%,100% { transform:translateY(0); } 50% { transform:translateY(8px); } }
  .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
</style>
</head>
<body class="bg-stone-50 text-coffee-900 antialiased">
`;

const icon = (name, size = 20) => {
  const icons = {
    coffee: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2h6"/></svg>',
    star: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    arrow: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    leaf: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>',
    utensils: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    heart: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    truck: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.36 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    party: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.82c-.86-.86-2.26-.86-3.12 0-.86.86-2.26.86-3.12 0-.86-.86-.86-2.26 0-3.12.86-.86.86-2.26 0-3.12-.86-.86-2.26-.86-3.12 0L10 13"/><path d="M4 14 2.7 12.7a2.41 2.41 0 0 1 3.4-3.4l1.3 1.3"/></svg>',
    store: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>',
    mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    mail: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    chevronLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    package: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
    navigation: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
    message: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>',
    send: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    briefcase: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    building: '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
  };
  return icons[name] || '';
};

function navbar(activePage) {
  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'order.html', label: 'Order Online', key: 'order' },
    { href: 'reservations.html', label: 'Reservations', key: 'reservations' },
    { href: 'catering.html', label: 'Catering', key: 'catering' },
    { href: 'story.html', label: 'Our Story', key: 'story' },
    { href: 'contact.html', label: 'Contact', key: 'contact' },
  ];
  return `
  <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" id="navbar" style="background:transparent;">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3" id="nav-inner">
      <a href="index.html" class="flex items-center gap-2.5 group">
        <div class="flex h-9 w-9 items-center justify-center rounded-full gold-gradient transition-transform group-hover:scale-110">
          ${icon('coffee', 18)}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2h6"/></svg>
        </div>
        <div class="flex flex-col leading-none">
          <span class="font-display text-base font-bold tracking-tight transition-colors duration-300" id="logo-text" style="color:white;">First Cup</span>
          <span class="text-[9px] uppercase tracking-[0.2em] transition-colors duration-300" id="logo-sub" style="color:rgba(255,255,255,0.6);">Ethiopian</span>
        </div>
      </a>
      <div class="hidden items-center gap-0.5 lg:flex" id="nav-links">
        ${links.map(l => `<a href="${l.href}" class="relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${activePage === l.key ? 'text-white bg-coffee-800' : 'text-white/70 hover:text-white'}">${l.label}</a>`).join('')}
      </div>
      <div class="flex items-center gap-2">
        <button class="relative flex h-9 w-9 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/20" aria-label="Open cart">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
        <a href="order.html" class="hidden sm:flex items-center rounded-full bg-coffee-800 px-5 py-2 text-sm font-semibold text-white hover:bg-coffee-700 transition-all">Order Now</a>
      </div>
    </nav>
  </header>
  <script>
    (function(){
      var navbar = document.getElementById('navbar');
      var navInner = document.getElementById('nav-inner');
      var logoText = document.getElementById('logo-text');
      var logoSub = document.getElementById('logo-sub');
      var navLinks = document.getElementById('nav-links');
      function onScroll(){
        var scrolled = window.scrollY > 16;
        if(scrolled){
          navbar.style.background = 'rgba(255,255,255,0.88)';
          navbar.style.backdropFilter = 'blur(20px) saturate(140%)';
          navbar.style.boxShadow = 'none';
          navInner.style.paddingTop = '0.375rem';
          navInner.style.paddingBottom = '0.375rem';
          if(logoText){ logoText.style.color = '#4a3825'; }
          if(logoSub){ logoSub.style.color = '#8a6a4f'; }
          if(navLinks){
            navLinks.querySelectorAll('a').forEach(function(a){
              if(a.classList.contains('bg-coffee-800')){ a.style.color='white'; a.style.background='#4a3825'; }
              else { a.style.color = 'rgba(74,56,37,0.6)'; a.style.background='transparent'; }
            });
          }
        } else {
          navbar.style.background = 'transparent';
          navbar.style.backdropFilter = 'none';
          navInner.style.paddingTop = '0.75rem';
          navInner.style.paddingBottom = '0.75rem';
          if(logoText){ logoText.style.color = 'white'; }
          if(logoSub){ logoSub.style.color = 'rgba(255,255,255,0.6)'; }
          if(navLinks){
            navLinks.querySelectorAll('a').forEach(function(a){
              if(a.classList.contains('bg-coffee-800')){ a.style.color='white'; a.style.background='rgba(255,255,255,0.15)'; }
              else { a.style.color = 'rgba(255,255,255,0.7)'; a.style.background='transparent'; }
            });
          }
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    })();
  </script>
  `;
}

function footer() {
  return `
  <footer class="relative overflow-hidden bg-coffee-800 text-white">
    <div class="absolute inset-0 bg-grain opacity-20"></div>
    <div class="relative border-b border-white/10">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center">
        <div>
          <h3 class="font-display text-2xl font-bold md:text-3xl">Join the First Cup Family</h3>
          <p class="mt-2 text-white/70">Exclusive offers, new dishes, and coffee ceremony invitations.</p>
        </div>
        <form class="flex gap-3" onsubmit="event.preventDefault(); this.querySelector('input').value=''; alert('Subscribed!');">
          <input type="email" placeholder="your@email.com" required class="flex-1 rounded-md border border-white/20 bg-white/5 px-3 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold-400">
          <button type="submit" class="shrink-0 rounded-full bg-white px-5 py-2 font-semibold text-coffee-800 hover:bg-white/90 transition-all">Subscribe</button>
        </form>
      </div>
    </div>
    <div class="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <div class="flex items-center gap-2.5">
          <div class="flex h-9 w-9 items-center justify-center rounded-full gold-gradient">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a3825" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2h6"/></svg>
          </div>
          <div class="flex flex-col leading-none"><span class="font-display text-base font-bold">First Cup</span><span class="text-[9px] uppercase tracking-[0.2em] text-white/50">Ethiopian</span></div>
        </div>
        <p class="mt-4 text-sm text-white/60">Bringing the warmth, hospitality, and bold flavors of Ethiopia to your table.</p>
      </div>
      <div>
        <h4 class="font-display text-sm font-bold uppercase tracking-wider text-gold-400">Explore</h4>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><a href="order.html" class="text-white/60 hover:text-gold-400">Order Online</a></li>
          <li><a href="reservations.html" class="text-white/60 hover:text-gold-400">Reservations</a></li>
          <li><a href="catering.html" class="text-white/60 hover:text-gold-400">Catering & Events</a></li>
          <li><a href="story.html" class="text-white/60 hover:text-gold-400">Our Story</a></li>
          <li><a href="track.html" class="text-white/60 hover:text-gold-400">Track Your Order</a></li>
          <li><a href="contact.html" class="text-white/60 hover:text-gold-400">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-display text-sm font-bold uppercase tracking-wider text-gold-400">Visit Us</h4>
        <ul class="mt-4 space-y-3 text-sm text-white/60">
          <li class="flex items-start gap-2.5"><span class="mt-0.5 shrink-0 text-gold-400">${icon('mapPin',16)}</span> 1247 Washington Ave, Minneapolis, MN 55401</li>
          <li class="flex items-center gap-2.5"><span class="shrink-0 text-gold-400">${icon('phone',16)}</span> <a href="tel:+16125550148" class="hover:text-gold-400">(612) 555-0148</a></li>
          <li class="flex items-center gap-2.5"><span class="shrink-0 text-gold-400">${icon('mail',16)}</span> <a href="mailto:hello@firstcupethiopian.com" class="hover:text-gold-400">hello@firstcupethiopian.com</a></li>
          <li class="flex items-start gap-2.5"><span class="mt-0.5 shrink-0 text-gold-400">${icon('clock',16)}</span> <span>Mon–Thu: 11am–9pm<br>Fri–Sat: 11am–10pm<br>Sun: 10am–8pm</span></li>
        </ul>
      </div>
      <div>
        <h4 class="font-display text-sm font-bold uppercase tracking-wider text-gold-400">Information</h4>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><a href="#" class="text-white/60 hover:text-gold-400">Privacy Policy</a></li>
          <li><a href="#" class="text-white/60 hover:text-gold-400">Terms of Service</a></li>
          <li><a href="#" class="text-white/60 hover:text-gold-400">Accessibility</a></li>
          <li><a href="#" class="text-white/60 hover:text-gold-400">Careers</a></li>
          <li><a href="#" class="text-white/60 hover:text-gold-400">Gift Cards</a></li>
          <li><a href="#" class="text-white/60 hover:text-gold-400">Rewards Program</a></li>
        </ul>
      </div>
    </div>
    <div class="relative border-t border-white/10">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/40 sm:flex-row sm:px-6">
        <p>© ${new Date().getFullYear()} First Cup Ethiopian Restaurant. All rights reserved.</p>
        <p>Crafted with warmth, served with hospitality.</p>
      </div>
    </div>
  </footer>
  `;
}

function menuCardHTML(item, index) {
  return `
  <div class="group relative overflow-hidden rounded-2xl border bg-white transition-colors hover:border-coffee-700/30" style="animation: fade-up 0.4s ease-out ${(index%4)*0.08}s both;">
    <div class="relative aspect-[4/3] overflow-hidden">
      <img src="${item.image_url || ''}" alt="${item.name}" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
      <div class="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
        <p class="mb-3 text-sm leading-relaxed text-white line-clamp-2">${item.description || ''}</p>
        <button onclick="alert('${item.name} added to cart!')" class="flex w-full items-center justify-center gap-1.5 rounded-full bg-coffee-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-coffee-700">
          ${icon('plus',16)}
          Add to Cart
        </button>
      </div>
    </div>
    <div class="flex items-center justify-between p-4">
      <h3 class="font-display text-base font-bold text-coffee-900">${item.name}</h3>
      <span class="font-display text-lg font-bold text-coffee-800">$${Number(item.price).toFixed(2)}</span>
    </div>
  </div>`;
}

function popularCardHTML(item) {
  return `
  <div data-card class="group relative w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border bg-white sm:w-[320px]">
    <div class="relative aspect-[4/3] overflow-hidden">
      <img src="${item.image_url || ''}" alt="${item.name}" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
      <div class="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
        <p class="mb-3 text-sm leading-relaxed text-white line-clamp-2">${item.description || ''}</p>
        <button onclick="alert('${item.name} added to cart!')" class="flex w-full items-center justify-center gap-1.5 rounded-full bg-coffee-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-coffee-700">${icon('plus',16)} Add to Cart</button>
      </div>
    </div>
    <div class="flex items-center justify-between p-4">
      <h3 class="font-display text-base font-bold text-coffee-900">${item.name}</h3>
      <span class="font-display text-lg font-bold text-coffee-800">$${Number(item.price).toFixed(2)}</span>
    </div>
  </div>`;
}

// ====== HOME ======
function homePage() {
  return `${head('First Cup Ethiopian Restaurant — Authentic Ethiopian Cuisine & Coffee', 'Experience the authentic taste of Ethiopia.')}
${navbar('home')}

<section class="relative flex min-h-screen items-center justify-center overflow-hidden">
  <div class="absolute inset-0">
    <img src="https://images.pexels.com/photos/17486827/pexels-photo-17486827.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Ethiopian feast" class="h-full w-full object-cover">
    <div class="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85"></div>
  </div>
  <div class="relative z-10 mx-auto max-w-3xl px-4 py-32 text-center sm:px-6">
    <h1 class="font-display text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl">
      Experience the Authentic<br><span class="text-gold-gradient">Taste of Ethiopia</span>
    </h1>
    <p class="mx-auto mt-5 max-w-xl text-base text-white/70 sm:text-lg">Traditional recipes, freshly prepared injera, and the legendary coffee ceremony.</p>
    <div class="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a href="order.html" class="inline-flex items-center gap-2 rounded-full bg-coffee-800 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-coffee-700">Order Online ${icon('arrow',20)}</a>
      <a href="reservations.html" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10">Reserve a Table</a>
    </div>
  </div>
  <div class="absolute bottom-8 left-1/2 -translate-x-1/2"><div class="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/40 p-1"><div class="h-1.5 w-0.5 animate-bounce-slow rounded-full bg-white/60"></div></div></div>
</section>

<section class="border-b bg-coffee-100/40 py-8">
  <div class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-6">
    ${[{i:'star',l:'5-Star Reviews',s:'Google Rated'},{i:'leaf',l:'Fresh Ingredients',s:'Daily Prepared'},{i:'utensils',l:'Authentic',s:'Ethiopian Cuisine'},{i:'heart',l:'Family-Owned',s:'Since 2015'},{i:'truck',l:'Fast Delivery',s:'& Pickup'},{i:'shield',l:'Secure',s:'Online Ordering'}].map(t=>`<div class="flex flex-col items-center gap-1.5 text-center"><span class="text-coffee-700">${icon(t.i,24)}</span><p class="text-sm font-semibold text-coffee-800">${t.l}</p><p class="text-xs text-coffee-400">${t.s}</p></div>`).join('')}
  </div>
</section>

<section class="bg-grain py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Chef's Selection</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">Signature Dishes</h2></div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${featured.map((item,i)=>menuCardHTML(item,i)).join('')}</div>
    <div class="mt-10 text-center"><a href="order.html" class="inline-flex items-center gap-2 rounded-full border border-coffee-800 px-8 py-3 text-sm font-semibold text-coffee-800 transition-all hover:bg-coffee-800 hover:text-white">View Full Menu ${icon('arrow',16)}</a></div>
  </div>
</section>

${bestSellers.length > 0 ? `
<section class="bg-coffee-800 py-20 text-white sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Customer Favorites</p><h2 class="font-display text-3xl font-bold sm:text-5xl">Most Popular Orders</h2></div>
    <div class="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2" id="popular-slider">${bestSellers.map(item=>popularCardHTML(item)).join('')}</div>
    <div class="mt-6 flex items-center justify-between">
      <div class="flex gap-2">
        <button onclick="scrollPopular('left')" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10">${icon('chevronLeft',20)}</button>
        <button onclick="scrollPopular('right')" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10">${icon('chevronRight',20)}</button>
      </div>
      <a href="order.html" class="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-500">View All ${icon('arrow',16)}</a>
    </div>
  </div>
</section>` : ''}

<section class="relative overflow-hidden py-20 sm:py-24">
  <div class="absolute inset-0">
    <img src="https://images.pexels.com/photos/38519871/pexels-photo-38519871.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Coffee ceremony" class="h-full w-full object-cover">
    <div class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40"></div>
  </div>
  <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
    <div class="max-w-lg">
      <div class="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-white"><span class="text-gold-400">${icon('coffee',16)}</span> A Sacred Tradition</div>
      <h2 class="font-display text-3xl font-bold text-white sm:text-5xl">The Ethiopian Coffee Ceremony</h2>
      <p class="mt-5 text-lg text-white/70">Green beans roasted before you, ground by hand, and brewed in a clay jebena. Served in three rounds: Abol, Tona, and Baraka.</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="reservations.html" class="inline-flex items-center gap-2 rounded-full bg-coffee-800 px-6 py-3 text-sm font-semibold text-white hover:bg-coffee-700 transition-all">Book a Ceremony ${icon('arrow',16)}</a>
        <a href="order.html" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all">Order Coffee</a>
      </div>
    </div>
  </div>
</section>

<section class="bg-grain py-20 sm:py-24">
  <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
    <div class="relative">
      <div class="relative overflow-hidden rounded-2xl border">
        <img src="https://images.pexels.com/photos/18765288/pexels-photo-18765288.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Restaurant interior" class="h-64 w-full object-cover sm:h-72">
      </div>
      <div class="absolute -bottom-5 -right-3 rounded-xl border bg-white p-4 sm:-right-5"><p class="font-display text-3xl font-bold text-coffee-800">10+</p><p class="text-xs text-coffee-400">Years of Hospitality</p></div>
    </div>
    <div>
      <p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Our Story</p>
      <h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-4xl">From Addis Ababa to Your Table</h2>
      <p class="mt-5 text-coffee-400">Our founder, Mama Almaz, left Addis Ababa carrying her grandmother's recipes and a clay coffee pot. Every dish honors that heritage — injera fermented for three days, berbere blended in-house, coffee roasted fresh daily.</p>
      <div class="mt-8 grid grid-cols-3 gap-4">
        <div><p class="font-display text-3xl font-bold text-coffee-800">50+</p><p class="text-xs text-coffee-400">Authentic Dishes</p></div>
        <div><p class="font-display text-3xl font-bold text-coffee-800">100k+</p><p class="text-xs text-coffee-400">Meals Served</p></div>
        <div><p class="font-display text-3xl font-bold text-coffee-800">4.9</p><p class="text-xs text-coffee-400">Google Rating</p></div>
      </div>
      <a href="story.html" class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-coffee-800 hover:text-gold-500">Read Our Full Story ${icon('arrow',16)}</a>
    </div>
  </div>
</section>

<section class="bg-coffee-100/30 py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Why Choose Us</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">The First Cup Difference</h2></div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      ${[{i:'utensils',t:'Authentic Recipes',d:'Prepared as in Ethiopian homes.'},{i:'leaf',t:'Fresh Ingredients',d:'Spices blended in-house daily.'},{i:'users',t:'Family Friendly',d:'Welcoming space for all ages.'},{i:'leaf',t:'Vegan Options',d:'Rich plant-based traditions.'},{i:'party',t:'Catering',d:'We bring the feast to you.'},{i:'coffee',t:'Coffee Ceremony',d:'The full ritual, every weekend.'},{i:'truck',t:'Fast Delivery',d:'Hot and fresh to your door.'},{i:'store',t:'Easy Pickup',d:'Order ahead, skip the wait.'}].map(f=>`<div class="group rounded-xl border bg-white p-6 transition-colors hover:border-coffee-700/30"><div class="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-coffee-800/10 text-coffee-700 transition-colors group-hover:bg-coffee-800 group-hover:text-white">${icon(f.i,20)}</div><h3 class="font-display text-base font-bold text-coffee-800">${f.t}</h3><p class="mt-1.5 text-sm text-coffee-400">${f.d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="bg-grain py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><div class="mb-2 flex items-center justify-center gap-1 text-gold-400">${Array.from({length:5}).map(()=>icon('star',20)).join('')}</div><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">Loved by Our Community</h2></div>
    <div class="mx-auto max-w-2xl">
      <div class="relative rounded-2xl border bg-white p-8 sm:p-12" id="testimonial-card">
        ${(testimonials||[]).map((t,i)=>`<div class="testimonial ${i===0?'':'hidden'} text-center"><div class="mb-4 flex justify-center gap-1">${Array.from({length:t.rating}).map(()=>`<span class="text-gold-400">${icon('star',20)}</span>`).join('')}</div><p class="font-display text-lg leading-relaxed text-coffee-900 sm:text-xl">"${t.comment}"</p><div class="mt-6 flex flex-col items-center gap-1"><div class="flex h-11 w-11 items-center justify-center rounded-full bg-coffee-800 text-white font-display text-base font-bold">${t.name.charAt(0)}</div><p class="font-semibold text-coffee-900">${t.name}</p><p class="text-xs text-coffee-400">${t.source} Review</p></div></div>`).join('')}
      </div>
      <div class="mt-6 flex items-center justify-center gap-3">
        <button onclick="prevT()" class="flex h-9 w-9 items-center justify-center rounded-full border border-coffee-200 bg-white text-coffee-700 hover:bg-coffee-100">${icon('chevronLeft',16)}</button>
        <div class="flex gap-1.5" id="t-dots">${(testimonials||[]).map((_,i)=>`<button onclick="goT(${i})" class="h-2 rounded-full transition-all ${i===0?'w-6 bg-gold-400':'w-2 bg-coffee-300'}" data-dot="${i}"></button>`).join('')}</div>
        <button onclick="nextT()" class="flex h-9 w-9 items-center justify-center rounded-full border border-coffee-200 bg-white text-coffee-700 hover:bg-coffee-100">${icon('chevronRight',16)}</button>
      </div>
    </div>
  </div>
</section>

<section class="bg-coffee-100/30 py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Moments at First Cup</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">A Feast for the Eyes</h2></div>
    <div class="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
      ${(gallery||[]).map((item,i)=>`<div class="group relative overflow-hidden rounded-xl border border-coffee-200 cursor-pointer break-inside-avoid" style="animation: fade-up 0.3s ease-out ${(i%4)*0.05}s both;"><img src="${item.image_url}" alt="${item.caption||''}" loading="lazy" class="w-full object-cover transition-transform duration-500 group-hover:scale-105"><div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>${item.caption?`<p class="absolute bottom-3 left-3 right-3 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">${item.caption}</p>`:''}</div>`).join('')}
    </div>
  </div>
</section>

<section class="bg-grain py-20 sm:py-24">
  <div class="mx-auto max-w-3xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Got Questions?</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">Frequently Asked Questions</h2></div>
    <div class="space-y-3">
      ${[{c:'Delivery',q:'Do you offer delivery?',a:'Yes! We deliver within a 5-mile radius. Orders over $50 qualify for free delivery. Typical time is 30–45 minutes.'},{c:'Pickup',q:'How does pickup work?',a:'Order online, select pickup, and choose your time. We will text you when your order is ready.'},{c:'Reservations',q:'Can I reserve a table?',a:'Book online through our Reservations page. Parties up to 12. For larger groups, use our Catering inquiry.'},{c:'Catering',q:'Do you cater events?',a:'Yes! Corporate lunches, weddings, parties. Customizable menus and coffee ceremonies. Submit an inquiry for a quote.'},{c:'Vegan',q:'Are there vegan options?',a:'Ethiopian cuisine has a rich tradition of vegan fasting dishes. Many fully plant-based options available.'},{c:'Gluten Free',q:'Is the food gluten-free?',a:'Our injera is 100% teff flour, naturally gluten-free. Most stews are GF as well. Look for the GF badge.'},{c:'Coffee',q:'What is the coffee ceremony?',a:'Green beans roasted, ground, and brewed before you. Served in three rounds over 45 minutes. Every weekend.'},{c:'Parking',q:'Is parking available?',a:'Yes, free parking lot adjacent to the restaurant with 20 spaces. Street parking also available.'},{c:'Payment',q:'What payment methods do you accept?',a:'All major credit cards, Apple Pay, Google Pay, cash, and First Cup gift cards.'}].map((f,i)=>`<div class="overflow-hidden rounded-2xl border bg-white"><button onclick="toggleFaq(${i})" class="flex w-full items-center justify-between gap-4 p-5 text-left"><div class="flex items-center gap-3"><span class="rounded-full bg-coffee-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-coffee-800">${f.c}</span><h3 class="font-display text-base font-bold text-coffee-800">${f.q}</h3></div><span class="text-coffee-400 transition-transform" id="faq-icon-${i}">${icon('chevronRight',18)}</span></button><div class="hidden px-5 pb-5 text-sm leading-relaxed text-coffee-400" id="faq-content-${i}">${f.a}</div></div>`).join('')}
    </div>
  </div>
</section>

<section class="relative overflow-hidden bg-coffee-800 py-20 text-white">
  <div class="absolute inset-0 bg-grain opacity-20"></div>
  <div class="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
    <h2 class="font-display text-3xl font-bold sm:text-5xl">Ready to Taste Ethiopia?</h2>
    <p class="mx-auto mt-4 max-w-lg text-white/60">Order online, book a table, or plan your next event with us.</p>
    <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a href="order.html" class="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-coffee-800 hover:bg-white/90 transition-all">Order Online ${icon('arrow',20)}</a>
      <a href="reservations.html" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-all">Reserve a Table</a>
    </div>
  </div>
</section>

<section class="bg-grain py-16">
  <div class="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3">
    ${[{i:'mapPin',t:'Visit Us',d:'1247 Washington Ave, Minneapolis, MN 55401'},{i:'phone',t:'Call Us',d:'(612) 555-0148'},{i:'clock',t:'Hours',d:'Mon–Sun: 11am–10pm'}].map(c=>`<div class="flex items-start gap-4 rounded-xl border bg-white p-6"><div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-coffee-800/10 text-coffee-700">${icon(c.i,20)}</div><div><h3 class="font-display font-bold text-coffee-800">${c.t}</h3><p class="text-sm text-coffee-400">${c.d}</p></div></div>`).join('')}
  </div>
</section>

${footer()}

<script>
  function scrollPopular(dir){var el=document.getElementById('popular-slider');var w=el.querySelector('[data-card]')?.clientWidth||320;el.scrollBy({left:dir==='left'?-(w+24):w+24,behavior:'smooth'});}
  var tI=0;var tItems=document.querySelectorAll('.testimonial');var tDots=document.querySelectorAll('[data-dot]');
  function showT(i){tItems.forEach(function(el,idx){el.classList.toggle('hidden',idx!==i);});tDots.forEach(function(d,idx){d.className='h-2 rounded-full transition-all '+(idx===i?'w-6 bg-gold-400':'w-2 bg-coffee-300');});tI=i;}
  function nextT(){showT((tI+1)%tItems.length);}function prevT(){showT((tI-1+tItems.length)%tItems.length);}function goT(i){showT(i);}
  setInterval(nextT,6000);
  function toggleFaq(i){var c=document.getElementById('faq-content-'+i);var ic=document.getElementById('faq-icon-'+i);c.classList.toggle('hidden');ic.style.transform=c.classList.contains('hidden')?'rotate(0deg)':'rotate(90deg)';}
</script>
</body></html>`;
}

// ====== ORDER ======
function orderPage() {
  return `${head('Order Online — Menu & Pickup/Delivery | First Cup Ethiopian', 'Browse the full First Cup Ethiopian menu. Filter, search, and order online.')}
${navbar('order')}

<section class="relative overflow-hidden pt-24">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/17486836/pexels-photo-17486836.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28"><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Order Online</h1><p class="mx-auto mt-4 max-w-2xl text-lg text-white/70">Pickup or delivery — your favorite Ethiopian dishes, freshly prepared.</p></div>
</section>

<div class="sticky top-16 z-30 border-b bg-stone-50/88 backdrop-blur-lg">
  <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div class="relative flex-1 lg:max-w-xs"><span class="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400">${icon('search',16)}</span><input id="search" type="text" placeholder="Search dishes..." class="w-full rounded-md border border-coffee-200 bg-white pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" oninput="filterMenu()"></div>
      <div class="flex items-center gap-2">${['all','vegan','vegetarian','gluten-free'].map((d,i)=>`<button onclick="setDiet('${d}')" class="rounded-full px-3 py-1.5 text-xs font-medium transition-all ${i===0?'bg-coffee-800 text-white':'border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100'}" data-diet="${d}">${d==='all'?'All':d.charAt(0).toUpperCase()+d.slice(1)}</button>`).join('')}</div>
    </div>
    <div class="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" id="cat-pills"><button onclick="setCategory('all')" class="shrink-0 rounded-full px-4 py-2 text-sm font-medium bg-coffee-800 text-white" data-cat="all">All</button>${(categories||[]).map(c=>`<button onclick="setCategory('${c.slug}')" class="shrink-0 rounded-full px-4 py-2 text-sm font-medium border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100" data-cat="${c.slug}">${c.name}</button>`).join('')}</div>
  </div>
</div>

<section class="bg-grain py-12 sm:py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <p class="mb-6 text-sm text-coffee-400" id="result-count">Showing all dishes</p>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" id="menu-grid">${(menuItems||[]).map((item,i)=>menuCardHTML(item,i)).join('')}</div>
    <div class="hidden flex-col items-center justify-center gap-4 py-20 text-center" id="no-results"><span class="text-coffee-300">${icon('utensils',48)}</span><p class="font-display text-xl font-bold text-coffee-800">No dishes found</p><p class="text-sm text-coffee-400">Try adjusting your search or filters.</p></div>
  </div>
</section>

${footer()}
<script>
  var allItems=${JSON.stringify((menuItems||[]).map(i=>({id:i.id,name:i.name,description:i.description,category_id:i.category_id,is_vegan:i.is_vegan,is_vegetarian:i.is_vegetarian,is_gluten_free:i.is_gluten_free})))};
  var activeCat='all',activeDiet='all',searchTerm='';var catMap=${JSON.stringify((categories||[]).reduce((m,c)=>{m[c.id]=c.slug;return m;},{}))};
  function setCategory(cat){activeCat=cat;document.querySelectorAll('[data-cat]').forEach(function(b){b.className=b.dataset.cat===cat?'shrink-0 rounded-full px-4 py-2 text-sm font-medium bg-coffee-800 text-white':'shrink-0 rounded-full px-4 py-2 text-sm font-medium border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100';});filterMenu();}
  function setDiet(diet){activeDiet=diet;document.querySelectorAll('[data-diet]').forEach(function(b){b.className=b.dataset.diet===diet?'rounded-full px-3 py-1.5 text-xs font-medium transition-all bg-coffee-800 text-white':'rounded-full px-3 py-1.5 text-xs font-medium transition-all border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100';});filterMenu();}
  function filterMenu(){searchTerm=document.getElementById('search').value.toLowerCase();var cards=document.querySelectorAll('#menu-grid > div');var visible=0;cards.forEach(function(card,idx){var item=allItems[idx];var show=true;if(activeCat!=='all'&&catMap[item.category_id]!==activeCat)show=false;if(activeDiet==='vegan'&&!item.is_vegan)show=false;if(activeDiet==='vegetarian'&&!item.is_vegetarian)show=false;if(activeDiet==='gluten-free'&&!item.is_gluten_free)show=false;if(searchTerm&&!item.name.toLowerCase().includes(searchTerm)&&!(item.description||'').toLowerCase().includes(searchTerm))show=false;card.style.display=show?'':'none';if(show)visible++;});document.getElementById('result-count').textContent='Showing '+visible+' '+(visible===1?'dish':'dishes');document.getElementById('no-results').classList.toggle('hidden',visible>0);document.getElementById('no-results').classList.toggle('flex',visible===0);document.getElementById('menu-grid').classList.toggle('hidden',visible===0);}
</script>
</body></html>`;
}

// ====== RESERVATIONS ======
function reservationsPage() {
  const times=['11:00','11:30','12:00','12:30','13:00','13:30','14:00','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30'];
  return `${head('Reserve a Table | First Cup Ethiopian', 'Book a table for an unforgettable Ethiopian dining experience.')}
${navbar('reservations')}

<section class="relative overflow-hidden">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32"><span class="text-gold-400">${icon('calendar',48)}</span><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Reserve Your Table</h1><p class="mx-auto mt-4 max-w-2xl text-lg text-white/70">Join us for an unforgettable Ethiopian dining experience.</p></div>
</section>

<section class="py-16 sm:py-24">
  <div class="mx-auto max-w-2xl px-4 sm:px-6">
    <div id="form-area">
      <form onsubmit="submitReservation(event)" class="rounded-2xl border bg-white p-6 sm:p-8">
        <h2 class="mb-6 font-display text-2xl font-bold text-coffee-800">Reservation Details</h2>
        <div class="grid gap-5">
          <div><label class="text-sm font-medium text-coffee-700">Full Name</label><input required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-name" placeholder="Jane Doe"></div>
          <div class="grid gap-5 sm:grid-cols-2"><div><label class="text-sm font-medium text-coffee-700">Email</label><input type="email" required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-email" placeholder="jane@email.com"></div><div><label class="text-sm font-medium text-coffee-700">Phone</label><input type="tel" class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-phone" placeholder="(612) 555-0123"></div></div>
          <div><label class="text-sm font-medium text-coffee-700">Party Size</label><div class="mt-2 flex flex-wrap gap-2" id="party-sizes">${[1,2,3,4,5,6,7,8].map((s,i)=>`<button type="button" onclick="setPartySize(${s})" class="flex h-11 w-11 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all ${s===2?'bg-coffee-800 border-transparent text-white':'border-coffee-200 text-coffee-800 hover:border-gold-400/50'}" data-size="${s}">${s}</button>`).join('')}</div></div>
          <div class="grid gap-5 sm:grid-cols-2"><div><label class="text-sm font-medium text-coffee-700">Date</label><input type="date" required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-date" min="${new Date().toISOString().split('T')[0]}"></div><div><label class="text-sm font-medium text-coffee-700">Time</label><select required class="mt-1.5 w-full rounded-md border border-coffee-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-time"><option value="">Select a time</option>${times.map(t=>`<option value="${t}">${t}</option>`).join('')}</select></div></div>
          <div><label class="text-sm font-medium text-coffee-700">Special Requests (optional)</label><textarea class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="r-requests" rows="3" placeholder="High chair, window seat, birthday celebration..."></textarea></div>
        </div>
        <button type="submit" class="mt-6 w-full rounded-full bg-coffee-800 px-6 py-3 text-base font-semibold text-white hover:bg-coffee-700 transition-all">Request Reservation</button>
        <p class="mt-3 text-center text-xs text-coffee-400">We will confirm your reservation by email within 2 hours.</p>
      </form>
    </div>
    <div id="success-area" class="hidden"><div class="flex flex-col items-center gap-4 rounded-2xl border bg-white p-10 text-center"><div class="flex h-20 w-20 items-center justify-center rounded-full bg-coffee-800 text-white">${icon('check',40)}</div><h2 class="font-display text-3xl font-bold text-coffee-800">Reservation Requested!</h2><p class="text-coffee-400" id="success-msg"></p><button onclick="resetForm()" class="mt-4 rounded-full border border-coffee-800 px-6 py-2 text-sm font-semibold text-coffee-800 hover:bg-coffee-800 hover:text-white transition-all">Make Another Reservation</button></div></div>
    <div class="mt-8 grid gap-4 sm:grid-cols-3">${[{i:'clock',t:'Hours',d:'Mon–Sun: 11am–10pm'},{i:'users',t:'Party Size',d:'Up to 8 guests online'},{i:'phone',t:'Large Groups',d:'Call (612) 555-0148'}].map(c=>`<div class="flex flex-col items-center gap-2 rounded-xl border bg-white p-4 text-center"><span class="text-coffee-700">${icon(c.i,24)}</span><p class="text-sm font-semibold text-coffee-800">${c.t}</p><p class="text-xs text-coffee-400">${c.d}</p></div>`).join('')}</div>
  </div>
</section>

${footer()}
<script>
  var partySize=2;
  function setPartySize(s){partySize=s;document.querySelectorAll('[data-size]').forEach(function(b){b.className='flex h-11 w-11 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all '+(b.dataset.size==s?'bg-coffee-800 border-transparent text-white':'border-coffee-200 text-coffee-800 hover:border-gold-400/50');});}
  function submitReservation(e){e.preventDefault();var name=document.getElementById('r-name').value;document.getElementById('success-msg').textContent='Thank you, '+name+'. We have received your request for a party of '+partySize+' on '+document.getElementById('r-date').value+' at '+document.getElementById('r-time').value+'. A confirmation email will be sent shortly.';document.getElementById('form-area').classList.add('hidden');document.getElementById('success-area').classList.remove('hidden');}
  function resetForm(){document.getElementById('form-area').classList.remove('hidden');document.getElementById('success-area').classList.add('hidden');}
</script>
</body></html>`;
}

// ====== CATERING ======
function cateringPage() {
  return `${head('Catering & Events | First Cup Ethiopian', 'Bring the warmth and flavor of Ethiopia to your next event.')}
${navbar('catering')}

<section class="relative overflow-hidden">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/37555492/pexels-photo-37555492.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32"><span class="text-gold-400">${icon('party',48)}</span><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Catering & Events</h1><p class="mx-auto mt-4 max-w-2xl text-lg text-white/70">Bring the warmth and flavor of Ethiopia to your next event.</p></div>
</section>

<section class="py-16 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-4xl">What Can We Cater?</h2></div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      ${[{id:'corporate',i:'briefcase',l:'Corporate Catering',d:'Business lunches & meetings'},{id:'wedding',i:'heart',l:'Wedding Catering',d:'Make your special day unforgettable'},{id:'private',i:'building',l:'Private Event',d:'Birthdays, anniversaries & more'},{id:'coffee',i:'coffee',l:'Coffee Ceremony',d:'Traditional ceremony for your gathering'}].map((t,i)=>`<button onclick="setEventType('${t.id}')" class="group flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all ${i===0?'border-gold-400 bg-gold-400/5':'border-coffee-200 bg-white hover:border-gold-400/50'}" data-event="${t.id}"><div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-coffee-800/10 text-coffee-700 transition-colors group-hover:bg-coffee-800 group-hover:text-white">${icon(t.i,28)}</div><div><p class="font-display text-base font-bold text-coffee-800">${t.l}</p><p class="mt-1 text-xs text-coffee-400">${t.d}</p></div></button>`).join('')}
    </div>
  </div>
</section>

<section class="bg-coffee-100/30 py-16 sm:py-24">
  <div class="mx-auto max-w-2xl px-4 sm:px-6">
    <div id="cater-form-area">
      <form onsubmit="submitCatering(event)" class="rounded-2xl border bg-white p-6 sm:p-8">
        <h2 class="mb-6 font-display text-2xl font-bold text-coffee-800">Request a Quote</h2>
        <div class="grid gap-5">
          <div class="grid gap-5 sm:grid-cols-2"><div><label class="text-sm font-medium text-coffee-700">Full Name</label><input required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-name"></div><div><label class="text-sm font-medium text-coffee-700">Phone</label><input type="tel" class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-phone"></div></div>
          <div><label class="text-sm font-medium text-coffee-700">Email</label><input type="email" required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-email"></div>
          <div class="grid gap-5 sm:grid-cols-2"><div><label class="text-sm font-medium text-coffee-700">Event Date</label><input type="date" class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-date" min="${new Date().toISOString().split('T')[0]}"></div><div><label class="text-sm font-medium text-coffee-700">Guest Count</label><input type="number" min="1" value="20" class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-guests"></div></div>
          <div><label class="text-sm font-medium text-coffee-700">Budget Range</label><div class="mt-2 flex flex-wrap gap-2" id="budget-pills">${['Under $500','$500–$1,000','$1,000–$2,500','$2,500–$5,000','$5,000+'].map(b=>`<button type="button" onclick="setBudget('${b}')" class="rounded-full px-4 py-2 text-sm font-medium transition-all border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100" data-budget="${b}">${b}</button>`).join('')}</div></div>
          <div><label class="text-sm font-medium text-coffee-700">Tell us about your event</label><textarea class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="c-message" rows="4" placeholder="Menu preferences, dietary needs, setup details..."></textarea></div>
        </div>
        <button type="submit" class="mt-6 w-full rounded-full bg-coffee-800 px-6 py-3 text-base font-semibold text-white hover:bg-coffee-700 transition-all">Submit Inquiry</button>
      </form>
    </div>
    <div id="cater-success" class="hidden"><div class="flex flex-col items-center gap-4 rounded-2xl border bg-white p-10 text-center"><div class="flex h-20 w-20 items-center justify-center rounded-full bg-coffee-800 text-white">${icon('check',40)}</div><h2 class="font-display text-3xl font-bold text-coffee-800">Inquiry Received!</h2><p class="text-coffee-400" id="cater-success-msg"></p><button onclick="resetCatering()" class="mt-4 rounded-full border border-coffee-800 px-6 py-2 text-sm font-semibold text-coffee-800 hover:bg-coffee-800 hover:text-white transition-all">Submit Another Inquiry</button></div></div>
  </div>
</section>

${footer()}
<script>
  var eventType='corporate',budget='';
  function setEventType(id){eventType=id;document.querySelectorAll('[data-event]').forEach(function(b){b.className='group flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all '+(b.dataset.event===id?'border-gold-400 bg-gold-400/5':'border-coffee-200 bg-white hover:border-gold-400/50');});}
  function setBudget(b){budget=b;document.querySelectorAll('[data-budget]').forEach(function(btn){btn.className='rounded-full px-4 py-2 text-sm font-medium transition-all '+(btn.dataset.budget===b?'bg-coffee-800 text-white':'border border-coffee-200 bg-white text-coffee-800 hover:bg-coffee-100');});}
  function submitCatering(e){e.preventDefault();var name=document.getElementById('c-name').value;document.getElementById('cater-success-msg').textContent='Thank you, '+name+'. We will contact you within 24 hours with a customized quote.';document.getElementById('cater-form-area').classList.add('hidden');document.getElementById('cater-success').classList.remove('hidden');}
  function resetCatering(){document.getElementById('cater-form-area').classList.remove('hidden');document.getElementById('cater-success').classList.add('hidden');}
</script>
</body></html>`;
}

// ====== STORY ======
function storyPage() {
  return `${head('Our Story | First Cup Ethiopian', 'The story of First Cup Ethiopian — from Addis Ababa to Minneapolis.')}
${navbar('story')}

<section class="relative overflow-hidden">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/6742970/pexels-photo-6742970.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32"><span class="text-gold-400">${icon('coffee',48)}</span><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Our Story</h1><p class="mx-auto mt-4 max-w-xl text-lg text-white/70">Family, flavor, and the spirit of Ethiopian hospitality.</p></div>
</section>

<section class="py-20 sm:py-24">
  <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
    <div class="relative order-2 lg:order-1"><div class="overflow-hidden rounded-2xl border"><img src="https://images.pexels.com/photos/38519856/pexels-photo-38519856.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Coffee ceremony" class="h-64 w-full object-cover"></div></div>
    <div class="order-1 lg:order-2"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Chapter One</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-4xl">The Seed Is Planted</h2><div class="mt-6 space-y-4 text-coffee-400"><p>In the highlands of Addis Ababa, a young girl named Almaz watched her grandmother roast coffee beans over an open flame. The aroma filled the neighborhood. Neighbors came. Stories were shared.</p><p>That girl grew up carrying those recipes, a clay jebena pot, and a dream: to bring Ethiopian hospitality to a new home.</p></div></div>
  </div>
</section>

<section class="bg-coffee-100/30 py-20 sm:py-24">
  <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
    <div><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Chapter Two</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-4xl">A New Home, An Old Soul</h2><div class="mt-6 space-y-4 text-coffee-400"><p>In 2015, Almaz opened First Cup Ethiopian in Minneapolis. Three tables the first day. A line out the door by the end of the first month.</p><p>Authentic injera, berbere blended by hand, Doro Wat that tasted like home. And the coffee ceremony — every weekend, exactly as her grandmother taught.</p></div></div>
    <div class="relative"><div class="overflow-hidden rounded-2xl border"><img src="https://images.pexels.com/photos/18765288/pexels-photo-18765288.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Restaurant interior" class="h-64 w-full object-cover"></div></div>
  </div>
</section>

<section class="py-20 sm:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <div class="mb-10 text-center"><p class="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">What We Believe</p><h2 class="font-display text-3xl font-bold text-coffee-800 sm:text-5xl">Our Values</h2></div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      ${[{i:'heart',t:'Hospitality First',d:'Every guest is family.'},{i:'leaf',t:'Authenticity Always',d:'No shortcuts. No compromises.'},{i:'users',t:'Community Roots',d:'We source locally and give back.'},{i:'coffee',t:'Tradition Honored',d:'The coffee ceremony is sacred.'},{i:'star',t:'Quality Without Exception',d:'Every plate meets our standard.'},{i:'utensils',t:'Culture Shared',d:'Food is the universal language.'}].map(v=>`<div class="rounded-xl border bg-white p-6 transition-colors hover:border-coffee-700/30"><div class="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-coffee-800/10 text-coffee-700">${icon(v.i,20)}</div><h3 class="font-display text-base font-bold text-coffee-800">${v.t}</h3><p class="mt-1.5 text-sm text-coffee-400">${v.d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="bg-coffee-800 py-20 text-white">
  <div class="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4">
    ${[{v:'10',s:'+',l:'Years of Service'},{v:'100',s:'k+',l:'Meals Served'},{v:'50',s:'+',l:'Authentic Dishes'},{v:'4',s:'.9',l:'Google Rating'}].map(s=>`<div class="text-center"><p class="font-display text-3xl font-bold">${s.v}${s.s}</p><p class="mt-1 text-sm text-white/60">${s.l}</p></div>`).join('')}
  </div>
</section>

${footer()}
</body></html>`;
}

// ====== CONTACT ======
function contactPage() {
  return `${head('Contact Us | First Cup Ethiopian', 'Questions, feedback, or just want to say hello? We would love to hear from you.')}
${navbar('contact')}

<section class="relative overflow-hidden">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/279768/pexels-photo-279768.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32"><span class="text-gold-400">${icon('mapPin',48)}</span><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Get in Touch</h1><p class="mx-auto mt-4 max-w-2xl text-lg text-white/70">Questions, feedback, or just want to say hello?</p></div>
</section>

<section class="py-16 sm:py-24">
  <div class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
    <div>
      <h2 class="font-display text-3xl font-bold text-coffee-800">Visit First Cup</h2>
      <p class="mt-2 text-coffee-400">Located in the heart of Minneapolis.</p>
      <div class="mt-8 space-y-5">
        ${[{i:'mapPin',t:'Address',d:'1247 Washington Ave, Minneapolis, MN 55401'},{i:'phone',t:'Phone',d:'(612) 555-0148',h:'tel:+16125550148'},{i:'mail',t:'Email',d:'hello@firstcupethiopian.com',h:'mailto:hello@firstcupethiopian.com'},{i:'clock',t:'Hours',d:'Mon–Thu: 11am–9pm<br>Fri–Sat: 11am–10pm<br>Sun: 10am–8pm'}].map(it=>`<div class="flex items-start gap-4"><div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-coffee-800/10 text-coffee-700">${icon(it.i,20)}</div><div><p class="font-semibold text-coffee-800">${it.t}</p>${it.h?`<a href="${it.h}" class="text-sm text-coffee-400 hover:text-gold-500">${it.d}</a>`:`<p class="text-sm text-coffee-400">${it.d}</p>`}</div></div>`).join('')}
      </div>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="tel:+16125550148" class="inline-flex items-center gap-2 rounded-full bg-coffee-800 px-6 py-3 text-sm font-semibold text-white hover:bg-coffee-700 transition-all">${icon('phone',16)} Call Now</a>
        <a href="https://wa.me/16125550148" target="_blank" class="inline-flex items-center gap-2 rounded-full border border-coffee-800 px-6 py-3 text-sm font-semibold text-coffee-800 hover:bg-coffee-800 hover:text-white transition-all">${icon('message',16)} WhatsApp</a>
        <a href="https://maps.google.com/?q=1247+Washington+Ave+Minneapolis+MN" target="_blank" class="inline-flex items-center gap-2 rounded-full border border-coffee-800 px-6 py-3 text-sm font-semibold text-coffee-800 hover:bg-coffee-800 hover:text-white transition-all">${icon('navigation',16)} Directions</a>
      </div>
      <div class="mt-8 overflow-hidden rounded-2xl border"><iframe title="First Cup location" src="https://www.google.com/maps?q=1247+Washington+Ave+Minneapolis+MN&output=embed" class="h-72 w-full" loading="lazy"></iframe></div>
    </div>
    <div>
      <form onsubmit="submitContact(event)" class="rounded-2xl border bg-white p-6 sm:p-8">
        <h2 class="mb-6 font-display text-2xl font-bold text-coffee-800">Send Us a Message</h2>
        <div class="grid gap-5">
          <div><label class="text-sm font-medium text-coffee-700">Your Name</label><input required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="ct-name"></div>
          <div><label class="text-sm font-medium text-coffee-700">Email</label><input type="email" required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="ct-email"></div>
          <div><label class="text-sm font-medium text-coffee-700">Message</label><textarea required class="mt-1.5 w-full rounded-md border border-coffee-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" id="ct-msg" rows="5" placeholder="How can we help you?"></textarea></div>
        </div>
        <button type="submit" class="mt-6 w-full rounded-full bg-coffee-800 px-6 py-3 text-base font-semibold text-white hover:bg-coffee-700 transition-all">Send Message ${icon('send',16)}</button>
      </form>
    </div>
  </div>
</section>

${footer()}
<script>function submitContact(e){e.preventDefault();alert('Message sent! We will get back to you soon.');e.target.reset();}</script>
</body></html>`;
}

// ====== TRACK ======
function trackPage() {
  return `${head('Track Your Order | First Cup Ethiopian', 'Enter your tracking number to see the status of your order.')}
${navbar('')}

<section class="relative overflow-hidden">
  <div class="absolute inset-0"><img src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" class="h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-b from-black/80 to-black/50"></div></div>
  <div class="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32"><span class="text-gold-400">${icon('package',48)}</span><h1 class="font-display text-4xl font-bold text-white sm:text-6xl">Track Your Order</h1><p class="mx-auto mt-4 max-w-2xl text-lg text-white/70">Enter your tracking number to see real-time order status.</p></div>
</section>

<section class="py-16 sm:py-24">
  <div class="mx-auto max-w-2xl px-4 sm:px-6">
    <form onsubmit="trackOrder(event)" class="flex gap-3">
      <div class="relative flex-1"><span class="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400">${icon('search',16)}</span><input id="track-input" placeholder="e.g. FC-AB12CD" class="w-full rounded-md border border-coffee-200 bg-white pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"></div>
      <button type="submit" class="rounded-full bg-coffee-800 px-6 py-2 font-semibold text-white hover:bg-coffee-700 transition-all">Track</button>
    </form>
    <div id="track-result" class="mt-8"></div>
  </div>
</section>

${footer()}
<script>function trackOrder(e){e.preventDefault();document.getElementById('track-result').innerHTML='<div class="rounded-2xl border bg-white p-8 text-center"><p class="font-display text-xl font-bold text-coffee-800">Order not found</p><p class="mt-1 text-sm text-coffee-400">This is a static preview. In the live app, enter your tracking number to see real-time status.</p></div>';}</script>
</body></html>`;
}

// ====== CHECKOUT ======
function checkoutPage() {
  return `${head('Checkout | First Cup Ethiopian', 'Complete your order.')}
${navbar('')}

<div class="min-h-screen bg-grain pt-24">
  <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
    <h1 class="mb-8 font-display text-3xl font-bold text-coffee-800 sm:text-4xl">Checkout</h1>
    <div class="mb-10 flex items-center justify-between">
      ${['Fulfillment','Your Info','Address','Payment','Review'].map((s,i)=>`<div class="flex flex-1 items-center"><div class="flex flex-col items-center gap-1"><div class="flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${i===0?'bg-coffee-800 border-transparent text-white':'border-coffee-200 bg-white text-coffee-400'}">${i+1}</div><span class="text-[10px] font-medium ${i===0?'text-coffee-800':'text-coffee-400'}">${s}</span></div>${i<4?'<div class="mx-2 h-0.5 flex-1 rounded bg-coffee-200"></div>':''}</div>`).join('')}
    </div>
    <div class="rounded-2xl border bg-white p-6 sm:p-8">
      <h2 class="mb-6 font-display text-xl font-bold text-coffee-800">How would you like your order?</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <button onclick="setFulfillment('pickup')" class="flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all border-gold-400 bg-gold-400/5" id="f-pickup"><span class="text-coffee-700">${icon('store',40)}</span><div><p class="font-display text-lg font-bold text-coffee-800">Pickup</p><p class="text-sm text-coffee-400">Ready in ~25 min</p></div></button>
        <button onclick="setFulfillment('delivery')" class="flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all border-coffee-200 hover:border-gold-400/50" id="f-delivery"><span class="text-coffee-700">${icon('truck',40)}</span><div><p class="font-display text-lg font-bold text-coffee-800">Delivery</p><p class="text-sm text-coffee-400">35–50 min • $4.99 fee</p></div></button>
      </div>
    </div>
    <div class="mt-8 flex items-center justify-between"><div></div><button onclick="alert('This is a static preview. In the live app, the checkout flows through all 5 steps.')" class="rounded-full bg-coffee-800 px-8 py-3 text-base font-semibold text-white hover:bg-coffee-700 transition-all">Continue</button></div>
  </div>
</div>

${footer()}
<script>function setFulfillment(type){document.getElementById('f-pickup').className='flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all '+(type==='pickup'?'border-gold-400 bg-gold-400/5':'border-coffee-200 hover:border-gold-400/50');document.getElementById('f-delivery').className='flex flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center transition-all '+(type==='delivery'?'border-gold-400 bg-gold-400/5':'border-coffee-200 hover:border-gold-400/50');}</script>
</body></html>`;
}

// ====== Write all ======
const pages = {
  'index.html': homePage(),
  'order.html': orderPage(),
  'reservations.html': reservationsPage(),
  'catering.html': cateringPage(),
  'story.html': storyPage(),
  'contact.html': contactPage(),
  'track.html': trackPage(),
  'checkout.html': checkoutPage(),
};

for (const [name, content] of Object.entries(pages)) {
  writeFileSync(`${OUT_DIR}/${name}`, content);
  console.log(`✓ ${name} (${(content.length/1024).toFixed(1)} KB)`);
}
console.log(`\nAll ${Object.keys(pages).length} HTML files generated in ${OUT_DIR}/`);
