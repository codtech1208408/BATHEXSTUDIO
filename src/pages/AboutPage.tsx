import React from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  HardHat,
  Headphones,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();

  const stats = [
    { icon: Calendar, value: 'Est. 2025', label: 'Year Established' },
    { icon: HardHat, value: '100+', label: 'Projects Completed' },
    { icon: Users, value: '1,250+', label: 'Happy Customers' },
    { icon: Star, value: '4.8/5', label: 'Customer Rating' },
  ];

  const whySix = [
    { icon: Sparkles, label: 'Modern & Elegant Designs' },
    { icon: ShieldCheck, label: 'Premium Quality Materials' },
    { icon: CheckCircle2, label: 'End-to-End Execution' },
    { icon: Award, label: 'Experienced Team' },
    { icon: Clock, label: 'Transparent Pricing' },
    { icon: Headphones, label: 'Dedicated Support' },
  ];

  const processSteps = [
    { step: '01', title: 'Free Consultation & Site Inspection', desc: 'On-site measurement and plumbing/waterproofing assessment.' },
    { step: '02', title: '3D Design & Material Selection', desc: 'Visualize your new bathroom with curated tiles and fittings.' },
    { step: '03', title: 'Turnkey Execution & Quality Check', desc: 'Skilled civil, waterproofing, tiling, and MEP installation.' },
    { step: '04', title: 'Handover & Warranty Support', desc: 'Deep-clean handover backed by dedicated aftercare.' },
  ];

  return (
    <div className="bg-cream pb-12">
      {/* Hero Banner */}
      <section className="navy-gradient text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 md:py-10">
          <div className="md:col-span-7">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              About <span className="text-gold-light">Us</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm text-white/85 sm:text-base">
              Crafting Premium Bathrooms with Design, Quality and Trust.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-gold/40 shadow-lg">
              <img
                src="/images/pkg-suite.png"
                alt="About Bathex Studio"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <Reveal variant="fade-up">
          <div className="glass-card grid grid-cols-1 items-center gap-6 rounded-2xl p-6 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center rounded-xl bg-navy p-8 md:col-span-5">
            <div className="rounded-xl bg-white p-4 shadow-lg">
              <img
                src="/images/logo.png"
                alt="Bathex Studio Official Logo"
                className="h-24 w-auto object-contain"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
                Our Story
              </h2>
              <span className="h-0.5 flex-1 bg-gold/40" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
              Bathex Studio is a premium bathroom renovation and interior solutions brand
              dedicated to creating modern, functional and luxurious bathroom spaces. We
              provide end-to-end services from design and material selection to
              implementation, ensuring quality, style and long-lasting performance.
            </p>
          </div>
          </div>
        </Reveal>
      </section>

      {/* Company Statistics */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.label} variant="zoom-in" delay={idx * 80}>
                <div className="glass-card flex flex-col items-center rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1">
                  <Icon className="h-7 w-7 text-gold-dark" />
                  <div className="mt-2 font-serif text-2xl font-bold text-navy">
                    {s.value}
                  </div>
                  <div className="text-xs font-medium text-gray-500">{s.label}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal variant="slide-left">
            <div className="glass-navy h-full rounded-2xl p-6 text-white shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white/10 text-gold">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-gold-light">
                  Our Vision
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                To be a leading and trusted bathroom solutions brand, known for innovative
                designs, premium quality and exceptional customer experience.
              </p>
            </div>
          </Reveal>

          <Reveal variant="slide-right">
            <div className="glass-card h-full rounded-2xl p-6 text-navy sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-gold-dark">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-navy">Our Mission</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                To deliver stylish, durable and cost-effective bathroom spaces through
                expert design, quality materials and professional execution, making luxury
                bathrooms accessible to more homes and businesses.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Bathex Studio */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-center font-serif text-2xl font-bold text-navy">
            Why Choose Bathex Studio?
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {whySix.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold-dark">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-navy">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design-to-Build Process */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-2xl font-bold text-navy">
          Our Design-to-Build Process
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p) => (
            <div
              key={p.step}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <span className="font-serif text-2xl font-bold text-gold-dark">
                {p.step}
              </span>
              <h3 className="mt-2 text-sm font-bold text-navy">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <div className="navy-gradient flex flex-col items-start justify-between gap-4 rounded-2xl p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-bold">
              Let&apos;s Build Your <span className="text-gold-light">Dream Bathroom</span>
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Schedule a free consultation with our Bengaluru design &amp; engineering team.
            </p>
          </div>
          <button
            onClick={() => navigate('booking')}
            className="gold-gradient gold-gradient-hover shrink-0 rounded-lg px-6 py-3 text-sm font-bold text-navy shadow-gold"
          >
            Get a Free Consultation →
          </button>
        </div>
      </section>
    </div>
  );
};
