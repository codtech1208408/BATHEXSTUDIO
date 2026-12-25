import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/siteData';

export const ContactPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setName('');
    setMobile('');
    setEmail('');
    setSubject('');
    setMessage('');
    showToast('Enquiry submitted! Our team will call you back shortly.');
  };

  return (
    <div className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Reach out to Bathex Studio for bathroom renovations, product orders, or a free
            site consultation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Information */}
          <Reveal variant="slide-left" className="space-y-5 lg:col-span-5">
            <div className="glass-navy rounded-2xl p-6 text-white shadow-card">
              <h2 className="font-serif text-2xl font-bold text-gold-light">
                {COMPANY_INFO.name}
              </h2>
              <p className="text-xs text-white/75">{COMPANY_INFO.tagline}</p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <div className="text-xs text-white/65">Contact Person</div>
                    <div className="font-semibold">{COMPANY_INFO.contactPerson}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <div className="text-xs text-white/65">Mobile &amp; Alt Number</div>
                    <a
                      href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                      className="block font-semibold hover:text-gold-light"
                    >
                      {COMPANY_INFO.phonePrimary}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                      className="block text-xs text-white/80 hover:text-gold-light"
                    >
                      {COMPANY_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <div className="text-xs text-white/65">Email</div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="break-all font-semibold hover:text-gold-light"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <div className="text-xs text-white/65">Office Address</div>
                    <p className="text-xs leading-relaxed text-white/85">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-gold/50 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  <span>Call Now</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-white/15"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  <span>Email</span>
                </a>
                <button
                  onClick={() => navigate('booking')}
                  className="gold-gradient rounded-lg py-2.5 text-xs font-bold text-navy shadow-gold"
                >
                  Book Consultation
                </button>
              </div>
            </div>

            {/* Google Maps Embed Card */}
            <div className="glass-card overflow-hidden rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-navy">
                  Bengaluru Studio Location
                </h3>
                <a
                  href="https://maps.google.com/?q=101+Oxford+Towers+139+HAL+Old+Airport+Road+Kodihalli+Bengaluru+560008"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-gold-dark hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
              <div className="mt-3 flex h-44 items-center justify-center rounded-xl bg-cream text-center text-xs text-gray-600">
                <div>
                  <MapPin className="mx-auto h-7 w-7 text-gold-dark" />
                  <p className="mt-1 font-bold text-navy">
                    101 Oxford Towers, HAL Old Airport Road
                  </p>
                  <p>Kodihalli, HAL II Stage, Bengaluru – 560008</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal variant="slide-right" className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy">
                Send an Enquiry
              </h2>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 9XXXXXXXXX"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Subject *
                  </label>
                  <input
                    required
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Bathroom Renovation / Product Enquiry"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project or product requirement..."
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="gold-gradient gold-gradient-hover gold-shimmer w-full rounded-lg py-3 text-sm font-bold text-navy shadow-gold transition"
                >
                  Submit Enquiry →
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
