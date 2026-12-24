import React, { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RENOVATION_PACKAGES } from '../data/siteData';

export const BookingPage: React.FC = () => {
  const { preselectedBookingPackage, addBooking, navigate } = useApp();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [propertyLocation, setPropertyLocation] = useState('Bengaluru, Karnataka');
  const [address, setAddress] = useState('');
  const [bathroomType, setBathroomType] = useState<'New Bathroom' | 'Existing Bathroom'>(
    'Existing Bathroom'
  );
  const [length, setLength] = useState('8');
  const [width, setWidth] = useState('6');
  const [packageId, setPackageId] = useState(preselectedBookingPackage || 'premium');
  const [visitDate, setVisitDate] = useState('2026-12-28');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [requirements, setRequirements] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addBooking({
      fullName,
      mobile,
      whatsapp: whatsapp || mobile,
      email,
      propertyLocation,
      address,
      bathroomType,
      length,
      width,
      packageId,
      visitDate,
      visitTime,
      requirements,
    });
    setConfirmedId(record.id);
  };

  if (confirmedId) {
    return (
      <div className="bg-cream py-12">
        <div className="mx-auto max-w-xl px-4">
          <div className="rounded-2xl border border-gold/30 bg-white p-8 text-center shadow-card">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="mt-4 font-serif text-3xl font-bold text-navy">
              Consultation Booked!
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Your site visit &amp; free consultation request has been received. Our
              Bathex Studio specialist will contact you shortly.
            </p>
            <div className="mt-4 inline-block rounded-xl bg-navy px-5 py-2 text-sm font-bold text-gold-light">
              Booking Reference: {confirmedId}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => navigate('account')}
                className="flex-1 rounded-lg border border-navy py-2.5 text-sm font-bold text-navy hover:bg-navy hover:text-white"
              >
                View My Bookings
              </button>
              <button
                onClick={() => navigate('home')}
                className="gold-gradient flex-1 rounded-lg py-2.5 text-sm font-bold text-navy"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-card sm:p-8">
          <h1 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
            Book a Site Visit or Free Consultation
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Share your bathroom details below for a free site measurement and custom
            quotation.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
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
                placeholder="+91 98XXXXXXXX"
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Same as mobile if blank"
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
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
                Property Location *
              </label>
              <input
                required
                type="text"
                value={propertyLocation}
                onChange={(e) => setPropertyLocation(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Bathroom Type *
              </label>
              <select
                value={bathroomType}
                onChange={(e) =>
                  setBathroomType(e.target.value as 'New Bathroom' | 'Existing Bathroom')
                }
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                <option value="Existing Bathroom">Existing Bathroom (Renovation)</option>
                <option value="New Bathroom">New Bathroom (Construction)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Complete Address *
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Apartment / House No, Street, Area, Landmark"
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Bathroom Length (feet)
              </label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Bathroom Width (feet)
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Preferred Renovation Package
              </label>
              <select
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                {RENOVATION_PACKAGES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ₹{p.pricePerSqFt}/sq. ft. + GST
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Preferred Site Visit Date
              </label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Preferred Site Visit Time
              </label>
              <select
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>02:00 PM</option>
                <option>04:00 PM</option>
                <option>06:00 PM</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Existing Bathroom Photo Upload (Optional)
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-cream px-4 py-3 text-xs font-semibold text-navy hover:border-gold">
                <Upload className="h-4 w-4 text-gold-dark" />
                <span>
                  {photoName || 'Click to upload existing bathroom photo'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
                  className="hidden"
                />
              </label>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Additional Requirements
              </label>
              <textarea
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Any specific fixtures, bathtub, glass partition, or timeline preferences..."
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="gold-gradient gold-gradient-hover w-full rounded-lg py-3 text-sm font-bold text-navy shadow-gold transition"
              >
                Submit Booking →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
