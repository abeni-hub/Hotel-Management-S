import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { AnimatedCounter } from '@/components/animated-counter';
import { Coffee, Heart, Users, Sparkles, Leaf, Globe } from 'lucide-react';

export const metadata = {
  title: 'Our Story',
  description:
    'The story of First Cup Ethiopian — from Addis Ababa to Minneapolis, carrying family recipes, a clay coffee pot, and a dream of sharing Ethiopian hospitality.',
};

export default function StoryPage() {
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
              src="https://images.pexels.com/photos/6742970/pexels-photo-6742970.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
            <Coffee className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">
              Our Story
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Family, flavor, and the spirit of Ethiopian hospitality.
            </p>
          </div>
        </section>

        {/* Chapter 1 */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="overflow-hidden rounded-2xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.pexels.com/photos/38519856/pexels-photo-38519856.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Ethiopian coffee ceremony"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Chapter One
              </p>
              <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                The Seed Is Planted
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  In the highlands of Addis Ababa, a young girl named Almaz watched her
                  grandmother roast coffee beans over an open flame. The aroma filled
                  the entire neighborhood. Neighbors came. Stories were shared. And a
                  tradition was born — not just of coffee, but of gathering.
                </p>
                <p>
                  That girl grew up carrying those recipes, that clay jebena pot, and a
                  dream: to bring the warmth of Ethiopian hospitality to a new home,
                  thousands of miles away.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 2 */}
        <section className="bg-secondary/30 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Chapter Two
              </p>
              <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                A New Home, An Old Soul
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  In 2015, Almaz opened the doors of First Cup Ethiopian in Minneapolis.
                  The first day, she served three tables. By the end of the first month,
                  there was a line out the door.
                </p>
                <p>
                  Word spread quickly: authentic injera, properly fermented for three days.
                  Berbere blended by hand. Doro Wat that tasted like home. And the coffee
                  ceremony — performed every weekend, exactly as her grandmother had taught her.
                </p>
                <p>
                  What started as one woman&apos;s dream became a community gathering place —
                  a home away from home for Ethiopians, and a discovery for everyone else.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.pexels.com/photos/18765288/pexels-photo-18765288.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Restaurant interior"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                What We Believe
              </p>
              <h2 className="font-display text-3xl font-bold text-primary sm:text-5xl">
                Our Values
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Heart, title: 'Hospitality First', desc: 'In Ethiopia, a guest is a blessing. We treat every person who walks through our door as family.' },
                { icon: Leaf, title: 'Authenticity Always', desc: 'No shortcuts. Our injera ferments for three days. Our spices are blended in-house. Our recipes are unchanged.' },
                { icon: Users, title: 'Community Roots', desc: 'We source locally, hire from our neighborhood, and give back to the community that welcomed us.' },
                { icon: Coffee, title: 'Tradition Honored', desc: 'The coffee ceremony is sacred. We perform it the way it has been done for centuries — no compromises.' },
                { icon: Sparkles, title: 'Quality Without Exception', desc: 'Every plate that leaves our kitchen meets the standard our grandmother set. Nothing less.' },
                { icon: Globe, title: 'Culture Shared', desc: 'Food is the universal language. We are proud to introduce Ethiopian cuisine to new friends every day.' },
              ].map((value, i) => (
                <div key={i} className="rounded-xl border bg-card p-6 transition-colors hover:border-primary/30">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <value.icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4">
            {[
              { value: 10, suffix: '+', label: 'Years of Service' },
              { value: 100, suffix: 'k+', label: 'Meals Served' },
              { value: 50, suffix: '+', label: 'Authentic Dishes' },
              { value: 4, suffix: '.9', label: 'Google Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-1 text-sm text-primary-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
