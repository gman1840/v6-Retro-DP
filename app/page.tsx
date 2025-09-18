'use client';

import Image from 'next/image';
import { Section, H2, Card, ButtonLink } from '../components/ui';
import { Headphones, MapPin, Music, Mic } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* EXACT hero using provided composite */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src="/hero-exact.png" alt="Ribbons and disco ball" fill priority className="object-cover" />
        </div>
        <div className="max-w-6xl mx-auto px-6 pt-10 md:pt-20 pb-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-display text-5xl md:text-6xl text-ink mb-4">
              Silent Disco Rentals in Orange County & North SD
            </h1>
            <p className="text-lg md:text-xl text-ink/80 max-w-xl mb-6">
              Retro surf vibes, three music channels, and a dance floor that won’t upset the neighbors.
            </p>
            <div className="flex items-center gap-4">
              <ButtonLink href="#quote">Get a Free Quote</ButtonLink>
              <a href="#packages" className="text-ruby font-semibold no-underline">See Packages ↓</a>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <Section id="packages">
        <H2>Our Packages</H2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card>
            <Headphones className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">Pickup</h3>
            <p className="text-ink/80">Grab the full kit, quick 10-min demo, run the party yourself.</p>
          </Card>
          <Card>
            <MapPin className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">Delivery</h3>
            <p className="text-ink/80">We deliver, set up, and pick up next day. Easy & stress-free.</p>
          </Card>
          <Card>
            <Music className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">DJ Helper</h3>
            <p className="text-ink/80">Delivery + live walkthrough for your guests, on-site assistance for your event.</p>
          </Card>
          <Card>
            <Mic className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">DJ Pro</h3>
            <p className="text-ink/80">Full DJ/MC service, live requests, announcements, and crowd hype.</p>
          </Card>
        </div>
      </Section>

      {/* What’s a Silent Disco */}
      <Section id="whats" className="bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <H2>What’s a Silent Disco?</H2>
          <div className="space-y-5 text-lg text-ink/85 leading-relaxed text-left md:text-center">
            <p>
              A silent disco is a party where everyone wears wireless LED headphones tuned into up to three channels. Guests choose their vibe — pop, hip-hop, EDM, or throwbacks — while the room stays quiet. It’s perfect for schools, weddings, corporate events, and backyard parties without upsetting the neighbors.
            </p>
            <p>
              Each headset has its own volume control and lets you switch between <span className="font-semibold">three color-coded channels</span> filled with custom tunes. The earcups glow with the channel you’re on, so the whole party can see what everyone’s jamming to — and switch together for sing-alongs, battles, or throwback moments.
            </p>
          </div>
          <div className="mt-10">
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-sand shadow-dpd">
              <iframe className="w-full h-full" src="https://www.youtube.com/embed/7A68HHodW5o" title="What is a Silent Disco?"
                frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" className="bg-white">
        <div className="max-w-3xl mx-auto">
          <H2>Contact Us</H2>
          <p className="text-center text-ink/80 mb-8">Questions or ready to book? Send us a message and we’ll get right back.</p>
          <form action={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/your_form_id'} method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="name" placeholder="Full Name" required className="bg-white border border-sand rounded-xl p-4 text-ink" />
            <input name="email" type="email" placeholder="Email" required className="bg-white border border-sand rounded-xl p-4 text-ink" />
            <input name="phone" type="tel" placeholder="Phone (optional)" className="bg-white border border-sand rounded-xl p-4 text-ink md:col-span-2" />
            <textarea name="message" placeholder="How can we help?" rows={5} className="bg-white border border-sand rounded-xl p-4 text-ink md:col-span-2" />
            <div className="md:col-span-2 flex items-center justify-center">
              <button type="submit" className="bg-sunset hover:bg-coral rounded-2xl px-8 py-4 text-lg font-semibold text-white shadow-dpd">Send Message</button>
            </div>
          </form>
        </div>
      </Section>

      <Section id="about" className="bg-cream">
        <H2>About Us</H2>
        <p className="max-w-3xl mx-auto text-ink/85 text-lg leading-relaxed text-center">
          Hey there! I’m Garrett, and I started Dana Point Disco because I love this community and the way it celebrates connection...
        </p>
      </Section>

      <div className="border-t border-sand/70 py-10 text-center text-sm text-ink/70 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Dana Point Disco — Silent Disco Rentals in Orange County & North San Diego</p>
        </div>
      </div>
    </div>
  );
}
