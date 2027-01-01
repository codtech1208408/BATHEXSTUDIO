import React, { useState } from 'react';
import { uploadImageToCloudinary } from '../lib/cloudinary';
import {
  Download,
  Edit3,
  Globe,
  Lock,
  MapPin,
  Plus,
  Send,
  Shield,
  Star,
  Trash2,
  X,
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
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminOffer | null>(null);
  const [form, setForm] = useState({
    code: '',
    title: '',
    discountLabel: '15% OFF',
    minOrder: '25000',
    validTill: '31 Mar 2027',
    active: true,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({ code: '', title: '', discountLabel: '15% OFF', minOrder: '25000', validTill: '31 Mar 2027', active: true });
    setModalOpen(true);
  };

  const openEdit = (ofr: AdminOffer) => {
    setEditing(ofr);
    setForm({
      code: ofr.code,
      title: ofr.title,
      discountLabel: ofr.discountLabel,
      minOrder: String(ofr.minOrder),
      validTill: ofr.validTill,
      active: ofr.active,
    });
    setModalOpen(true);
  };

  const saveOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    if (editing) {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === editing.id
            ? {
                ...o,
                code: form.code.trim().toUpperCase(),
                title: form.title.trim() || o.title,
                discountLabel: form.discountLabel.trim() || o.discountLabel,
                minOrder: Number(form.minOrder) || 0,
                validTill: form.validTill.trim() || o.validTill,
                active: form.active,
              }
            : o
        )
      );
      onNotify(`Updated coupon ${form.code.trim().toUpperCase()}`);
    } else {
      setOffers((prev) => [
        {
          id: `OFR-0${prev.length + 1}`,
          code: form.code.trim().toUpperCase(),
          title: form.title.trim() || 'Special Studio Discount',
          discountLabel: form.discountLabel,
          minOrder: Number(form.minOrder) || 25000,
          validTill: form.validTill || '31 Mar 2027',
          usageCount: 0,
          active: form.active,
        },
        ...prev,
      ]);
      onNotify(`Created coupon ${form.code.trim().toUpperCase()}`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Offers &amp; Coupons</h1>
          <p className="text-xs text-slate-500">Create promotional coupon codes, minimum order rules &amp; validity windows.</p>
        </div>
        <button type="button" onClick={openAdd} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {offers.map((ofr) => (
          <div key={ofr.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-lg border border-dashed border-amber-400 bg-amber-50 px-3 py-1 font-mono text-xs font-extrabold text-navy">{ofr.code}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOffers((prev) => prev.map((x) => (x.id === ofr.id ? { ...x, active: !x.active } : x)))}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${ofr.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  {ofr.active ? 'Active' : 'Paused'}
                </button>
                <button type="button" onClick={() => openEdit(ofr)} title={`Edit ${ofr.code}`} className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100">
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <h3 className="mt-3 text-sm font-extrabold text-slate-900">{ofr.title}</h3>
            <p className="mt-0.5 text-xs font-bold text-rose-600">{ofr.discountLabel}</p>
            <p className="mt-2 text-[11px] text-slate-500">Min Order: ₹{ofr.minOrder.toLocaleString('en-IN')} • Valid till {ofr.validTill}</p>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500">
              <span>Used {ofr.usageCount} times</span>
              <button type="button" onClick={() => { setOffers((prev) => prev.filter((x) => x.id !== ofr.id)); onNotify(`Deleted coupon ${ofr.code}`); }} className="text-rose-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={saveOffer} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? `Edit ${editing.code}` : 'Create Coupon'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="mb-1 block font-bold">Coupon Code</label>
                <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="WINTER15" className="w-full rounded-xl border border-slate-200 px-3 py-2 uppercase" />
              </div>
              <div>
                <label className="mb-1 block font-bold">Discount Label</label>
                <input required value={form.discountLabel} onChange={(e) => setForm({ ...form, discountLabel: e.target.value })} placeholder="15% OFF" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block font-bold">Campaign Title</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="New Year Renovation Offer" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold">Min Order (₹)</label>
                <input type="number" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold">Valid Till</label>
                <input value={form.validTill} onChange={(e) => setForm({ ...form, validTill: e.target.value })} placeholder="31 Mar 2027" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <label className="col-span-2 flex items-center gap-2 font-semibold text-slate-700">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active Coupon
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Coupon</button>
            </div>
          </form>
        </div>
      )}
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
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminGalleryItem | null>(null);
  const [form, setForm] = useState({
    title: '',
    location: '',
    category: 'Luxury' as AdminGalleryItem['category'],
    beforeImage: '/images/gallery-3-before.png',
    image: '/images/pkg-suite.png',
    featured: true,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: '',
      location: '',
      category: 'Luxury',
      beforeImage: '/images/gallery-3-before.png',
      image: '/images/pkg-suite.png',
      featured: true,
    });
    setModalOpen(true);
  };

  const openEdit = (item: AdminGalleryItem) => {
    setEditing(item);
    setForm({
      title: item.title,
      location: item.location,
      category: item.category,
      beforeImage: item.beforeImage,
      image: item.image,
      featured: item.featured,
    });
    setModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editing) {
      setGallery((prev) =>
        prev.map((g) =>
          g.id === editing.id
            ? {
                ...g,
                title: form.title.trim(),
                location: form.location.trim() || g.location,
                category: form.category,
                beforeImage: form.beforeImage || g.beforeImage,
                image: form.image || g.image,
                featured: form.featured,
              }
            : g
        )
      );
      onNotify(`Updated "${form.title.trim()}"`);
    } else {
      setGallery((prev) => [
        {
          id: `GAL-0${prev.length + 1}`,
          title: form.title.trim(),
          location: form.location.trim() || 'Hyderabad',
          category: form.category,
          image: form.image || '/images/pkg-suite.png',
          beforeImage: form.beforeImage || '/images/gallery-3-before.png',
          featured: form.featured,
        },
        ...prev,
      ]);
      onNotify(`Added "${form.title.trim()}" to Gallery`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Gallery &amp; Portfolio</h1>
          <p className="text-xs text-slate-500">Manage before/after transformations and featured portfolio showcases.</p>
        </div>
        <button type="button" onClick={openAdd} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Add Portfolio Item
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {gallery.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid h-36 grid-cols-2 gap-0.5 bg-slate-200">
              <div className="relative"><img src={item.beforeImage} alt="Before" className="h-full w-full object-cover" /><span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">Before</span></div>
              <div className="relative"><img src={item.image} alt="After" className="h-full w-full object-cover" /><span className="absolute bottom-1.5 right-1.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">After</span></div>
            </div>
            <div className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-amber-600">{item.category}</span>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.location}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" onClick={() => openEdit(item)} title={`Edit ${item.title}`} className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100">
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => { setGallery((prev) => prev.filter((g) => g.id !== item.id)); onNotify(`Deleted "${item.title}"`); }} title={`Delete ${item.title}`} className="rounded-lg border border-slate-200 p-1 text-rose-500 hover:bg-rose-50">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={saveItem} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? 'Edit Portfolio Item' : 'Add Portfolio Item'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold">Showcase Title</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Luxury Matte Marble Makeover" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold">City / Locality</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Hyderabad" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-bold">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as AdminGalleryItem['category'] })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                    <option value="Luxury">Luxury</option>
                    <option value="Renovation">Renovation</option>
                    <option value="Remodelling">Remodelling</option>
                    <option value="New Construction">New Construction</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold">Before Image</label>
                <div className="flex items-center gap-3">
                  <img src={form.beforeImage} alt="Before Preview" className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover" />
                  <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/gallery'); setForm((prev) => ({ ...prev, beforeImage: url })); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white" />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold">After Image</label>
                <div className="flex items-center gap-3">
                  <img src={form.image} alt="After Preview" className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover" />
                  <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/gallery'); setForm((prev) => ({ ...prev, image: url })); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white" />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Item</button>
            </div>
          </form>
        </div>
      )}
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

  // 1. Homepage Banners & Sections
  const [heroImage, setHeroImage] = useState('/images/hero-banner-1.png');
  const [heroTitle, setHeroTitle] = useState('Transform Your Bathroom Into a Luxury Spa Sanctuary');
  const [heroSubtitle, setHeroSubtitle] = useState('Turnkey bathroom renovations in 15–21 days with transparent per sq. ft. pricing.');
  const [primaryCta, setPrimaryCta] = useState('Explore Packages');
  const [secondaryCta, setSecondaryCta] = useState('Book Free Site Visit');
  const [promoEnabled, setPromoEnabled] = useState(true);
  const [promoText, setPromoText] = useState('New Year Offer: Flat 10% OFF on Turnkey Bathroom Packages • Code: BATHEX10');
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    'How It Works': true,
    'Services Section': true,
    'Featured Products': true,
    'Featured Packages': true,
    'Gallery & Testimonials': true,
  });

  // 2. Logo, Menu & Footer
  const [darkLogo, setDarkLogo] = useState('/images/bx-emblem.png');
  const [lightLogo, setLightLogo] = useState('/images/logo-horizontal.png');
  const [navItems, setNavItems] = useState([
    { label: 'Home', visible: true },
    { label: 'Products', visible: true },
    { label: 'Packages', visible: true },
    { label: 'How It Works', visible: true },
    { label: 'Gallery', visible: true },
    { label: 'About Us', visible: true },
    { label: 'Contact', visible: true },
  ]);
  const [newNavLabel, setNewNavLabel] = useState('');
  const [footerTagline, setFooterTagline] = useState('Where Luxury Meets Comfort — Turnkey Bathroom Design & Renovation Studio.');
  const [copyrightText, setCopyrightText] = useState('© 2026 Bathex Studio. All rights reserved.');
  const [socialLinks, setSocialLinks] = useState({
    instagram: 'https://instagram.com/bathexstudio',
    facebook: 'https://facebook.com/bathexstudio',
    youtube: 'https://youtube.com/@bathexstudio',
    whatsapp: '+91 98480 12345',
  });

  // 3. About Us & Contact
  const [aboutImage, setAboutImage] = useState('/images/hero-bathroom.png');
  const [aboutText, setAboutText] = useState('Bathex Studio is South India’s premier turnkey bathroom design & renovation studio with 1000+ homes delivered.');
  const [statsDelivered, setStatsDelivered] = useState('1000+ Homes Delivered');
  const [statsWarranty, setStatsWarranty] = useState('5-Year Waterproofing Warranty');
  const [contactPhone, setContactPhone] = useState('+91 98480 12345');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 98480 12345');
  const [contactEmail, setContactEmail] = useState('hello@bathexstudio.in');
  const [studioAddress, setStudioAddress] = useState('Plot 42, Road No. 12, Banjara Hills, Hyderabad - 500034');
  const [workingHours, setWorkingHours] = useState('Mon – Sun: 10:00 AM – 8:00 PM');
  const [mapsUrl, setMapsUrl] = useState('https://maps.google.com/?q=Bathex+Studio+Hyderabad');

  // 4. SEO Settings
  const [seoTitle, setSeoTitle] = useState('Bathex Studio | Luxury Bathroom Renovation & Sanitaryware');
  const [seoDescription, setSeoDescription] = useState('Turnkey bathroom renovations in 15–21 days with transparent per sq. ft. pricing, 3D design visualization, and luxury sanitaryware.');
  const [seoKeywords, setSeoKeywords] = useState('bathroom renovation hyderabad, luxury sanitaryware, turnkey bathroom makeover, bathex studio');
  const [canonicalUrl, setCanonicalUrl] = useState('https://bathexstudio.vercel.app');
  const [ogImage, setOgImage] = useState('/images/pkg-suite.png');

  // 5. Maintenance Mode
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [maintenanceTitle, setMaintenanceTitle] = useState('We Are Upgrading Our Studio Experience');
  const [maintenanceMsg, setMaintenanceMsg] = useState('Bathex Studio is undergoing scheduled maintenance and will be back online shortly.');
  const [backOnlineTime, setBackOnlineTime] = useState('28 Dec 2026, 06:00 AM IST');
  const [allowAdminBypass, setAllowAdminBypass] = useState(true);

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

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm">
        {section === 'banners' && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-bold text-slate-800">Hero Banner Image</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <img src={heroImage} alt="Hero Banner Preview" className="h-24 w-44 shrink-0 rounded-xl border border-slate-200 object-cover" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const url = await uploadImageToCloudinary(f, 'bathex-studio/cms');
                      setHeroImage(url);
                    }
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-bold text-slate-800">Hero Banner Headline</label>
              <input value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
            </div>
            <div>
              <label className="mb-1 block font-bold text-slate-800">Hero Banner Subtitle</label>
              <textarea rows={2} value={heroSubtitle} onChange={(e) => setHeroSubtitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block font-bold text-slate-800">Primary CTA Button Text</label><input value={primaryCta} onChange={(e) => setPrimaryCta(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Secondary CTA Button Text</label><input value={secondaryCta} onChange={(e) => setSecondaryCta(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">Top Announcement / Promo Strip</span>
                <button type="button" onClick={() => setPromoEnabled((v) => !v)} className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${promoEnabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                  {promoEnabled ? 'Visible' : 'Hidden'}
                </button>
              </div>
              <input value={promoText} onChange={(e) => setPromoText(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
            </div>
            <div>
              <p className="mb-2 font-bold text-slate-800">Homepage Sections Visibility</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {Object.keys(visibleSections).map((blk) => (
                  <label key={blk} className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 font-semibold">
                    <input
                      type="checkbox"
                      checked={visibleSections[blk]}
                      onChange={() => setVisibleSections((prev) => ({ ...prev, [blk]: !prev[blk] }))}
                    />{' '}
                    {blk}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === 'branding' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2.5 rounded-xl border border-slate-200 p-4">
                <p className="font-bold text-slate-800">Dark Header / Footer Logo</p>
                <img src={darkLogo} alt="Dark Logo" className="h-14 rounded-lg bg-[#0F1E36] p-2 object-contain" />
                <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/cms'); setDarkLogo(url); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white" />
              </div>
              <div className="space-y-2.5 rounded-xl border border-slate-200 p-4">
                <p className="font-bold text-slate-800">Light Background Horizontal Logo</p>
                <img src={lightLogo} alt="Light Logo" className="h-14 rounded-lg border border-slate-100 bg-white p-2 object-contain" />
                <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/cms'); setLightLogo(url); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white" />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <p className="font-bold text-slate-800">Header Navigation Menu Items</p>
              <div className="flex flex-wrap gap-2">
                {navItems.map((item, idx) => (
                  <div key={`${item.label}-${idx}`} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
                    <input
                      type="checkbox"
                      checked={item.visible}
                      onChange={() => setNavItems((prev) => prev.map((x, i) => (i === idx ? { ...x, visible: !x.visible } : x)))}
                    />
                    <span className={item.visible ? 'font-bold text-slate-800' : 'text-slate-400 line-through'}>{item.label}</span>
                    <button type="button" onClick={() => setNavItems((prev) => prev.filter((_, i) => i !== idx))} className="text-rose-500 hover:text-rose-700">×</button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={newNavLabel} onChange={(e) => setNewNavLabel(e.target.value)} placeholder="Add new menu link (e.g. Offers)" className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5" />
                <button
                  type="button"
                  onClick={() => {
                    if (!newNavLabel.trim()) return;
                    setNavItems((prev) => [...prev, { label: newNavLabel.trim(), visible: true }]);
                    setNewNavLabel('');
                  }}
                  className="rounded-xl bg-[#0F1E36] px-3.5 py-1.5 font-bold text-white"
                >
                  + Add Link
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <p className="font-bold text-slate-800">Footer Content &amp; Social Media Links</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div><label className="mb-1 block font-semibold">Footer Brand Tagline</label><input value={footerTagline} onChange={(e) => setFooterTagline(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Copyright Text</label><input value={copyrightText} onChange={(e) => setCopyrightText(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Instagram URL</label><input value={socialLinks.instagram} onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Facebook URL</label><input value={socialLinks.facebook} onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">YouTube URL</label><input value={socialLinks.youtube} onChange={(e) => setSocialLinks({ ...socialLinks, youtube: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Footer WhatsApp</label><input value={socialLinks.whatsapp} onChange={(e) => setSocialLinks({ ...socialLinks, whatsapp: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              </div>
            </div>
          </div>
        )}

        {section === 'about' && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-bold text-slate-800">About Us Studio Image</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <img src={aboutImage} alt="About Studio" className="h-20 w-32 shrink-0 rounded-xl border border-slate-200 object-cover" />
                <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/cms'); setAboutImage(url); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white" />
              </div>
            </div>
            <div><label className="mb-1 block font-bold text-slate-800">About Us Copy</label><textarea rows={3} value={aboutText} onChange={(e) => setAboutText(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block font-bold text-slate-800">Highlight Stat 1</label><input value={statsDelivered} onChange={(e) => setStatsDelivered(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Highlight Stat 2</label><input value={statsWarranty} onChange={(e) => setStatsWarranty(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Support Phone</label><input value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">WhatsApp Number</label><input value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Support Email</label><input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Working Hours</label><input value={workingHours} onChange={(e) => setWorkingHours(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block font-bold text-slate-800">Showroom Address</label><input value={studioAddress} onChange={(e) => setStudioAddress(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block font-bold text-slate-800">Google Maps Link</label><input value={mapsUrl} onChange={(e) => setMapsUrl(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
          </div>
        )}

        {section === 'seo' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="mb-1 block font-bold text-slate-800">Meta Title</label><input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block font-bold text-slate-800">Meta Description</label><textarea rows={2} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">SEO Keywords</label><input value={seoKeywords} onChange={(e) => setSeoKeywords(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Canonical URL</label><input value={canonicalUrl} onChange={(e) => setCanonicalUrl(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
            <div>
              <label className="mb-1.5 block font-bold text-slate-800">Social Share (OG) Image</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <img src={ogImage} alt="OG Preview" className="h-20 w-36 shrink-0 rounded-xl border border-slate-200 object-cover" />
                <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/cms'); setOgImage(url); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white" />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[10px] font-bold uppercase text-slate-400">Google Search Snippet Preview</p>
              <p className="mt-1 text-sm font-bold text-blue-700">{seoTitle}</p>
              <p className="text-[11px] text-emerald-700">{canonicalUrl}</p>
              <p className="mt-0.5 text-xs text-slate-600">{seoDescription}</p>
            </div>
          </div>
        )}

        {section === 'maintenance' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-3"><Globe className="h-5 w-5 text-navy" /><div><p className="font-bold text-slate-900">Website Maintenance Mode</p><p className="text-slate-500">Temporarily show maintenance notice to public visitors.</p></div></div>
              <button type="button" onClick={() => setMaintenanceMode((m) => !m)} className={`rounded-full px-4 py-1.5 font-bold ${maintenanceMode ? 'bg-rose-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
                {maintenanceMode ? 'Enabled' : 'Live (Off)'}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block font-bold text-slate-800">Maintenance Title</label><input value={maintenanceTitle} onChange={(e) => setMaintenanceTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold text-slate-800">Expected Back-Online Time</label><input value={backOnlineTime} onChange={(e) => setBackOnlineTime(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block font-bold text-slate-800">Maintenance Message</label><textarea rows={2} value={maintenanceMsg} onChange={(e) => setMaintenanceMsg(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
            </div>
            <label className="flex items-center gap-2 font-semibold text-slate-700">
              <input type="checkbox" checked={allowAdminBypass} onChange={(e) => setAllowAdminBypass(e.target.checked)} /> Allow Admin &amp; Staff (`/admin`, `/staff`) to bypass maintenance screen
            </label>
          </div>
        )}

        <div className="flex justify-end border-t border-slate-100 pt-3">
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
