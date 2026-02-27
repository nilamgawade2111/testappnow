import React from 'react';

const values = [
  {
    title: 'Crafted Quality',
    description: 'Every piece is inspected, tailored, and finished with premium materials and a meticulous eye.',
  },
  {
    title: 'Sustainable Choices',
    description: 'We partner with responsible mills and prioritize low-impact fabrics and packaging.',
  },
  {
    title: 'Thoughtful Innovation',
    description: 'Modern silhouettes meet adaptive fits, so your wardrobe keeps up with real life.',
  },
  {
    title: 'Customer First',
    description: 'Human support, easy returns, and a lifetime of style guidance with every order.',
  },
];

const team = [
  {
    name: 'Ariana Holt',
    role: 'Founder & Creative Director',
    bio: 'Former luxury buyer who built Feshon to make elevated essentials attainable.',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Noah Vega',
    role: 'Head of Product',
    bio: 'Leads fabric innovation and fit engineering across every collection.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Leila Brooks',
    role: 'Community & Styling',
    bio: 'Builds styling experiences and brand partnerships around the world.',
    image:
      'https://images.unsplash.com/photo-1488716820095-cbe80883c496?auto=format&fit=crop&w=800&q=80',
  },
];

const testimonials = [
  {
    quote:
      'Feshon makes me feel confident every time I step out. The fabric quality is unreal.',
    name: 'Maya K.',
    role: 'Product Designer',
  },
  {
    quote:
      'Fast delivery, thoughtful packaging, and the fit is perfection. I keep coming back.',
    name: 'Jordan T.',
    role: 'Entrepreneur',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-sand-50 text-slate-900">
      <div className="bg-aurora">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink-900 text-white font-display text-lg">
              F
            </div>
            <div>
              <p className="font-display text-lg">Feshon</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Atelier</p>
            </div>
          </div>
          <div className="hidden w-[420px] items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm md:flex">
            <span className="text-slate-400">Search</span>
            <input
              type="text"
              placeholder="Summer linen, silk sets, cashmere"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80">
              <svg
                className="h-5 w-5 text-slate-700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M6 6h15l-1.5 9h-12z" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80">
              <svg
                className="h-5 w-5 text-slate-700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>
        </nav>
        <div className="mx-auto w-full max-w-6xl px-6 md:hidden">
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm">
            <span className="text-slate-400">Search</span>
            <input
              type="text"
              placeholder="Search essentials"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <header className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              About Us
            </p>
            <h1 className="font-display text-4xl leading-tight md:text-5xl">
              A fashion house built on modern elegance, mindful sourcing, and human connection.
            </h1>
            <p className="text-lg text-slate-600">
              Feshon is a global collective of designers, makers, and stylists crafting wardrobe essentials
              that feel personal, empowering, and quietly luxurious.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ink-900/20">
                Explore Collection
              </button>
              <button className="rounded-full border border-ink-900/20 px-6 py-3 text-sm font-semibold text-ink-900">
                Meet the Atelier
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-500">
              <div>
                <p className="font-display text-2xl text-ink-900">48K+</p>
                <p>Loyal clients worldwide</p>
              </div>
              <div>
                <p className="font-display text-2xl text-ink-900">2015</p>
                <p>Founded in Copenhagen</p>
              </div>
              <div>
                <p className="font-display text-2xl text-ink-900">4.9/5</p>
                <p>Customer satisfaction</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-full bg-rose-200/70 blur-2xl md:block" />
            <div className="absolute -bottom-8 right-0 hidden h-32 w-32 rounded-full bg-sage-200/70 blur-2xl md:block" />
            <div className="h-[420px] overflow-hidden rounded-[32px] border border-white/60 bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=80')] bg-cover bg-center shadow-2xl" />
          </div>
        </header>
      </div>

      <section className="mx-auto w-full max-w-6xl space-y-8 px-6 py-16">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Brand Story</p>
            <h2 className="font-display text-3xl">Our journey began with a promise to slow fashion down.</h2>
            <p className="text-slate-600">
              Feshon started as a small studio dedicated to timeless silhouettes and responsible production.
              Our founders believed that confidence comes from comfort, and comfort comes from craftsmanship.
              Today, we collaborate with artisans across three continents to bring modern essentials to life.
            </p>
            <p className="text-slate-600">
              Every collection is designed to move with you, balancing sculptural tailoring with soft,
              breathable materials that last for seasons, not trends.
            </p>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Mission</p>
              <p className="font-display text-xl">Create wardrobe staples that empower confident, everyday expression.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Vision</p>
              <p className="font-display text-xl">Lead a new era of fashion rooted in integrity, creativity, and care.</p>
            </div>
            <div className="rounded-2xl bg-sand-50 p-4 text-sm text-slate-500">
              Inspired by architecture, natural light, and the women who move our world forward.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Values</p>
              <h2 className="font-display text-3xl">What we stand for, stitched into every detail.</h2>
            </div>
            <p className="max-w-md text-sm text-slate-500">
              Our values show up in every pattern, partnership, and package that leaves the studio.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-slate-100 bg-sand-50 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-white">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="font-display text-xl">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-8 px-6 py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Why Choose Us</p>
            <h2 className="font-display text-3xl">The Feshon difference goes beyond the garment.</h2>
            <p className="text-slate-600">
              From design to delivery, we obsess over the little things that make shopping feel effortless.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <ul className="space-y-4 text-sm text-slate-600">
              {[
                'Quality guarantee with complimentary repairs and alterations.',
                'Fast delivery in 2-4 business days with eco-friendly packaging.',
                'Secure payments with global providers and flexible installment options.',
                'Dedicated stylist support to help you curate the perfect wardrobe.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900 text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand-100">
        <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-16">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Team</p>
            <h2 className="font-display text-3xl">Meet the people shaping the Feshon story.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                <div
                  className="h-56 bg-cover bg-center"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <div className="space-y-2 p-6">
                  <h3 className="font-display text-xl">{member.name}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{member.role}</p>
                  <p className="text-sm text-slate-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-10 px-6 py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Trust & Social Proof</p>
            <h2 className="font-display text-3xl">Chosen by discerning clients in 36 countries.</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Orders delivered', value: '210K+' },
                { label: 'Community members', value: '1.2M' },
                { label: 'Stylist sessions', value: '18K+' },
                { label: 'Repeat purchase rate', value: '68%' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-4">
                  <p className="font-display text-2xl text-ink-900">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <p className="text-lg text-slate-600">“{testimonial.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-ink-900">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-900 text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Ready to get inspired?</p>
            <h2 className="font-display text-3xl">Discover the pieces that feel like you.</h2>
            <p className="text-slate-300">Explore curated edits, capsule drops, and personal styling.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-900">
              Shop Now
            </button>
            <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-ink-950 text-slate-200">
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-ink-900 font-display text-lg">
                  F
                </div>
                <div>
                  <p className="font-display text-lg">Feshon</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Atelier</p>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Styling a more intentional wardrobe, one piece at a time.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Explore</p>
              <p>New Arrivals</p>
              <p>Lookbooks</p>
              <p>Gift Cards</p>
              <p>Editorial</p>
            </div>
            <div className="space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Company</p>
              <p>About Us</p>
              <p>Careers</p>
              <p>Sustainability</p>
              <p>Press</p>
            </div>
            <div className="space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Support</p>
              <p>Contact</p>
              <p>Shipping</p>
              <p>Returns</p>
              <p>FAQ</p>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Feshon Atelier. All rights reserved.</p>
            <div className="flex gap-4">
              <span>Privacy Policy</span>
              <span>Terms</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
