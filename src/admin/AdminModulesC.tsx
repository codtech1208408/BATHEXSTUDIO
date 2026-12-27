import React, { useState } from 'react';
import {
  Download,
  Globe,
  Lock,
  MapPin,
  Plus,
  Send,
  Shield,
  Star,
  Trash2,
} from 'lucide-react';
import {
  AdminGalleryItem,
  AdminLocation,
  AdminNotification,
  AdminOffer,
  AdminSupportTicket,
  AdminTestimonial,
} from './adminData';

/* -------------------------------------------------------------------------- */
/* 13. OFFERS & COUPONS                                                        */
/* -------------------------------------------------------------------------- */
export const OffersModule: React.FC<{
  offers: AdminOffer[];
  setOffers: React.Dispatch<React.SetStateAction<AdminOffer[]>>;
  onNotify: (msg: string) => void;
}> = ({ offers, setOffers, onNotify }) => {
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [discountLabel, setDiscountLabel] = useState('15% OFF');

  const addOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setOffers((prev) => [
      {
        id: `OFR-0${prev.length + 1}`,
        code: code.trim().toUpperCase(),
        title: title.trim() || 'Special Studio Discount',
        discountLabel,
        minOrder: 25000,
        validTill: '31 Mar 2027',
        usageCount: 0,
        active: true,
      },
      ...prev,
    ]);
    onNotify(`Created coupon ${code.trim().toUpperCase()}`);
    setCode('');
    setTitle('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Offers &amp; Coupons</h1>
        <p className="text-xs text-slate-500">Create promotional coupon codes, minimum order rules &amp; validity windows.</p>
      </div>

      <form onSubmit={addOffer} className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon Code (e.g. WINTER15)" className="rounded-xl border border-slate-200 px-3 py-2 text-xs uppercase" />
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Campaign Title" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <input value={discountLabel} onChange={(e) => setDiscountLabel(e.target.value)} placeholder="Discount (e.g. 15% OFF)" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">+ Create Coupon</button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {offers.map((ofr) => (
          <div key={ofr.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <span className="rounded-lg border border-dashed border-amber-400 bg-amber-50 px-3 py-1 font-mono text-xs font-extrabold text-navy">{ofr.code}</span>
              <button
                type="button"
                onClick={() => setOffers((prev) => prev.map((x) => (x.id === ofr.id ? { ...x, active: !x.active } : x)))}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${ofr.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
              >
                {ofr.active ? 'Active' : 'Paused'}
              </button>
            </div>
            <h3 className="mt-3 text-sm font-extrabold text-slate-900">{ofr.title}</h3>
            <p className="mt-0.5 text-xs font-bold text-rose-600">{ofr.discountLabel}</p>
            <p className="mt-2 text-[11px] text-slate-500">Min Order: ₹{ofr.minOrder.toLocaleString('en-IN')} • Valid till {ofr.validTill}</p>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500">
              <span>Used {ofr.usageCount} times</span>
              <button type="button" onClick={() => setOffers((prev) => prev.filter((x) => x.id !== ofr.id))} className="text-rose-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 14. GALLERY & PORTFOLIO                                                     */
/* -------------------------------------------------------------------------- */
export const GalleryModule: React.FC<{
  gallery: AdminGalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<AdminGalleryItem[]>>;
  onNotify: (msg: string) => void;
}> = ({ gallery, setGallery, onNotify }) => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<AdminGalleryItem['category']>('Luxury');

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setGallery((prev) => [
      {
        id: `GAL-0${prev.length + 1}`,
        title: title.trim(),
        location: location.trim() || 'Hyderabad',
        category,
        image: '/images/pkg-suite.png',
        beforeImage: '/images/gallery-4-before.png',
        featured: true,
      },
      ...prev,
    ]);
    onNotify(`Added "${title.trim()}" to Gallery`);
    setTitle('');
    setLocation('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Gallery &amp; Portfolio</h1>
        <p className="text-xs text-slate-500">Manage before/after transformations and featured portfolio showcases.</p>
      </div>

      <form onSubmit={addItem} className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Showcase Title" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City / Locality" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <select value={category} onChange={(e) => setCategory(e.target.value as AdminGalleryItem['category'])} className="rounded-xl border border-slate-200 px-3 py-2 text-xs">
          <option value="Luxury">Luxury</option>
          <option value="Renovation">Renovation</option>
          <option value="Remodelling">Remodelling</option>
          <option value="New Construction">New Construction</option>
        </select>
        <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">+ Add Portfolio Item</button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {gallery.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid h-36 grid-cols-2 gap-0.5 bg-slate-200">
              <div className="relative"><img src={item.beforeImage} alt="Before" className="h-full w-full object-cover" /><span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">Before</span></div>
              <div className="relative"><img src={item.image} alt="After" className="h-full w-full object-cover" /><span className="absolute bottom-1.5 right-1.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">After</span></div>
            </div>
            <div className="p-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-amber-600">{item.category}</span>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.location}</p>
                </div>
                <button type="button" onClick={() => setGallery((prev) => prev.filter((g) => g.id !== item.id))} className="rounded-lg p-1 text-rose-500 hover:bg-rose-50">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 15. TESTIMONIALS, RATINGS & REVIEWS                                         */
/* -------------------------------------------------------------------------- */
export const TestimonialsModule: React.FC<{
  reviews: AdminTestimonial[];
  setReviews: React.Dispatch<React.SetStateAction<AdminTestimonial[]>>;
  onNotify: (msg: string) => void;
}> = ({ reviews, setReviews, onNotify }) => (
  <div className="space-y-4">
    <div>
      <h1 className="text-xl font-extrabold text-slate-900">Testimonials, Ratings &amp; Reviews</h1>
      <p className="text-xs text-slate-500">Moderate verified customer reviews and publish top ratings to the website.</p>
    </div>

    <div className="space-y-3">
      {reviews.map((rev) => (
        <div key={rev.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">{rev.customer}</h3>
              <span className="text-xs text-slate-500">• {rev.location} ({rev.project})</span>
              <span className="inline-flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: rev.rating }).map((_, idx) => <Star key={idx} className="h-3.5 w-3.5 fill-current" />)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-700">&ldquo;{rev.comment}&rdquo;</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={rev.status}
              onChange={(e) => {
                setReviews((prev) => prev.map((r) => (r.id === rev.id ? { ...r, status: e.target.value as AdminTestimonial['status'] } : r)));
                onNotify(`Review ${rev.id} marked ${e.target.value}`);
              }}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold"
            >
              <option value="Published">Published</option>
              <option value="Pending">Pending</option>
              <option value="Hidden">Hidden</option>
            </select>
            <button type="button" onClick={() => setReviews((prev) => prev.filter((r) => r.id !== rev.id))} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 16. CUSTOMER SUPPORT                                                        */
/* -------------------------------------------------------------------------- */
export const SupportModule: React.FC<{
  tickets: AdminSupportTicket[];
  setTickets: React.Dispatch<React.SetStateAction<AdminSupportTicket[]>>;
  onNotify: (msg: string) => void;
}> = ({ tickets, setTickets, onNotify }) => {
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Customer Support</h1>
        <p className="text-xs text-slate-500">Respond to customer support tickets, warranty claims &amp; scheduling requests.</p>
      </div>
      <div className="space-y-3">
        {tickets.map((tkt) => (
          <div key={tkt.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-navy">{tkt.id}</span>
                <h3 className="text-sm font-extrabold text-slate-900">{tkt.subject}</h3>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tkt.priority === 'High' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>{tkt.priority}</span>
              </div>
              <select
                value={tkt.status}
                onChange={(e) => {
                  setTickets((prev) => prev.map((t) => (t.id === tkt.id ? { ...t, status: e.target.value as AdminSupportTicket['status'] } : t)));
                  onNotify(`Ticket ${tkt.id} updated to ${e.target.value}`);
                }}
                className="rounded-xl border border-slate-200 px-2.5 py-1 text-xs font-bold"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <p className="mt-1 text-xs text-slate-500">{tkt.customer} • {tkt.createdAt}</p>
            <p className="mt-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700">{tkt.lastMessage}</p>
            <div className="mt-3 flex gap-2">
              <input
                value={replyText[tkt.id] || ''}
                onChange={(e) => setReplyText({ ...replyText, [tkt.id]: e.target.value })}
                placeholder="Type reply to customer..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!replyText[tkt.id]?.trim()) return;
                  setTickets((prev) => prev.map((t) => (t.id === tkt.id ? { ...t, lastMessage: `Admin: ${replyText[tkt.id]}`, status: 'Resolved' } : t)));
                  setReplyText({ ...replyText, [tkt.id]: '' });
                  onNotify(`Reply sent on ${tkt.id}`);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F1E36] px-3.5 py-1.5 text-xs font-bold text-white"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 17. NOTIFICATIONS & COMMUNICATION                                           */
/* -------------------------------------------------------------------------- */
export const NotificationsModule: React.FC<{
  notifications: AdminNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AdminNotification[]>>;
  onNotify: (msg: string) => void;
}> = ({ notifications, setNotifications, onNotify }) => {
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState<AdminNotification['channel']>('WhatsApp');
  const [audience, setAudience] = useState('All Customers');

  const sendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setNotifications((prev) => [
      { id: `NTF-0${prev.length + 1}`, title: title.trim(), channel, audience, sentAt: 'Just now', status: 'Delivered' },
      ...prev,
    ]);
    onNotify(`${channel} broadcast sent to ${audience}`);
    setTitle('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Notifications &amp; Communication</h1>
        <p className="text-xs text-slate-500">Broadcast WhatsApp, SMS &amp; Email updates to customers, leads and field staff.</p>
      </div>
      <form onSubmit={sendBroadcast} className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Message / Campaign Title" className="rounded-xl border border-slate-200 px-3 py-2 text-xs sm:col-span-2" />
        <select value={channel} onChange={(e) => setChannel(e.target.value as AdminNotification['channel'])} className="rounded-xl border border-slate-200 px-3 py-2 text-xs">
          <option value="WhatsApp">WhatsApp</option>
          <option value="SMS">SMS</option>
          <option value="Email">Email</option>
          <option value="Push">Push Notification</option>
        </select>
        <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Send Broadcast</button>
      </form>
      <div className="space-y-2.5">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-xs">
            <div>
              <p className="font-extrabold text-slate-900">{n.title}</p>
              <p className="text-slate-500">{n.channel} • {n.audience} • {n.sentAt}</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">{n.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 18. WEBSITE CONTENT MANAGEMENT                                              */
/* -------------------------------------------------------------------------- */
export const WebsiteContentModule: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const [section, setSection] = useState<'banners' | 'branding' | 'about' | 'seo' | 'maintenance'>('banners');
  const [heroTitle, setHeroTitle] = useState('Transform Your Bathroom Into a Luxury Spa Sanctuary');
  const [heroSubtitle, setHeroSubtitle] = useState('Turnkey bathroom renovations in 15–21 days with transparent per sq. ft. pricing.');
  const [contactPhone, setContactPhone] = useState('+91 98480 12345');
  const [contactEmail, setContactEmail] = useState('hello@bathexstudio.in');
  const [aboutText, setAboutText] = useState('Bathex Studio is South India’s premier turnkey bathroom design & renovation studio with 1000+ homes delivered.');
  const [seoTitle, setSeoTitle] = useState('Bathex Studio | Luxury Bathroom Renovation & Sanitaryware');
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Website Content Management</h1>
        <p className="text-xs text-slate-500">Manage homepage banners, logo, navigation menu, About Us, footer, SEO &amp; maintenance mode.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'banners', label: 'Homepage Banners & Sections' },
          { id: 'branding', label: 'Logo, Menu & Footer' },
          { id: 'about', label: 'About Us & Contact' },
          { id: 'seo', label: 'SEO Settings' },
          { id: 'maintenance', label: 'Maintenance Mode' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSection(t.id as typeof section)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold ${section === t.id ? 'bg-[#0F1E36] text-white' : 'border border-slate-200 bg-white text-slate-600'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs space-y-4">
        {section === 'banners' && (
          <>
            <div><label className="mb-1 block font-bold">Hero Banner Headline</label><input value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            <div><label className="mb-1 block font-bold">Hero Banner Subtitle</label><textarea rows={2} value={heroSubtitle} onChange={(e) => setHeroSubtitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {['Services Section', 'Featured Products', 'Featured Packages', 'Gallery & Testimonials'].map((blk) => (
                <label key={blk} className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 font-semibold">
                  <input type="checkbox" defaultChecked /> {blk}
                </label>
              ))}
            </div>
          </>
        )}
        {section === 'branding' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4"><p className="font-bold text-slate-800">Website Logo</p><img src="/images/bx-emblem.png" alt="Logo" className="mt-2 h-14 rounded-lg bg-[#0F1E36] p-2" /></div>
            <div className="rounded-xl border border-slate-200 p-4"><p className="font-bold text-slate-800">Header Navigation Links</p><p className="mt-2 text-slate-600">Home, Products, Packages, How It Works, Gallery, About Us, Contact</p></div>
          </div>
        )}
        {section === 'about' && (
          <>
            <div><label className="mb-1 block font-bold">About Us Copy</label><textarea rows={3} value={aboutText} onChange={(e) => setAboutText(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block font-bold">Support Phone</label><input value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold">Support Email</label><input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
          </>
        )}
        {section === 'seo' && (
          <div><label className="mb-1 block font-bold">Meta Title</label><input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
        )}
        {section === 'maintenance' && (
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-3"><Globe className="h-5 w-5 text-navy" /><div><p className="font-bold text-slate-900">Website Maintenance Mode</p><p className="text-slate-500">Temporarily show maintenance notice to public visitors.</p></div></div>
            <button type="button" onClick={() => setMaintenanceMode((m) => !m)} className={`rounded-full px-4 py-1.5 font-bold ${maintenanceMode ? 'bg-rose-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
              {maintenanceMode ? 'Enabled' : 'Live (Off)'}
            </button>
          </div>
        )}
        <div className="flex justify-end">
          <button type="button" onClick={() => onNotify('Website CMS changes published')} className="rounded-xl bg-[#0F1E36] px-4 py-2 font-bold text-white">Save &amp; Publish</button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 19. REPORTS & ANALYTICS                                                     */
/* -------------------------------------------------------------------------- */
export const ReportsModule: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => (
  <div className="space-y-4">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Reports &amp; Analytics</h1>
        <p className="text-xs text-slate-500">Revenue breakdown, category performance, staff KPIs &amp; downloadable reports.</p>
      </div>
      <button type="button" onClick={() => onNotify('Exported Business Analytics CSV')} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
        <Download className="h-4 w-4 text-[#E5B85B]" /> Export Report
      </button>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
        { title: 'Package Revenue Share', value: '68%', sub: '₹19,55,000 from Turnkey Packages' },
        { title: 'Product Storefront Share', value: '32%', sub: '₹9,20,000 from Sanitaryware & Fittings' },
        { title: 'Avg. Project Completion', value: '16.4 Days', sub: '96.2% On-Time Handover Rate' },
      ].map((card) => (
        <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">{card.title}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">{card.value}</p>
          <p className="mt-1 text-xs text-emerald-600">{card.sub}</p>
        </div>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 20. LOCATION & SERVICE AREA MANAGEMENT                                      */
/* -------------------------------------------------------------------------- */
export const LocationsModule: React.FC<{
  locations: AdminLocation[];
  setLocations: React.Dispatch<React.SetStateAction<AdminLocation[]>>;
  onNotify: (msg: string) => void;
}> = ({ locations, setLocations, onNotify }) => {
  const [city, setCity] = useState('');
  const [zones, setZones] = useState('');

  const addLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLocations((prev) => [
      ...prev,
      { id: `LOC-0${prev.length + 1}`, city: city.trim(), zones: zones.trim() || 'All Major Zones', pincodes: '500001+', inspectionFee: 0, activeProjects: 0, active: true },
    ]);
    onNotify(`Added service city ${city.trim()}`);
    setCity('');
    setZones('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Location &amp; Service Area Management</h1>
        <p className="text-xs text-slate-500">Configure serviceable cities, pincodes &amp; site inspection fees.</p>
      </div>

      <form onSubmit={addLocation} className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3">
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City Name (e.g. Pune)" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <input value={zones} onChange={(e) => setZones(e.target.value)} placeholder="Covered Zones" className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
        <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white"><Plus className="h-3.5 w-3.5" /> Add Location</button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {locations.map((loc) => (
          <div key={loc.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-navy" /><h3 className="text-sm font-extrabold text-slate-900">{loc.city}</h3></div>
              <button
                type="button"
                onClick={() => setLocations((prev) => prev.map((l) => (l.id === loc.id ? { ...l, active: !l.active } : l)))}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${loc.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
              >
                {loc.active ? 'Active' : 'Paused'}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-600">{loc.zones}</p>
            <p className="mt-1 text-[11px] text-slate-400">Pincodes: {loc.pincodes}</p>
            <div className="mt-3 flex justify-between border-t border-slate-100 pt-2 text-xs font-bold text-navy">
              <span>Inspection: {loc.inspectionFee === 0 ? 'FREE' : `₹${loc.inspectionFee}`}</span>
              <span>{loc.activeProjects} Projects</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 21. ADMIN SETTINGS & SECURITY                                               */
/* -------------------------------------------------------------------------- */
export const SettingsModule: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const [twoFactor, setTwoFactor] = useState(true);
  const [gstRate, setGstRate] = useState('18');

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Admin Settings &amp; Security</h1>
        <p className="text-xs text-slate-500">Manage studio tax settings, role-based access control &amp; 2FA security.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900"><Shield className="h-4 w-4 text-navy" /> General &amp; Tax Config</div>
          <div><label className="mb-1 block font-bold">Business Legal Name</label><input defaultValue="Bathex Studio Luxury Interiors Pvt Ltd" className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
          <div><label className="mb-1 block font-bold">Default GST Rate (%)</label><input value={gstRate} onChange={(e) => setGstRate(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
          <button type="button" onClick={() => onNotify('General settings saved')} className="rounded-xl bg-[#0F1E36] px-4 py-2 font-bold text-white">Save Settings</button>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900"><Lock className="h-4 w-4 text-navy" /> Security &amp; Access</div>
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
            <div><p className="font-bold text-slate-900">Two-Factor Authentication (2FA)</p><p className="text-slate-500">Require OTP for Super Admin logins</p></div>
            <button type="button" onClick={() => setTwoFactor((v) => !v)} className={`rounded-full px-3 py-1 font-bold ${twoFactor ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
              {twoFactor ? 'Enabled' : 'Disabled'}
            </button>
          </div>
          <button type="button" onClick={() => onNotify('Database backup snapshot created')} className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-700 hover:bg-slate-50">
            Create Manual Backup
          </button>
        </div>
      </div>
    </div>
  );
};
