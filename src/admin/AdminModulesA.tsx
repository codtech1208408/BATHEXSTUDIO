import React, { useState } from 'react';
import { uploadImageToCloudinary } from '../lib/cloudinary';
import {
  Download,
  Edit3,
  Eye,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_PROJECT_STATUSES,
  AdminCategory,
  AdminCustomPackageReq,
  AdminOrder,
  AdminPackage,
  AdminProduct,
  AdminProject,
  AdminService,
  AdminStaffMember,
  ProjectStatus,
} from './adminData';

/* -------------------------------------------------------------------------- */
/* 1. ORDERS & BOOKINGS                                                        */
/* -------------------------------------------------------------------------- */
export const OrdersModule: React.FC<{
  orders: AdminOrder[];
  setOrders: React.Dispatch<React.SetStateAction<AdminOrder[]>>;
  staffList: AdminStaffMember[];
  onNotify: (msg: string) => void;
}> = ({ orders, setOrders, staffList, onNotify }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.itemSummary.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrder = (id: string, patch: Partial<AdminOrder>) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));
    if (selectedOrder?.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, ...patch } : null));
    }
    onNotify(`Updated order ${id}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Orders &amp; Bookings</h1>
          <p className="text-xs text-slate-500">Manage product orders, package bookings, staff assignment &amp; invoices.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID or customer..."
              className="rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs focus:border-navy focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            {['All', 'Delivered', 'In Progress', 'Confirmed', 'Pending', 'Cancelled'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Items / Package</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Assigned Staff</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-navy">{ord.id}<div className="text-[10px] font-normal text-slate-400">{ord.date}</div></td>
                  <td className="px-4 py-3 font-semibold text-slate-800">{ord.customer}<div className="text-[11px] font-normal text-slate-500">{ord.phone}</div></td>
                  <td className="px-4 py-3 text-slate-700"><span className="font-semibold">{ord.type}:</span> {ord.itemSummary}</td>
                  <td className="px-4 py-3 font-extrabold text-slate-900">₹{ord.amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${ord.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700' : ord.paymentStatus === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                      {ord.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{ord.assignedStaff}</td>
                  <td className="px-4 py-3">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrder(ord.id, { status: e.target.value as AdminOrder['status'] })}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {['Delivered', 'In Progress', 'Confirmed', 'Pending', 'Cancelled'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                        title="View Order Details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNotify(`Invoice PDF downloaded for ${ord.id}`)}
                        className="rounded-lg border border-slate-200 p-1.5 text-navy hover:bg-slate-100"
                        title="Download Invoice"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">Order Details — {selectedOrder.id}</h3>
              <button type="button" onClick={() => setSelectedOrder(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div><p className="text-slate-400">Customer</p><p className="font-bold text-slate-900">{selectedOrder.customer}</p><p className="text-slate-600">{selectedOrder.phone}</p></div>
                <div><p className="text-slate-400">Amount &amp; Payment</p><p className="font-extrabold text-navy">₹{selectedOrder.amount.toLocaleString('en-IN')}</p><p className="text-slate-600">{selectedOrder.paymentStatus}</p></div>
              </div>
              <div><p className="text-slate-400">Delivery / Site Address</p><p className="font-medium text-slate-800">{selectedOrder.address}</p></div>
              <div><p className="text-slate-400">Ordered Items / Package</p><p className="font-semibold text-slate-800">{selectedOrder.itemSummary}</p></div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Assign Staff Member</label>
                <select
                  value={selectedOrder.assignedStaff}
                  onChange={(e) => updateOrder(selectedOrder.id, { assignedStaff: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
                >
                  {staffList.map((st) => (
                    <option key={st.id} value={st.name}>{st.name} ({st.role})</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => onNotify(`Invoice PDF downloaded for ${selectedOrder.id}`)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" /> Download Invoice
              </button>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. PROJECTS MANAGEMENT                                                      */
/* -------------------------------------------------------------------------- */
export const ProjectsModule: React.FC<{
  projects: AdminProject[];
  setProjects: React.Dispatch<React.SetStateAction<AdminProject[]>>;
  staffList: AdminStaffMember[];
  openAddOnMount?: boolean;
  onClearOpenAdd?: () => void;
  onNotify: (msg: string) => void;
}> = ({ projects, setProjects, staffList, openAddOnMount, onClearOpenAdd, onNotify }) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(Boolean(openAddOnMount));
  const [editing, setEditing] = useState<AdminProject | null>(null);
  const [form, setForm] = useState({
    title: '',
    customer: '',
    phone: '',
    location: '',
    budget: '200000',
    quotationId: '',
    startDate: '27 Dec 2026',
    completionDate: '15 Jan 2027',
    image: '/images/pkg-premium.png',
    packageUsed: 'Bathex Premium',
    status: 'New Project' as ProjectStatus,
    progress: 10,
    staff: staffList[0]?.name || 'Rajesh Kumar',
  });

  React.useEffect(() => {
    if (openAddOnMount) {
      setEditing(null);
      setModalOpen(true);
      onClearOpenAdd?.();
    }
  }, [openAddOnMount, onClearOpenAdd]);

  const filtered = projects.filter((p) => {
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchSearch =
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.customer.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                title: form.title,
                customer: form.customer,
                phone: form.phone,
                location: form.location,
                budget: Number(form.budget) || p.budget,
                quotationId: form.quotationId || p.quotationId,
                startDate: form.startDate || p.startDate,
                completionDate: form.completionDate || p.completionDate,
                image: form.image || p.image,
                packageUsed: form.packageUsed,
                status: form.status,
                progress: form.progress,
                assignedStaff: [form.staff],
              }
            : p
        )
      );
      onNotify(`Project ${editing.id} updated`);
    } else {
      const newProj: AdminProject = {
        id: `PRJ-${1046 + projects.length}`,
        title: form.title || 'New Bathroom Renovation',
        customer: form.customer || 'Walk-in Client',
        phone: form.phone || '+91 98480 00000',
        location: form.location || 'Hyderabad',
        budget: Number(form.budget) || 185000,
        quotationId: form.quotationId || `QT-2026-0${95 + projects.length}`,
        startDate: form.startDate || '27 Dec 2026',
        completionDate: form.completionDate || '15 Jan 2027',
        assignedStaff: [form.staff],
        progress: form.progress,
        status: form.status,
        image: form.image || '/images/pkg-premium.png',
        beforeImage: '/images/gallery-3-before.png',
        afterImage: '/images/gallery-4-after.png',
        progressImages: [form.image || '/images/pkg-premium.png'],
        packageUsed: form.packageUsed,
      };
      setProjects((prev) => [newProj, ...prev]);
      onNotify(`Created project ${newProj.id}`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Project Management</h1>
          <p className="text-xs text-slate-500">Track all 11 renovation stages, budgets, staff assignments &amp; before/after site photos.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              customer: '',
              phone: '',
              location: '',
              budget: '200000',
              quotationId: `QT-2026-0${95 + projects.length}`,
              startDate: '27 Dec 2026',
              completionDate: '15 Jan 2027',
              image: '/images/pkg-premium.png',
              packageUsed: 'Bathex Premium',
              status: 'New Project',
              progress: 10,
              staff: staffList[0]?.name || 'Rajesh Kumar',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f52]"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Add Project
        </button>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative mr-2">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs focus:border-navy focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <option value="All">All Statuses ({projects.length})</option>
          {ALL_PROJECT_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((proj) => (
          <div key={proj.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-36 bg-slate-100">
              <img src={proj.image} alt={proj.title} className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 rounded-lg bg-[#0F1E36]/90 px-2.5 py-1 text-[11px] font-bold text-[#E5B85B]">
                {proj.id}
              </span>
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-xs">
                {proj.status}
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-extrabold text-slate-900">{proj.title}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{proj.customer} • {proj.location}</p>

              <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-[11px]">
                <div><span className="text-slate-400">Budget:</span> <span className="font-bold text-slate-900">₹{proj.budget.toLocaleString('en-IN')}</span></div>
                <div><span className="text-slate-400">Quote:</span> <span className="font-bold text-navy">{proj.quotationId}</span></div>
                <div><span className="text-slate-400">Start:</span> <span className="font-medium text-slate-700">{proj.startDate}</span></div>
                <div><span className="text-slate-400">Target:</span> <span className="font-medium text-slate-700">{proj.completionDate}</span></div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">Progress</span>
                  <span className="text-navy">{proj.progress}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${proj.progress}%` }} />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[11px] font-medium text-slate-500">Staff: {proj.assignedStaff.join(', ')}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(proj);
                      setForm({
                        title: proj.title,
                        customer: proj.customer,
                        phone: proj.phone,
                        location: proj.location,
                        budget: String(proj.budget),
                        quotationId: proj.quotationId,
                        startDate: proj.startDate,
                        completionDate: proj.completionDate,
                        image: proj.image,
                        packageUsed: proj.packageUsed,
                        status: proj.status,
                        progress: proj.progress,
                        staff: proj.assignedStaff[0] || 'Rajesh Kumar',
                      });
                      setModalOpen(true);
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Edit / Update
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProjects((prev) => prev.filter((p) => p.id !== proj.id));
                      onNotify(`Deleted project ${proj.id}`);
                    }}
                    title={`Delete ${proj.id}`}
                    aria-label={`Delete ${proj.id}`}
                    className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  >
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
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? `Edit ${editing.id}` : 'Create New Project'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Project Title</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Master Bath Luxury Upgrade" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Customer Name</label>
                <input required value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Location</label>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Budget (₹)</label>
                <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Quote ID</label>
                <input value={form.quotationId} onChange={(e) => setForm({ ...form, quotationId: e.target.value })} placeholder="e.g. QT-2026-095" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Start Date</label>
                <input value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} placeholder="e.g. 27 Dec 2026" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Target Date</label>
                <input value={form.completionDate} onChange={(e) => setForm({ ...form, completionDate: e.target.value })} placeholder="e.g. 15 Jan 2027" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Project Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  {ALL_PROJECT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Assigned Staff</label>
                <select value={form.staff} onChange={(e) => setForm({ ...form, staff: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  {staffList.map((st) => <option key={st.id} value={st.name}>{st.name}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Progress: {form.progress}%</label>
                <input type="range" min={0} max={100} value={form.progress} onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })} className="mt-1 w-full accent-navy" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Project Cover Image</label>
                <div className="flex items-center gap-3">
                  <img src={form.image} alt="Project Preview" className="h-14 w-20 shrink-0 rounded-xl border border-slate-200 object-cover" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadImageToCloudinary(file, 'bathex-studio/admin');
                        setForm((prev) => ({ ...prev, image: url }));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                  />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Project</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. PRODUCTS MANAGEMENT                                                      */
/* -------------------------------------------------------------------------- */
export const ProductsModule: React.FC<{
  products: AdminProduct[];
  setProducts: React.Dispatch<React.SetStateAction<AdminProduct[]>>;
  openAddOnMount?: boolean;
  onClearOpenAdd?: () => void;
  onNotify: (msg: string) => void;
}> = ({ products, setProducts, openAddOnMount, onClearOpenAdd, onNotify }) => {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'price-asc' | 'price-desc' | 'stock'>('name');
  const [modalOpen, setModalOpen] = useState(Boolean(openAddOnMount));
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: 'Sanitaryware',
    subcategory: 'Rimless Toilets',
    regularPrice: '15000',
    offerPrice: '12000',
    stock: '25',
    specs: '',
    description: '',
    image: '/images/prod-basin.png',
    featured: true,
    active: true,
  });

  React.useEffect(() => {
    if (openAddOnMount) {
      setEditing(null);
      setModalOpen(true);
      onClearOpenAdd?.();
    }
  }, [openAddOnMount, onClearOpenAdd]);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filtered = products
    .filter((p) => {
      const mSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      const mCat = catFilter === 'All' || p.category === catFilter;
      return mSearch && mCat;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.offerPrice - b.offerPrice;
      if (sortBy === 'price-desc') return b.offerPrice - a.offerPrice;
      if (sortBy === 'stock') return a.stock - b.stock;
      return a.name.localeCompare(b.name);
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const reg = Number(form.regularPrice) || 10000;
    const off = Number(form.offerPrice) || reg;
    const disc = Math.max(0, Math.round(((reg - off) / reg) * 100));

    if (editing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                name: form.name,
                sku: form.sku,
                category: form.category,
                subcategory: form.subcategory,
                regularPrice: reg,
                offerPrice: off,
                discountPercent: disc,
                stock: Number(form.stock) || 0,
                specs: form.specs,
                description: form.description,
                image: form.image || p.image,
                featured: form.featured,
                active: form.active,
              }
            : p
        )
      );
      onNotify(`Updated product "${form.name}"`);
    } else {
      const newProd: AdminProduct = {
        id: `PRD-0${products.length + 1}`,
        sku: form.sku || `BTX-NEW-${100 + products.length}`,
        name: form.name,
        category: form.category,
        subcategory: form.subcategory,
        regularPrice: reg,
        offerPrice: off,
        discountPercent: disc,
        stock: Number(form.stock) || 15,
        featured: form.featured,
        active: form.active,
        image: form.image || '/images/prod-basin.png',
        description: form.description || 'Premium Bathex Studio bathroom fitting.',
        specs: form.specs || 'Standard Dimensions • 5-Year Warranty',
      };
      setProducts((prev) => [newProd, ...prev]);
      onNotify(`Added product "${newProd.name}"`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Product Management</h1>
          <p className="text-xs text-slate-500">Add, edit, price, feature and manage stock availability for bathroom products.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              name: '',
              sku: `BTX-PRD-${200 + products.length}`,
              category: 'Sanitaryware',
              subcategory: 'Rimless Toilets',
              regularPrice: '15000',
              offerPrice: '12000',
              stock: '25',
              specs: '',
              description: '',
              image: '/images/prod-basin.png',
              featured: true,
              active: true,
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f52]"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Add Product
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or SKU..."
            className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs focus:border-navy focus:outline-none"
          />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold">
          <option value="name">Sort: Name</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="stock">Stock: Low First</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <img src={prod.image} alt={prod.name} className="h-10 w-10 rounded-lg border border-slate-100 object-contain p-1" />
                      <div>
                        <p className="font-bold text-slate-900">{prod.name}</p>
                        <p className="text-[11px] text-slate-400">{prod.specs}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-600">{prod.sku}</td>
                  <td className="px-4 py-3 text-slate-700">{prod.category}<div className="text-[10px] text-slate-400">{prod.subcategory}</div></td>
                  <td className="px-4 py-3">
                    <span className="font-extrabold text-slate-900">₹{prod.offerPrice.toLocaleString('en-IN')}</span>
                    <span className="ml-1.5 text-[11px] text-slate-400 line-through">₹{prod.regularPrice.toLocaleString('en-IN')}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${prod.stock <= 10 ? 'text-rose-600' : 'text-emerald-700'}`}>{prod.stock} units</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setProducts((prev) => prev.map((p) => (p.id === prod.id ? { ...p, featured: !p.featured } : p)))}
                      className={`rounded-full p-1 ${prod.featured ? 'text-amber-500' : 'text-slate-300'}`}
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setProducts((prev) => prev.map((p) => (p.id === prod.id ? { ...p, active: !p.active } : p)))}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${prod.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                    >
                      {prod.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(prod);
                          setForm({
                            name: prod.name,
                            sku: prod.sku,
                            category: prod.category,
                            subcategory: prod.subcategory,
                            regularPrice: String(prod.regularPrice),
                            offerPrice: String(prod.offerPrice),
                            stock: String(prod.stock),
                            specs: prod.specs,
                            description: prod.description,
                            image: prod.image,
                            featured: prod.featured,
                            active: prod.active,
                          });
                          setModalOpen(true);
                        }}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProducts((prev) => prev.filter((p) => p.id !== prod.id));
                          onNotify(`Deleted product "${prod.name}"`);
                        }}
                        className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? 'Edit Product' : 'Add New Product'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Product Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">SKU</label>
                <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Regular Price (₹)</label>
                <input type="number" required value={form.regularPrice} onChange={(e) => setForm({ ...form, regularPrice: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Offer Price (₹)</label>
                <input type="number" required value={form.offerPrice} onChange={(e) => setForm({ ...form, offerPrice: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Stock Quantity</label>
                <input type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Specifications</label>
                <input value={form.specs} onChange={(e) => setForm({ ...form, specs: e.target.value })} placeholder="Dimensions, finish..." className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Description</label>
                <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Product Image</label>
                <div className="flex items-center gap-3">
                  <img src={form.image} alt="Product Preview" className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-contain p-1" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadImageToCloudinary(file, 'bathex-studio/admin');
                        setForm((prev) => ({ ...prev, image: url }));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured Product
              </label>
              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active Status
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Product</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. PRODUCT CATEGORIES                                                       */
/* -------------------------------------------------------------------------- */
export const CategoriesModule: React.FC<{
  categories: AdminCategory[];
  setCategories: React.Dispatch<React.SetStateAction<AdminCategory[]>>;
  onNotify: (msg: string) => void;
}> = ({ categories, setCategories, onNotify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);
  const [form, setForm] = useState({
    name: '',
    subs: '',
    productCount: '0',
    image: '/images/prod-basin.png',
    active: true,
  });

  const openAddModal = () => {
    setEditing(null);
    setForm({
      name: '',
      subs: '',
      productCount: '0',
      image: '/images/prod-basin.png',
      active: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (cat: AdminCategory) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      subs: cat.subcategories.join(', '),
      productCount: String(cat.productCount),
      image: cat.image,
      active: cat.active,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const subList = form.subs
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editing) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? {
                ...c,
                name: form.name.trim(),
                subcategories: subList,
                productCount: Number(form.productCount) || 0,
                image: form.image || c.image,
                active: form.active,
              }
            : c
        )
      );
      onNotify(`Updated category "${form.name.trim()}"`);
    } else {
      setCategories((prev) => [
        ...prev,
        {
          id: `CAT-0${prev.length + 1}`,
          name: form.name.trim(),
          subcategories: subList,
          productCount: Number(form.productCount) || 0,
          image: form.image || '/images/prod-basin.png',
          active: form.active,
        },
      ]);
      onNotify(`Added category "${form.name.trim()}"`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Product Categories</h1>
          <p className="text-xs text-slate-500">Organize product categories, images and subcategories for the storefront catalog.</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f52]"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div key={cat.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-14 w-14 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-contain p-1.5"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-extrabold text-slate-900">{cat.name}</h3>
                  <p className="text-xs text-slate-500">{cat.productCount} Products</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      cat.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {cat.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditModal(cat)}
                  title={`Edit ${cat.name}`}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCategories((prev) => prev.filter((c) => c.id !== cat.id));
                    onNotify(`Deleted category "${cat.name}"`);
                  }}
                  title={`Delete ${cat.name}`}
                  className="rounded-lg border border-slate-200 p-1.5 text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
              {cat.subcategories.map((sub) => (
                <span key={sub} className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">{sub}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">
                {editing ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-700">Category Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Bathtubs & Jacuzzis"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Subcategories (comma separated)</label>
                <input
                  value={form.subs}
                  onChange={(e) => setForm({ ...form, subs: e.target.value })}
                  placeholder="e.g. Freestanding Tubs, Corner Tubs"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Product Count</label>
                <input
                  type="number"
                  value={form.productCount}
                  onChange={(e) => setForm({ ...form, productCount: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Category Image</label>
                <div className="flex items-center gap-3">
                  <img
                    src={form.image}
                    alt="Category Preview"
                    className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-contain p-1"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadImageToCloudinary(file, 'bathex-studio/admin');
                        setForm((prev) => ({ ...prev, image: url }));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 pt-1 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                />{' '}
                Active Category
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. PACKAGES MANAGEMENT                                                      */
/* -------------------------------------------------------------------------- */
export const PackagesModule: React.FC<{
  packages: AdminPackage[];
  setPackages: React.Dispatch<React.SetStateAction<AdminPackage[]>>;
  customRequests: AdminCustomPackageReq[];
  setCustomRequests: React.Dispatch<React.SetStateAction<AdminCustomPackageReq[]>>;
  openAddOnMount?: boolean;
  onClearOpenAdd?: () => void;
  onNotify: (msg: string) => void;
}> = ({ packages, setPackages, customRequests, setCustomRequests, openAddOnMount, onClearOpenAdd, onNotify }) => {
  const [tab, setTab] = useState<'packages' | 'custom'>('packages');
  const [modalOpen, setModalOpen] = useState(Boolean(openAddOnMount));
  const [editing, setEditing] = useState<AdminPackage | null>(null);
  const [form, setForm] = useState({
    name: '',
    price: '200000',
    discountPrice: '175000',
    duration: '12-15 Days',
    description: '',
    inclusions: '',
    installationDetails: '',
    image: '/images/pkg-premium.png',
    featured: true,
    available: true,
  });

  React.useEffect(() => {
    if (openAddOnMount) {
      setEditing(null);
      setModalOpen(true);
      onClearOpenAdd?.();
    }
  }, [openAddOnMount, onClearOpenAdd]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const inc = form.inclusions.split(',').map((s) => s.trim()).filter(Boolean);
    if (editing) {
      setPackages((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                name: form.name,
                price: Number(form.price),
                discountPrice: Number(form.discountPrice),
                duration: form.duration,
                description: form.description,
                inclusions: inc.length ? inc : p.inclusions,
                installationDetails: form.installationDetails,
                image: form.image || p.image,
                featured: form.featured,
                available: form.available,
              }
            : p
        )
      );
      onNotify(`Updated package "${form.name}"`);
    } else {
      const newPkg: AdminPackage = {
        id: `PKG-0${packages.length + 1}`,
        name: form.name,
        price: Number(form.price) || 199000,
        discountPrice: Number(form.discountPrice) || 179000,
        duration: form.duration,
        description: form.description || 'Custom turnkey bathroom package.',
        inclusions: inc.length ? inc : ['Waterproofing', 'Premium Tiles', 'Branded Fittings'],
        installationDetails: form.installationDetails || 'Turnkey installation & 5-year warranty.',
        featured: form.featured,
        available: form.available,
        image: form.image || '/images/pkg-premium.png',
      };
      setPackages((prev) => [newPkg, ...prev]);
      onNotify(`Created package "${newPkg.name}"`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Package Management</h1>
          <p className="text-xs text-slate-500">Manage turnkey bathroom renovation packages, pricing &amp; custom package requests.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              name: '',
              price: '200000',
              discountPrice: '175000',
              duration: '12-15 Days',
              description: '',
              inclusions: 'Waterproofing, Anti-skid Tiles, Vanity & Mirror',
              installationDetails: '',
              image: '/images/pkg-premium.png',
              featured: true,
              available: true,
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Create Package
        </button>
      </div>

      <div className="flex gap-2">
        <button type="button" onClick={() => setTab('packages')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'packages' ? 'bg-[#0F1E36] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
          Standard Packages ({packages.length})
        </button>
        <button type="button" onClick={() => setTab('custom')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'custom' ? 'bg-[#0F1E36] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
          Custom Package Requests ({customRequests.length})
        </button>
      </div>

      {tab === 'packages' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-40">
                <img src={pkg.image} alt={pkg.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-lg bg-[#0F1E36]/90 px-2.5 py-1 text-[11px] font-bold text-[#E5B85B]">{pkg.duration}</span>
                {pkg.featured && <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-navy">Featured</span>}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-extrabold text-slate-900">{pkg.name}</h3>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-base font-extrabold text-navy">₹{pkg.discountPrice.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-slate-400 line-through">₹{pkg.price.toLocaleString('en-IN')}</span>
                </div>
                <p className="mt-2 text-xs text-slate-600">{pkg.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pkg.inclusions.map((inc) => (
                    <span key={inc} className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">{inc}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setPackages((prev) => prev.map((p) => (p.id === pkg.id ? { ...p, available: !p.available } : p)))}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${pkg.available ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                  >
                    {pkg.available ? 'Available' : 'Unavailable'}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(pkg);
                        setForm({
                          name: pkg.name,
                          price: String(pkg.price),
                          discountPrice: String(pkg.discountPrice),
                          duration: pkg.duration,
                          description: pkg.description,
                          inclusions: pkg.inclusions.join(', '),
                          installationDetails: pkg.installationDetails,
                          image: pkg.image,
                          featured: pkg.featured,
                          available: pkg.available,
                        });
                        setModalOpen(true);
                      }}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPackages((prev) => prev.filter((p) => p.id !== pkg.id));
                        onNotify(`Deleted package "${pkg.name}"`);
                      }}
                      className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {customRequests.map((req) => (
            <div key={req.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-navy">{req.id}</span>
                  <span className="text-sm font-extrabold text-slate-900">{req.customer}</span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">{req.areaSqFt} sq.ft</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{req.requirements}</p>
                <p className="mt-1 text-[11px] text-slate-400">Est. Budget: ₹{req.budget.toLocaleString('en-IN')} • {req.date}</p>
              </div>
              <select
                value={req.status}
                onChange={(e) => {
                  setCustomRequests((prev) => prev.map((r) => (r.id === req.id ? { ...r, status: e.target.value as AdminCustomPackageReq['status'] } : r)));
                  onNotify(`Updated request ${req.id}`);
                }}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700"
              >
                <option value="Pending Review">Pending Review</option>
                <option value="Quoted">Quoted</option>
                <option value="Approved">Approved</option>
              </select>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? 'Edit Package' : 'Create Package'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Package Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Regular Price (₹)</label>
                <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Discount Price (₹)</label>
                <input type="number" required value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Duration</label>
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Inclusions (comma separated)</label>
                <input value={form.inclusions} onChange={(e) => setForm({ ...form, inclusions: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Description</label>
                <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Package Image</label>
                <div className="flex items-center gap-3">
                  <img src={form.image} alt="Package Preview" className="h-14 w-20 shrink-0 rounded-xl border border-slate-200 object-cover" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadImageToCloudinary(file, 'bathex-studio/admin');
                        setForm((prev) => ({ ...prev, image: url }));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                  />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Package</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. SERVICES MANAGEMENT                                                      */
/* -------------------------------------------------------------------------- */
export const ServicesModule: React.FC<{
  services: AdminService[];
  setServices: React.Dispatch<React.SetStateAction<AdminService[]>>;
  onNotify: (msg: string) => void;
}> = ({ services, setServices, onNotify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminService | null>(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Turnkey Renovation',
    startingPrice: '15000',
    duration: '3-5 Days',
    description: '',
    image: '/images/pkg-premium.png',
    active: true,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      category: 'Turnkey Renovation',
      startingPrice: '15000',
      duration: '3-5 Days',
      description: '',
      image: '/images/pkg-premium.png',
      active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (srv: AdminService) => {
    setEditing(srv);
    setForm({
      name: srv.name,
      category: srv.category,
      startingPrice: String(srv.startingPrice),
      duration: srv.duration,
      description: srv.description,
      image: srv.image,
      active: srv.active,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? {
                ...s,
                name: form.name.trim(),
                category: form.category.trim() || s.category,
                startingPrice: Number(form.startingPrice) || s.startingPrice,
                duration: form.duration.trim() || s.duration,
                description: form.description.trim() || s.description,
                image: form.image || s.image,
                active: form.active,
              }
            : s
        )
      );
      onNotify(`Updated service "${form.name.trim()}"`);
    } else {
      setServices((prev) => [
        ...prev,
        {
          id: `SRV-0${prev.length + 1}`,
          name: form.name.trim(),
          category: form.category.trim() || 'Turnkey Renovation',
          duration: form.duration.trim() || '3-5 Days',
          startingPrice: Number(form.startingPrice) || 12000,
          image: form.image || '/images/pkg-premium.png',
          active: form.active,
          description: form.description.trim() || 'Dedicated Bathex Studio specialist service.',
        },
      ]);
      onNotify(`Added service "${form.name.trim()}"`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Services Management</h1>
          <p className="text-xs text-slate-500">Manage individual bathroom renovation, waterproofing, tiling and glass partition services.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f52]"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.map((srv) => (
          <div key={srv.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <img
                src={srv.image}
                alt={srv.name}
                className="h-16 w-20 shrink-0 rounded-xl border border-slate-100 object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-amber-600">{srv.category}</span>
                    <h3 className="text-sm font-extrabold text-slate-900">{srv.name}</h3>
                  </div>
                  <span className="shrink-0 text-sm font-extrabold text-navy">₹{srv.startingPrice.toLocaleString('en-IN')}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600">{srv.description}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="text-slate-500">Duration: {srv.duration}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setServices((prev) => prev.map((s) => (s.id === srv.id ? { ...s, active: !s.active } : s)))}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${srv.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  {srv.active ? 'Active' : 'Inactive'}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(srv)}
                  title={`Edit ${srv.name}`}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setServices((prev) => prev.filter((s) => s.id !== srv.id));
                    onNotify(`Removed service "${srv.name}"`);
                  }}
                  title={`Delete ${srv.name}`}
                  className="rounded-lg border border-slate-200 p-1.5 text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">
                {editing ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-700">Service Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Complete Bathroom Renovation"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Category</label>
                  <input
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Starting Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={form.startingPrice}
                    onChange={(e) => setForm({ ...form, startingPrice: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Duration</label>
                <input
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Service Image</label>
                <div className="flex items-center gap-3">
                  <img
                    src={form.image}
                    alt="Service Preview"
                    className="h-14 w-20 shrink-0 rounded-xl border border-slate-200 object-cover"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadImageToCloudinary(file, 'bathex-studio/admin');
                        setForm((prev) => ({ ...prev, image: url }));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                />{' '}
                Active Service
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
