import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Download,
  Edit3,
  Eye,
  Image as ImageIcon,
  Plus,
  RotateCw,
  Search,
  Trash2,
  UserPlus,
  Wallet,
  X,
} from 'lucide-react';
import {
  AdminCustomer,
  AdminEnquiry,
  AdminInventoryItem,
  AdminPayment,
  AdminProject,
  AdminQuotation,
  AdminStaffMember,
  AdminSupplier,
} from './adminData';

/* -------------------------------------------------------------------------- */
/* 7. CUSTOMERS MANAGEMENT                                                     */
/* -------------------------------------------------------------------------- */
export const CustomersModule: React.FC<{
  customers: AdminCustomer[];
  setCustomers: React.Dispatch<React.SetStateAction<AdminCustomer[]>>;
  projects?: AdminProject[];
  onNotify: (msg: string) => void;
}> = ({ customers, setCustomers, projects = [], onNotify }) => {
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [selected, setSelected] = useState<AdminCustomer | null>(null);
  const [reportCustomer, setReportCustomer] = useState<AdminCustomer | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const downloadCustomerCsv = (cust: AdminCustomer) => {
    const custProjects = projects.filter(
      (p) => p.customer.toLowerCase() === cust.name.toLowerCase()
    );
    const rows = [
      ['Customer ID', cust.id],
      ['Customer Name', cust.name],
      ['Phone', cust.phone],
      ['Email', cust.email],
      ['City', cust.city],
      ['Total Orders', String(cust.totalOrders)],
      ['Total Projects', String(cust.totalProjects)],
      ['Total Spent (INR)', String(cust.totalSpent)],
      [],
      ['Project ID', 'Title', 'Status', 'Total Cost (INR)', 'Paid (INR)', 'Balance (INR)', 'Staff'],
      ...custProjects.map((p) => [
        p.id,
        p.title,
        p.status,
        String(p.budget),
        String(p.paidAmount || 0),
        String(Math.max(0, p.budget - (p.paidAmount || 0))),
        p.assignedStaff.join(' & '),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cust.name.replace(/\s+/g, '_')}_Project_Report.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded CSV report for ${cust.name}`);
  };

  const cities = ['All', ...Array.from(new Set(customers.map((c) => c.city)))];
  const filtered = customers.filter((c) => {
    const mSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search);
    const mCity = cityFilter === 'All' || c.city === cityFilter;
    return mSearch && mCity;
  });

  const saveNotes = () => {
    if (!selected) return;
    setCustomers((prev) => prev.map((c) => (c.id === selected.id ? { ...c, notes: noteDraft } : c)));
    setSelected({ ...selected, notes: noteDraft });
    onNotify(`Saved notes for ${selected.name}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Customer Management</h1>
          <p className="text-xs text-slate-500">Customer profiles, order &amp; project history, payments, enquiries &amp; internal notes.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customer..." className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs" />
          </div>
          <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold">
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Orders / Projects</th>
                <th className="px-4 py-3">Total Spent</th>
                <th className="px-4 py-3 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">{cust.name}<div className="text-[10px] font-normal text-slate-400">{cust.id}</div></td>
                  <td className="px-4 py-3 text-slate-600">{cust.phone}<div className="text-[11px] text-slate-400">{cust.email}</div></td>
                  <td className="px-4 py-3 text-slate-700">{cust.city}</td>
                  <td className="px-4 py-3 text-slate-700">{cust.totalOrders} Orders • {cust.totalProjects} Projects</td>
                  <td className="px-4 py-3 font-extrabold text-navy">₹{cust.totalSpent.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(cust);
                          setNoteDraft(cust.notes);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                      >
                        <Eye className="h-3.5 w-3.5" /> View 360°
                      </button>
                      <button
                        type="button"
                        onClick={() => setReportCustomer(cust)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F1E36] px-2.5 py-1 text-[11px] font-bold text-[#E5B85B] hover:bg-[#1a2f52]"
                      >
                        <Download className="h-3.5 w-3.5" /> Report
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{selected.name} ({selected.id})</h3>
                <p className="text-xs text-slate-500">{selected.phone} • {selected.email} • {selected.city}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Order History</p>{selected.orderHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Project History</p>{selected.projectHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Payment History</p>{selected.paymentHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Enquiry History</p>{selected.enquiryHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
            </div>
            <div className="mt-4 text-xs">
              <label className="mb-1 block font-bold text-slate-700">Customer Notes</label>
              <textarea rows={2} value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const c = selected;
                    setSelected(null);
                    setReportCustomer(c);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-navy px-4 py-2 text-xs font-bold text-navy hover:bg-slate-50"
                >
                  <Download className="h-3.5 w-3.5" /> Download Report
                </button>
                <button type="button" onClick={saveNotes} className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Notes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {reportCustomer && (() => {
        const custProjects = projects.filter(
          (p) => p.customer.toLowerCase() === reportCustomer.name.toLowerCase()
        );
        const totalCost = custProjects.reduce((s, p) => s + p.budget, 0);
        const totalPaid = custProjects.reduce((s, p) => s + (p.paidAmount || 0), 0);
        const totalBal = Math.max(0, totalCost - totalPaid);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                    BATHEX STUDIO • CUSTOMER PROJECT REPORT
                  </p>
                  <h3 className="mt-0.5 text-lg font-extrabold text-navy">
                    {reportCustomer.name} ({reportCustomer.id})
                  </h3>
                  <p className="text-xs text-slate-500">
                    {reportCustomer.phone} • {reportCustomer.email} • {reportCustomer.city}
                  </p>
                </div>
                <button type="button" onClick={() => setReportCustomer(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-2.5 rounded-xl bg-slate-50 p-3 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Total Project Cost</p>
                    <p className="text-sm font-extrabold text-navy">
                      ₹{(totalCost || reportCustomer.totalSpent).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-700">Paid</p>
                    <p className="text-sm font-extrabold text-emerald-700">
                      ₹{(totalPaid || reportCustomer.totalSpent).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-700">Balance</p>
                    <p className="text-sm font-extrabold text-amber-700">
                      ₹{totalBal.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-bold text-navy">Project Details</p>
                  {custProjects.length > 0 ? (
                    <div className="space-y-2">
                      {custProjects.map((p) => (
                        <div key={p.id} className="rounded-xl border border-slate-200 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-extrabold text-slate-900">{p.id} • {p.title}</p>
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">{p.status} ({p.progress}%)</span>
                          </div>
                          <p className="mt-1 text-slate-600">{p.location} • Package: {p.packageUsed} • Staff: {p.assignedStaff.join(', ')}</p>
                          <p className="mt-1 font-bold text-navy">
                            Cost: ₹{p.budget.toLocaleString('en-IN')} •{' '}
                            <span className="text-emerald-700">Paid: ₹{(p.paidAmount || 0).toLocaleString('en-IN')}</span> •{' '}
                            <span className="text-amber-700">Balance: ₹{Math.max(0, p.budget - (p.paidAmount || 0)).toLocaleString('en-IN')}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-200 p-3 text-slate-600">
                      {reportCustomer.projectHistory.map((h) => <p key={h}>• {h}</p>)}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Order History</p>{reportCustomer.orderHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
                  <div className="rounded-xl bg-slate-50 p-3"><p className="font-bold text-navy">Payment History</p>{reportCustomer.paymentHistory.map((h) => <p key={h} className="mt-1 text-slate-700">• {h}</p>)}</div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <button type="button" onClick={() => setReportCustomer(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Close</button>
                <button type="button" onClick={() => downloadCustomerCsv(reportCustomer)} className="inline-flex items-center gap-1.5 rounded-xl border border-navy px-4 py-2 text-xs font-bold text-navy hover:bg-slate-50">
                  <Download className="h-3.5 w-3.5" /> Download CSV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNotify(`Printing / Saving PDF Report for ${reportCustomer.name}`);
                    window.print();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-[#E5B85B]"
                >
                  <Download className="h-3.5 w-3.5" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. ENQUIRIES & LEAD MANAGEMENT                                              */
/* -------------------------------------------------------------------------- */
export const EnquiriesModule: React.FC<{
  enquiries: AdminEnquiry[];
  setEnquiries: React.Dispatch<React.SetStateAction<AdminEnquiry[]>>;
  staffList: AdminStaffMember[];
  onConvertToCustomer: (enq: AdminEnquiry) => void;
  onNotify: (msg: string) => void;
}> = ({ enquiries, setEnquiries, staffList, onConvertToCustomer, onNotify }) => {
  const [typeFilter, setTypeFilter] = useState('All');

  const types = ['All', 'Website Enquiry', 'Product Enquiry', 'Package Enquiry', 'Bathroom Renovation', 'Site Inspection'];
  const filtered = enquiries.filter((e) => typeFilter === 'All' || e.type === typeFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Enquiries &amp; Lead Management</h1>
          <p className="text-xs text-slate-500">Assign leads to sales staff, track follow-up dates &amp; convert enquiries to customers.</p>
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold">
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((enq) => (
          <div key={enq.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-navy">{enq.id}</span>
                  <h3 className="text-sm font-extrabold text-slate-900">{enq.name}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">{enq.type}</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">{enq.status}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-700">{enq.subject} • Budget: <span className="font-bold">{enq.budget}</span> • {enq.location}</p>
                <p className="mt-1 text-[11px] text-slate-500">Follow-up: {enq.followUpDate} • Notes: {enq.notes}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={enq.assignedTo}
                  onChange={(e) => {
                    setEnquiries((prev) => prev.map((x) => (x.id === enq.id ? { ...x, assignedTo: e.target.value } : x)));
                    onNotify(`Lead ${enq.id} assigned to ${e.target.value}`);
                  }}
                  className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold"
                >
                  {staffList.map((st) => <option key={st.id} value={st.name}>{st.name}</option>)}
                </select>
                <select
                  value={enq.status}
                  onChange={(e) => {
                    setEnquiries((prev) => prev.map((x) => (x.id === enq.id ? { ...x, status: e.target.value as AdminEnquiry['status'] } : x)));
                    onNotify(`Lead ${enq.id} marked ${e.target.value}`);
                  }}
                  className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold"
                >
                  {['New', 'Follow-up', 'Contacted', 'Converted', 'Closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {enq.status !== 'Converted' && (
                  <button
                    type="button"
                    onClick={() => onConvertToCustomer(enq)}
                    className="rounded-xl bg-[#0F1E36] px-3 py-1.5 text-xs font-bold text-[#E5B85B]"
                  >
                    Convert to Customer
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. STAFF MANAGEMENT                                                         */
/* -------------------------------------------------------------------------- */
interface StaffProjectPayment {
  id: string;
  staffId: string;
  projectId?: string;
  project: string;
  customer?: string;
  totalCost?: number;
  amount: number;
  paymentType?: 'Advance' | 'Partial' | 'Full Payment';
  paymentMethod?: 'UPI' | 'Bank Transfer' | 'Card' | 'Cash';
  paidOn: string;
  status: 'Paid' | 'Pending';
}

const INITIAL_STAFF_PAYMENTS: StaffProjectPayment[] = [
  { id: 'SP-1', staffId: 'STF-1042', projectId: 'PRJ-1045', project: 'PRJ-1045 – Luxury Bathroom Renovation', customer: 'Arjun Kumar', totalCost: 249000, amount: 20000, paymentType: 'Partial', paymentMethod: 'UPI', paidOn: '27 Dec 2026', status: 'Paid' },
  { id: 'SP-2', staffId: 'STF-1042', projectId: 'PRJ-1042', project: 'PRJ-1042 – Master Suite Spa Remodel', customer: 'Meera Iyer', totalCost: 399000, amount: 15000, paymentType: 'Advance', paymentMethod: 'Bank Transfer', paidOn: '18 Dec 2026', status: 'Paid' },
  { id: 'SP-3', staffId: 'STF-1042', projectId: 'PRJ-1043', project: 'PRJ-1043 – Premium Bath Setup', customer: 'Rahul Verma', totalCost: 162000, amount: 10000, paymentType: 'Partial', paymentMethod: 'UPI', paidOn: 'Pending', status: 'Pending' },
  { id: 'SP-4', staffId: 'STF-1045', projectId: 'PRJ-1041', project: 'PRJ-1041 – Guest Bath Upgrade', customer: 'Sneha Rao', totalCost: 118000, amount: 25000, paymentType: 'Advance', paymentMethod: 'Cash', paidOn: '22 Dec 2026', status: 'Paid' },
  { id: 'SP-5', staffId: 'STF-1045', projectId: 'PRJ-1045', project: 'PRJ-1045 – Luxury Bathroom Renovation', customer: 'Arjun Kumar', totalCost: 249000, amount: 5000, paymentType: 'Partial', paymentMethod: 'UPI', paidOn: 'Pending', status: 'Pending' },
  { id: 'SP-6', staffId: 'STF-1048', projectId: 'PRJ-1043', project: 'PRJ-1043 – Premium Bath Setup', customer: 'Rahul Verma', totalCost: 162000, amount: 60000, paymentType: 'Full Payment', paymentMethod: 'Bank Transfer', paidOn: '25 Dec 2026', status: 'Paid' },
];

export const StaffModule: React.FC<{
  staffList: AdminStaffMember[];
  setStaffList: React.Dispatch<React.SetStateAction<AdminStaffMember[]>>;
  projects?: AdminProject[];
  openAddOnMount?: boolean;
  onClearOpenAdd?: () => void;
  onNotify: (msg: string) => void;
}> = ({ staffList, setStaffList, projects = [], openAddOnMount, onClearOpenAdd, onNotify }) => {
  const [subTab, setSubTab] = useState<'staff' | 'payments' | 'reports'>('staff');
  const [staffPayments, setStaffPayments] = useState<StaffProjectPayment[]>(INITIAL_STAFF_PAYMENTS);
  const [expandedStaffId, setExpandedStaffId] = useState<string>('STF-1042');
  const [addPaymentStaff, setAddPaymentStaff] = useState<AdminStaffMember | null>(null);
  const [staffReceipt, setStaffReceipt] = useState<StaffProjectPayment | null>(null);
  const [reportStaff, setReportStaff] = useState<AdminStaffMember | null>(null);
  const [reportProjectFilter, setReportProjectFilter] = useState<string>('All');
  const [paymentForm, setPaymentForm] = useState({
    projectId: projects[0]?.id || 'PRJ-1045',
    customer: projects[0]?.customer || 'Arjun Kumar',
    totalCost: String(projects[0]?.budget || 249000),
    amount: '15000',
    paymentType: 'Partial' as 'Advance' | 'Partial' | 'Full Payment',
    paymentMethod: 'UPI' as 'UPI' | 'Bank Transfer' | 'Card' | 'Cash',
    status: 'Paid' as 'Paid' | 'Pending',
  });

  const downloadStaffCsv = (st: AdminStaffMember, projFilter = 'All') => {
    const list = staffPayments.filter(
      (p) => p.staffId === st.id && (projFilter === 'All' || p.projectId === projFilter)
    );
    const rows = [
      ['Staff ID', st.id],
      ['Staff Name', st.name],
      ['Role', st.role],
      ['Department', st.department],
      ['Project Filter', projFilter],
      [],
      ['Payment ID', 'Project', 'Customer', 'Total Cost (INR)', 'Paid/Amount (INR)', 'Type', 'Method', 'Paid On', 'Status'],
      ...list.map((p) => [
        p.id,
        p.project,
        p.customer || '-',
        String(p.totalCost || 0),
        String(p.amount),
        p.paymentType || 'Partial',
        p.paymentMethod || 'UPI',
        p.paidOn,
        p.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${st.name.replace(/\s+/g, '_')}_${projFilter}_Report.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded CSV report for ${st.name}`);
  };

  const generateTempPassword = () =>
    `BTX${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  const [modalOpen, setModalOpen] = useState(Boolean(openAddOnMount));
  const [editing, setEditing] = useState<AdminStaffMember | null>(null);
  const [form, setForm] = useState({
    name: '',
    role: 'Field Technician',
    department: 'Field Operations' as AdminStaffMember['department'],
    phone: '',
    email: '',
    tempPassword: generateTempPassword(),
    active: true,
  });

  React.useEffect(() => {
    if (openAddOnMount) {
      setEditing(null);
      setModalOpen(true);
      onClearOpenAdd?.();
    }
  }, [openAddOnMount, onClearOpenAdd]);

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      role: 'Field Technician',
      department: 'Field Operations',
      phone: '',
      email: '',
      tempPassword: generateTempPassword(),
      active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (st: AdminStaffMember) => {
    setEditing(st);
    setForm({
      name: st.name,
      role: st.role,
      department: st.department,
      phone: st.phone,
      email: st.email,
      tempPassword: '',
      active: st.active,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setStaffList((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? {
                ...s,
                name: form.name,
                role: form.role,
                department: form.department,
                phone: form.phone || s.phone,
                email: form.email || s.email,
                active: form.active,
              }
            : s
        )
      );
      onNotify(`Updated staff member ${form.name}`);
    } else {
      const newStaff: AdminStaffMember = {
        id: `STF-${1055 + staffList.length}`,
        name: form.name,
        role: form.role,
        department: form.department,
        phone: form.phone || '+91 98450 00000',
        email: form.email,
        assignedProjects: 0,
        completedTasks: 0,
        rating: 5.0,
        active: form.active,
        permissions: ['View Projects', 'Update Progress'],
      };
      setStaffList((prev) => [newStaff, ...prev]);
      if (newStaff.email && form.tempPassword.trim().length >= 6) {
        void fetch('/api/admin-reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'create-staff',
            staffId: newStaff.id,
            name: newStaff.name,
            email: newStaff.email,
            password: form.tempPassword.trim(),
            roleTitle: newStaff.role,
          }),
        });
      }
      onNotify(`Added ${newStaff.name} (${newStaff.id}) & sent credentials to ${newStaff.email}`);
    }
    setModalOpen(false);
    setForm({
      name: '',
      role: 'Field Technician',
      department: 'Field Operations',
      phone: '',
      email: '',
      tempPassword: generateTempPassword(),
      active: true,
    });
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addPaymentStaff) return;
    const projObj = projects.find((p) => p.id === paymentForm.projectId);
    const newPay: StaffProjectPayment = {
      id: `SP-${Date.now().toString().slice(-4)}`,
      staffId: addPaymentStaff.id,
      projectId: paymentForm.projectId,
      project: projObj ? `${projObj.id} – ${projObj.title}` : paymentForm.projectId,
      customer: paymentForm.customer.trim() || projObj?.customer || 'Customer',
      totalCost: Number(paymentForm.totalCost) || projObj?.budget || 0,
      amount: Number(paymentForm.amount) || 10000,
      paymentType: paymentForm.paymentType,
      paymentMethod: paymentForm.paymentMethod,
      paidOn: paymentForm.status === 'Paid' ? '31 Dec 2026' : 'Pending',
      status: paymentForm.status,
    };
    setStaffPayments((prev) => [newPay, ...prev]);
    setExpandedStaffId(addPaymentStaff.id);
    onNotify(`Added ₹${newPay.amount.toLocaleString('en-IN')} (${newPay.paymentMethod}) for ${addPaymentStaff.name}`);
    setAddPaymentStaff(null);
    setStaffReceipt(newPay);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Staff Management</h1>
        <p className="text-xs text-slate-500">Manage staff profiles, projects, payments &amp; performance.</p>
      </div>

      {/* Sub-tabs + Add Staff button (matching image copy 16.png single-row layout) */}
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-white p-0.5 shadow-xs sm:gap-1 sm:p-1">
          <button
            type="button"
            onClick={() => setSubTab('staff')}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
              subTab === 'staff' ? 'bg-[#0F1E36] text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Staff ({staffList.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('payments')}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
              subTab === 'payments' ? 'bg-[#0F1E36] text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Payments
          </button>
          <button
            type="button"
            onClick={() => setSubTab('reports')}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
              subTab === 'reports' ? 'bg-[#0F1E36] text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Reports
          </button>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#0F1E36] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
        >
          <UserPlus className="h-3.5 w-3.5 text-[#E5B85B]" /> Add Staff
        </button>
      </div>

      {subTab === 'staff' && (
        <div className="space-y-4">
          {staffList.map((st) => {
            const myPayments = staffPayments.filter((p) => p.staffId === st.id);
            const totalPaid = myPayments
              .filter((p) => p.status === 'Paid')
              .reduce((s, p) => s + p.amount, 0);
            const totalPending = myPayments
              .filter((p) => p.status === 'Pending')
              .reduce((s, p) => s + p.amount, 0);
            const isExpanded = expandedStaffId === st.id;

            return (
              <div key={st.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                {/* Staff Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F1E36] text-sm font-extrabold text-[#E5B85B] sm:h-12 sm:w-12">
                      {st.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-slate-900">{st.name}</h3>
                      <p className="text-[11px] leading-snug text-slate-500 sm:text-xs">{st.role} • {st.id}</p>
                      <p className="text-[11px] font-semibold text-blue-600">{st.department}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      onClick={() => setStaffList((prev) => prev.map((s) => (s.id === st.id ? { ...s, active: !s.active } : s)))}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold sm:px-2.5 sm:text-[11px] ${st.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                    >
                      {st.active ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReportProjectFilter('All');
                        setReportStaff(st);
                      }}
                      title={`Download Report for ${st.name}`}
                      className="rounded-lg bg-[#0F1E36] p-1 text-[#E5B85B] hover:bg-[#1a2f52]"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(st)}
                      title={`Edit ${st.name}`}
                      className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStaffList((prev) => prev.filter((s) => s.id !== st.id));
                        onNotify(`Removed staff member ${st.name}`);
                      }}
                      title={`Delete ${st.name}`}
                      className="rounded-lg border border-slate-200 p-1 text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* 3-Column Metrics */}
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-xs">
                  <div><p className="text-[10px] text-slate-400">Projects</p><p className="font-extrabold text-slate-900">{st.assignedProjects}</p></div>
                  <div><p className="text-[10px] text-slate-400">Tasks Done</p><p className="font-extrabold text-slate-900">{st.completedTasks}</p></div>
                  <div><p className="text-[10px] text-slate-400">Rating</p><p className="font-extrabold text-amber-600">★ {st.rating}</p></div>
                </div>

                {/* Action Pills (on expanded card) */}
                {isExpanded && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold sm:grid sm:grid-cols-3 sm:gap-2 sm:text-[11px]">
                    <button
                      type="button"
                      onClick={() => onNotify(`${st.name}: ${st.assignedProjects} assigned projects`)}
                      className="flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50/60 px-2 py-2 text-slate-700 hover:bg-slate-100"
                    >
                      <Eye className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" /> <span>View Projects</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNotify(`Progress update requested from ${st.name}`)}
                      className="flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50/60 px-2 py-2 text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCw className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" /> <span>Update Progress</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNotify(`Opening site photos uploaded by ${st.name}`)}
                      className="flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50/60 px-2 py-2 text-slate-700 hover:bg-slate-100"
                    >
                      <ImageIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" /> <span>Upload Photos</span>
                    </button>
                  </div>
                )}

                {/* Expandable Project Payments Section */}
                {isExpanded ? (
                  <div className="mt-3 overflow-hidden rounded-2xl border border-amber-200/70 bg-amber-50/40">
                    <div className="flex items-center justify-between border-b border-amber-200/50 px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => setExpandedStaffId('')}
                        className="flex items-center gap-2 text-xs font-extrabold text-slate-900"
                      >
                        <Wallet className="h-4 w-4 text-[#B38632]" />
                        <span>Project Payments</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const firstProj = projects[0];
                          setPaymentForm({
                            projectId: firstProj?.id || 'PRJ-1045',
                            customer: firstProj?.customer || 'Arjun Kumar',
                            totalCost: String(firstProj?.budget || 249000),
                            amount: '15000',
                            paymentType: 'Partial',
                            paymentMethod: 'UPI',
                            status: 'Paid',
                          });
                          setAddPaymentStaff(st);
                        }}
                        className="rounded-full bg-[#B38632] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#9c7328]"
                      >
                        + Add Payment
                      </button>
                    </div>

                    <div className="overflow-x-auto bg-white">
                      <table className="w-full min-w-[520px] text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-slate-100 whitespace-nowrap text-[10px] font-bold text-slate-400">
                            <th className="px-3 py-2">Project</th>
                            <th className="px-2 py-2">Amount (₹)</th>
                            <th className="px-2 py-2">Paid On</th>
                            <th className="px-2 py-2">Status</th>
                            <th className="px-3 py-2 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {myPayments.map((pay) => (
                            <tr key={pay.id} className="whitespace-nowrap">
                              <td className="px-3 py-2 font-semibold text-slate-800">{pay.project}</td>
                              <td className="px-2 py-2 font-bold text-slate-900">{pay.amount.toLocaleString('en-IN')}</td>
                              <td className="px-2 py-2 text-slate-500">{pay.paidOn}</td>
                              <td className="px-2 py-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    pay.status === 'Paid'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {pay.status}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right">
                                {pay.status === 'Pending' ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setStaffPayments((prev) =>
                                        prev.map((x) =>
                                          x.id === pay.id ? { ...x, status: 'Paid', paidOn: '28 Dec 2026' } : x
                                        )
                                      );
                                      onNotify(`Marked ${pay.project} payment as Paid`);
                                    }}
                                    className="font-bold text-emerald-700 hover:underline"
                                  >
                                    Mark Paid
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setStaffPayments((prev) => prev.filter((x) => x.id !== pay.id))}
                                    className="text-rose-500 hover:underline"
                                  >
                                    Remove
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex items-center justify-between border-t border-amber-200/50 px-3.5 py-2 text-xs font-bold">
                      <span className="text-emerald-700">
                        Total Paid: ₹{totalPaid.toLocaleString('en-IN')}
                      </span>
                      <span className="text-amber-700">
                        Pending: ₹{totalPending.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setExpandedStaffId(st.id)}
                    className="mt-3 flex w-full items-center justify-between gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2.5 text-[10.5px] transition hover:bg-slate-100 sm:px-3.5 sm:text-xs"
                  >
                    <span className="flex flex-wrap items-center gap-1 font-semibold text-slate-700 sm:gap-2">
                      <Wallet className="h-3.5 w-3.5 shrink-0 text-indigo-600 sm:h-4 sm:w-4" />
                      <span>
                        Payments:{' '}
                        <strong className="text-emerald-700">₹{totalPaid.toLocaleString('en-IN')} Paid</strong>
                        {' '}|{' '}
                        <strong className="text-amber-700">₹{totalPending.toLocaleString('en-IN')} Pending</strong>
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'payments' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Staff</th>
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Paid On</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staffPayments.map((pay) => {
                  const st = staffList.find((s) => s.id === pay.staffId);
                  return (
                    <tr key={pay.id}>
                      <td className="px-4 py-3 font-bold text-slate-900">{st?.name || pay.staffId}</td>
                      <td className="px-4 py-3 text-slate-700">{pay.project}</td>
                      <td className="px-4 py-3 font-extrabold text-navy">₹{pay.amount.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-slate-500">{pay.paidOn}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${pay.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {pay.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'reports' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Project-Wise Staff Reports</h3>
              <p className="text-xs text-slate-500">Filter by a particular project and download individual staff reports (PDF / CSV).</p>
            </div>
            <select
              value={reportProjectFilter}
              onChange={(e) => setReportProjectFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700"
            >
              <option value="All">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.id} – {p.title}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Total Staff Payouts</p>
              <p className="mt-1 text-2xl font-extrabold text-navy">
                ₹{staffPayments.filter((p) => p.status === 'Paid' && (reportProjectFilter === 'All' || p.projectId === reportProjectFilter)).reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}
              </p>
              <p className="mt-1 text-xs text-emerald-600">Across {staffList.length} active staff members</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Average Staff Rating</p>
              <p className="mt-1 text-2xl font-extrabold text-amber-600">★ 4.85</p>
              <p className="mt-1 text-xs text-slate-500">Based on 145 completed customer handovers</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Pending Staff Settlements</p>
              <p className="mt-1 text-2xl font-extrabold text-rose-600">
                ₹{staffPayments.filter((p) => p.status === 'Pending' && (reportProjectFilter === 'All' || p.projectId === reportProjectFilter)).reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}
              </p>
              <p className="mt-1 text-xs text-slate-500">Due upon milestone sign-off</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {staffList.map((st) => {
              const filteredPay = staffPayments.filter(
                (p) => p.staffId === st.id && (reportProjectFilter === 'All' || p.projectId === reportProjectFilter)
              );
              const paid = filteredPay.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
              const pend = filteredPay.filter((p) => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);
              return (
                <div key={st.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">{st.name} <span className="text-xs font-normal text-slate-400">({st.id})</span></p>
                    <p className="text-xs text-slate-500">{st.role}</p>
                    <p className="mt-1 text-xs font-bold text-emerald-700">
                      Paid: ₹{paid.toLocaleString('en-IN')} <span className="text-amber-700">• Pending: ₹{pend.toLocaleString('en-IN')}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReportStaff(st)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0F1E36] px-3 py-2 text-xs font-bold text-[#E5B85B]"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Report
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {addPaymentStaff && (() => {
        const selectedProj = projects.find((p) => p.id === paymentForm.projectId);
        const totalCostNum = Number(paymentForm.totalCost) || selectedProj?.budget || 0;
        const paidSoFar = staffPayments
          .filter((p) => p.staffId === addPaymentStaff.id && p.projectId === paymentForm.projectId && p.status === 'Paid')
          .reduce((s, p) => s + p.amount, 0);
        const balanceNum = Math.max(0, totalCostNum - paidSoFar);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
            <form onSubmit={handleAddPayment} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-slate-900">Record Staff Payment — {addPaymentStaff.name}</h3>
                <button type="button" onClick={() => setAddPaymentStaff(null)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
              </div>
              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Select Project</label>
                  <select
                    value={paymentForm.projectId}
                    onChange={(e) => {
                      const pr = projects.find((x) => x.id === e.target.value);
                      setPaymentForm({
                        ...paymentForm,
                        projectId: e.target.value,
                        customer: pr?.customer || paymentForm.customer,
                        totalCost: String(pr?.budget || paymentForm.totalCost),
                      });
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 font-medium"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>{p.id} – {p.customer} ({p.title})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Total Cost</p>
                    <p className="font-extrabold text-navy">₹{totalCostNum.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-700">Paid</p>
                    <p className="font-extrabold text-emerald-700">₹{paidSoFar.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-700">Balance</p>
                    <p className="font-extrabold text-amber-700">₹{balanceNum.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-bold text-slate-700">Customer Name</label>
                  <input required value={paymentForm.customer} onChange={(e) => setPaymentForm({ ...paymentForm, customer: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                </div>

                <div>
                  <label className="mb-1 block font-bold text-slate-700">Amount (₹)</label>
                  <input type="number" required min={1} value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Payment Type</label>
                    <select value={paymentForm.paymentType} onChange={(e) => setPaymentForm({ ...paymentForm, paymentType: e.target.value as 'Advance' | 'Partial' | 'Full Payment' })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      <option value="Advance">Advance</option>
                      <option value="Partial">Partial</option>
                      <option value="Full Payment">Full Payment</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-slate-700">Payment Method</label>
                    <select value={paymentForm.paymentMethod} onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value as 'UPI' | 'Bank Transfer' | 'Card' | 'Cash' })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      <option value="UPI">UPI</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Card">Card</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-bold text-slate-700">Status</label>
                  <select value={paymentForm.status} onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value as 'Paid' | 'Pending' })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setAddPaymentStaff(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save &amp; Generate Receipt</button>
              </div>
            </form>
          </div>
        );
      })()}

      {/* Staff Payment Receipt Modal */}
      {staffReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">BATHEX STUDIO • STAFF PAYMENT RECEIPT</p>
                <h3 className="mt-0.5 text-lg font-extrabold text-navy">{staffReceipt.id}</h3>
                <p className="text-xs text-slate-500">Date: {staffReceipt.paidOn}</p>
              </div>
              <button type="button" onClick={() => setStaffReceipt(null)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-extrabold text-slate-900">{staffReceipt.project}</p>
                <p className="text-slate-600">Customer: {staffReceipt.customer || '-'}</p>
              </div>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-3">
                <div className="flex justify-between py-2"><span className="text-slate-500">Payment Type</span><span className="font-bold">{staffReceipt.paymentType || 'Partial'}</span></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Payment Method</span><span className="font-bold">{staffReceipt.paymentMethod || 'UPI'}</span></div>
                <div className="flex justify-between py-2"><span className="text-slate-500">Status</span><span className="font-bold text-emerald-700">{staffReceipt.status}</span></div>
                <div className="flex justify-between py-2.5 text-sm font-extrabold text-navy"><span>Amount</span><span>₹{staffReceipt.amount.toLocaleString('en-IN')}</span></div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setStaffReceipt(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Close</button>
              <button type="button" onClick={() => { onNotify(`Printing Staff Receipt ${staffReceipt.id}`); window.print(); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-[#E5B85B]">
                <Download className="h-3.5 w-3.5" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Individual Staff Report Modal */}
      {reportStaff && (() => {
        const list = staffPayments.filter(
          (p) => p.staffId === reportStaff.id && (reportProjectFilter === 'All' || p.projectId === reportProjectFilter)
        );
        const totalPaid = list.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
        const totalPending = list.filter((p) => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">BATHEX STUDIO • STAFF PROJECT REPORT</p>
                  <h3 className="mt-0.5 text-lg font-extrabold text-navy">{reportStaff.name} ({reportStaff.id})</h3>
                  <p className="text-xs text-slate-500">{reportStaff.role} • {reportStaff.department} • Filter: {reportProjectFilter}</p>
                </div>
                <button type="button" onClick={() => setReportStaff(null)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-2.5 rounded-xl bg-slate-50 p-3 text-center">
                  <div><p className="text-[10px] text-slate-400">Assigned Projects</p><p className="text-sm font-extrabold text-navy">{reportStaff.assignedProjects}</p></div>
                  <div><p className="text-[10px] text-emerald-700">Total Paid</p><p className="text-sm font-extrabold text-emerald-700">₹{totalPaid.toLocaleString('en-IN')}</p></div>
                  <div><p className="text-[10px] text-amber-700">Pending</p><p className="text-sm font-extrabold text-amber-700">₹{totalPending.toLocaleString('en-IN')}</p></div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[540px] text-left text-[11px]">
                    <thead className="border-b border-slate-100 bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Project</th>
                        <th className="px-3 py-2">Customer</th>
                        <th className="px-3 py-2">Method</th>
                        <th className="px-3 py-2">Amount</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {list.map((p) => (
                        <tr key={p.id}>
                          <td className="px-3 py-2 font-semibold text-slate-900">{p.project}</td>
                          <td className="px-3 py-2 text-slate-600">{p.customer || '-'}</td>
                          <td className="px-3 py-2 text-slate-600">{p.paymentType || 'Partial'} • {p.paymentMethod || 'UPI'}</td>
                          <td className="px-3 py-2 font-bold text-navy">₹{p.amount.toLocaleString('en-IN')}</td>
                          <td className="px-3 py-2 font-bold">{p.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <button type="button" onClick={() => setReportStaff(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Close</button>
                <button type="button" onClick={() => downloadStaffCsv(reportStaff, reportProjectFilter)} className="inline-flex items-center gap-1.5 rounded-xl border border-navy px-4 py-2 text-xs font-bold text-navy">
                  <Download className="h-3.5 w-3.5" /> Download CSV
                </button>
                <button type="button" onClick={() => { onNotify(`Printing / Saving PDF Report for ${reportStaff.name}`); window.print(); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-[#E5B85B]">
                  <Download className="h-3.5 w-3.5" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSave} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? `Edit ${editing.id}` : 'Add Staff Member'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              <input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Role Title" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value as AdminStaffMember['department'] })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                <option value="Field Operations">Field Operations</option>
                <option value="Design & Planning">Design &amp; Planning</option>
                <option value="Sales & Consultation">Sales &amp; Consultation</option>
                <option value="Quality & Support">Quality &amp; Support</option>
              </select>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone Number" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              <input required={!editing} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email Address (for login & credentials)" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              {!editing && (
                <div className="flex gap-2">
                  <input
                    required
                    minLength={6}
                    value={form.tempPassword}
                    onChange={(e) => setForm({ ...form, tempPassword: e.target.value })}
                    placeholder="Temporary Password (min 6 chars)"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, tempPassword: generateTempPassword() })}
                    className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-bold text-navy hover:bg-slate-100"
                  >
                    Generate
                  </button>
                </div>
              )}
              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active Account
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">{editing ? 'Save Changes' : 'Create Staff'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. INVENTORY, STOCK & SUPPLIERS                                            */
/* -------------------------------------------------------------------------- */
export const InventoryModule: React.FC<{
  inventory: AdminInventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<AdminInventoryItem[]>>;
  suppliers: AdminSupplier[];
  onNotify: (msg: string) => void;
}> = ({ inventory, setInventory, suppliers, onNotify }) => {
  const [tab, setTab] = useState<'stock' | 'suppliers'>('stock');

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Inventory, Stock &amp; Suppliers</h1>
        <p className="text-xs text-slate-500">Monitor stock thresholds, restock low inventory &amp; manage vendor suppliers.</p>
      </div>

      <div className="flex gap-2">
        <button type="button" onClick={() => setTab('stock')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'stock' ? 'bg-[#0F1E36] text-white' : 'border border-slate-200 bg-white text-slate-600'}`}>
          Stock Levels ({inventory.length})
        </button>
        <button type="button" onClick={() => setTab('suppliers')} className={`rounded-xl px-4 py-2 text-xs font-bold ${tab === 'suppliers' ? 'bg-[#0F1E36] text-white' : 'border border-slate-200 bg-white text-slate-600'}`}>
          Suppliers ({suppliers.length})
        </button>
      </div>

      {tab === 'stock' ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Item / SKU</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Supplier</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventory.map((item) => {
                  const low = item.currentStock <= item.minThreshold;
                  return (
                    <tr key={item.id}>
                      <td className="px-4 py-3 font-bold text-slate-900">{item.name}<div className="font-mono text-[10px] font-normal text-slate-400">{item.sku}</div></td>
                      <td className="px-4 py-3 text-slate-600">{item.category}</td>
                      <td className="px-4 py-3 font-extrabold text-slate-900">{item.currentStock} {item.unit}</td>
                      <td className="px-4 py-3 text-slate-700">{item.supplier}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${low ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                          {low ? 'Low Stock' : 'In Stock'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setInventory((prev) => prev.map((x) => (x.id === item.id ? { ...x, currentStock: x.currentStock + 20, lastRestocked: '27 Dec 2026' } : x)));
                            onNotify(`Restocked +20 ${item.unit} of ${item.name}`);
                          }}
                          className="rounded-lg bg-[#0F1E36] px-3 py-1 text-[11px] font-bold text-white"
                        >
                          + Restock 20
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {suppliers.map((sup) => (
            <div key={sup.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900">{sup.name}</h3>
              <p className="mt-0.5 text-xs font-semibold text-blue-600">{sup.category}</p>
              <p className="mt-2 text-xs text-slate-600">Contact: {sup.contactPerson} • {sup.phone}</p>
              <p className="text-xs text-slate-500">Location: {sup.city}</p>
              <p className="mt-3 text-[11px] font-bold text-navy">{sup.activeOrders} Active Purchase Orders</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. PAYMENTS & TRANSACTIONS                                                 */
/* -------------------------------------------------------------------------- */
export const PaymentsModule: React.FC<{
  payments: AdminPayment[];
  setPayments: React.Dispatch<React.SetStateAction<AdminPayment[]>>;
  projects?: AdminProject[];
  setProjects?: React.Dispatch<React.SetStateAction<AdminProject[]>>;
  onNotify: (msg: string) => void;
}> = ({ payments, setPayments, projects = [], setProjects, onNotify }) => {
  const [recordOpen, setRecordOpen] = useState(false);
  const [receiptPay, setReceiptPay] = useState<AdminPayment | null>(null);
  const [payForm, setPayForm] = useState({
    refId: projects[0]?.id || '',
    customer: projects[0]?.customer || '',
    amount: '25000',
    type: 'Partial' as AdminPayment['type'],
    method: 'UPI' as AdminPayment['method'],
  });

  const received = payments.filter((p) => p.status === 'Received').reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);
  const refunded = payments.filter((p) => p.status === 'Refunded').reduce((s, p) => s + p.amount, 0);

  const selectedProj = projects.find((p) => p.id === payForm.refId);

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(payForm.amount) || 0;
    if (amt <= 0) return;

    const newPay: AdminPayment = {
      id: `PAY-${8841 + payments.length}`,
      orderOrProjectId: payForm.refId || '#ORD-1247',
      customer: payForm.customer.trim() || selectedProj?.customer || 'Walk-in Customer',
      amount: amt,
      type: payForm.type,
      method: payForm.method,
      status: 'Received',
      date: '30 Dec 2026',
    };
    setPayments((prev) => [newPay, ...prev]);

    if (selectedProj && setProjects) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === selectedProj.id
            ? {
                ...p,
                paidAmount:
                  payForm.type === 'Refund'
                    ? Math.max(0, (p.paidAmount || 0) - amt)
                    : (p.paidAmount || 0) + amt,
              }
            : p
        )
      );
    }

    onNotify(`Recorded ₹${amt.toLocaleString('en-IN')} (${payForm.type}) for ${newPay.customer}`);
    setRecordOpen(false);
    setReceiptPay(newPay);
  };

  const linkedProjectForReceipt = receiptPay
    ? projects.find((p) => p.id === receiptPay.orderOrProjectId)
    : undefined;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Payments &amp; Transactions</h1>
          <p className="text-xs text-slate-500">Track received, pending, advance, partial payments, refunds &amp; payment receipts.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            const first = projects[0];
            setPayForm({
              refId: first?.id || '',
              customer: first?.customer || '',
              amount: '25000',
              type: 'Partial',
              method: 'UPI',
            });
            setRecordOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f52]"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Record Payment
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
          <p className="text-xs font-semibold text-emerald-700">Total Received</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">₹{received.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
          <p className="text-xs font-semibold text-amber-700">Pending Payments</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">₹{pending.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
          <p className="text-xs font-semibold text-rose-700">Total Refunds</p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">₹{refunded.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Type / Method</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((pay) => (
                <tr key={pay.id}>
                  <td className="px-4 py-3 font-bold text-navy">{pay.id}<div className="text-[10px] font-normal text-slate-400">{pay.date}</div></td>
                  <td className="px-4 py-3 font-semibold text-slate-700">{pay.orderOrProjectId}</td>
                  <td className="px-4 py-3 text-slate-800">{pay.customer}</td>
                  <td className="px-4 py-3 text-slate-600">{pay.type} • {pay.method}</td>
                  <td className="px-4 py-3 font-extrabold text-slate-900">₹{pay.amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${pay.status === 'Received' ? 'bg-emerald-50 text-emerald-700' : pay.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setReceiptPay(pay)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Receipt
                      </button>
                      {pay.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => {
                            setPayments((prev) => prev.map((x) => (x.id === pay.id ? { ...x, status: 'Received' } : x)));
                            onNotify(`Marked ${pay.id} as Received`);
                          }}
                          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          Mark Paid
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Customer Installment / Payment Modal */}
      {recordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleRecordPayment} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">Record Customer Payment</h3>
              <button type="button" onClick={() => setRecordOpen(false)} className="rounded-lg p-1 text-slate-400">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-700">Select Project</label>
                <select
                  value={payForm.refId}
                  onChange={(e) => {
                    const p = projects.find((x) => x.id === e.target.value);
                    setPayForm({
                      ...payForm,
                      refId: e.target.value,
                      customer: p?.customer || payForm.customer,
                    });
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-medium"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id} – {p.customer} ({p.title})
                    </option>
                  ))}
                  <option value="#ORD-NEW">Custom Order / Reference</option>
                </select>
              </div>

              {selectedProj && (
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Project Cost</p>
                    <p className="font-extrabold text-navy">₹{selectedProj.budget.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-700">Paid</p>
                    <p className="font-extrabold text-emerald-700">₹{(selectedProj.paidAmount || 0).toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-700">Balance</p>
                    <p className="font-extrabold text-amber-700">
                      ₹{Math.max(0, selectedProj.budget - (selectedProj.paidAmount || 0)).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block font-bold text-slate-700">Customer Name</label>
                <input
                  required
                  value={payForm.customer}
                  onChange={(e) => setPayForm({ ...payForm, customer: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-700">Amount Received (₹)</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={payForm.amount}
                  onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Payment Type</label>
                  <select
                    value={payForm.type}
                    onChange={(e) => setPayForm({ ...payForm, type: e.target.value as AdminPayment['type'] })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="Advance">Advance</option>
                    <option value="Partial">Partial</option>
                    <option value="Full Payment">Full Payment</option>
                    <option value="Refund">Refund</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Payment Method</label>
                  <select
                    value={payForm.method}
                    onChange={(e) => setPayForm({ ...payForm, method: e.target.value as AdminPayment['method'] })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setRecordOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save &amp; Generate Receipt</button>
            </div>
          </form>
        </div>
      )}

      {/* Printable Payment Receipt Modal */}
      {receiptPay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                  BATHEX STUDIO • PAYMENT RECEIPT
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-navy">{receiptPay.id}</h3>
                <p className="text-xs text-slate-500">Date: {receiptPay.date}</p>
              </div>
              <button type="button" onClick={() => setReceiptPay(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">Received From</p>
                <p className="text-sm font-extrabold text-slate-900">{receiptPay.customer}</p>
                <p className="text-slate-600">
                  Ref: {receiptPay.orderOrProjectId}
                  {linkedProjectForReceipt ? ` • ${linkedProjectForReceipt.title}` : ''}
                </p>
              </div>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-3">
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Payment Type</span>
                  <span className="font-bold text-slate-800">{receiptPay.type}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-bold text-slate-800">{receiptPay.method}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Status</span>
                  <span className="font-bold text-emerald-700">{receiptPay.status}</span>
                </div>
                <div className="flex justify-between py-2.5 text-sm font-extrabold text-navy">
                  <span>Amount Paid</span>
                  <span>₹{receiptPay.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {linkedProjectForReceipt && (
                <div className="grid grid-cols-3 gap-2 rounded-xl border border-amber-200/70 bg-amber-50/50 p-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Project Cost</p>
                    <p className="font-extrabold text-navy">₹{linkedProjectForReceipt.budget.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-700">Total Paid</p>
                    <p className="font-extrabold text-emerald-700">₹{(linkedProjectForReceipt.paidAmount || 0).toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-700">Balance Due</p>
                    <p className="font-extrabold text-amber-700">
                      ₹{Math.max(0, linkedProjectForReceipt.budget - (linkedProjectForReceipt.paidAmount || 0)).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setReceiptPay(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotify(`Printing / Saving Receipt ${receiptPay.id}`);
                  window.print();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-[#E5B85B]"
              >
                <Download className="h-3.5 w-3.5" /> Print / Save Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 12. QUOTATIONS & INVOICES                                                   */
/* -------------------------------------------------------------------------- */
export const QuotationsModule: React.FC<{
  quotations: AdminQuotation[];
  setQuotations: React.Dispatch<React.SetStateAction<AdminQuotation[]>>;
  onNotify: (msg: string) => void;
}> = ({ quotations, setQuotations, onNotify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminQuotation | null>(null);
  const [previewDoc, setPreviewDoc] = useState<AdminQuotation | null>(null);
  const [form, setForm] = useState({
    customer: '',
    projectTitle: '',
    material: '100000',
    labour: '35000',
    discount: '5000',
    tax: '18',
    status: 'Sent' as AdminQuotation['status'],
    date: '27 Dec 2026',
  });

  const openCreateModal = () => {
    setEditing(null);
    setForm({
      customer: '',
      projectTitle: '',
      material: '100000',
      labour: '35000',
      discount: '5000',
      tax: '18',
      status: 'Sent',
      date: '27 Dec 2026',
    });
    setModalOpen(true);
  };

  const openEditModal = (q: AdminQuotation) => {
    setEditing(q);
    setForm({
      customer: q.customer,
      projectTitle: q.projectTitle,
      material: String(q.materialCharge),
      labour: String(q.labourCharge),
      discount: String(q.discount),
      tax: String(q.taxPercent),
      status: q.status,
      date: q.date,
    });
    setModalOpen(true);
  };

  const saveQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    const mat = Number(form.material) || 0;
    const lab = Number(form.labour) || 0;
    const disc = Number(form.discount) || 0;
    const tax = Number(form.tax) || 18;
    const sub = Math.max(0, mat + lab - disc);
    const total = Math.round(sub * (1 + tax / 100));

    if (editing) {
      setQuotations((prev) =>
        prev.map((q) =>
          q.id === editing.id
            ? {
                ...q,
                customer: form.customer,
                projectTitle: form.projectTitle,
                materialCharge: mat,
                labourCharge: lab,
                discount: disc,
                taxPercent: tax,
                total,
                status: form.status,
                date: form.date || q.date,
              }
            : q
        )
      );
      onNotify(`Updated quotation ${editing.id} (₹${total.toLocaleString('en-IN')})`);
    } else {
      const newQ: AdminQuotation = {
        id: `QT-2026-0${95 + quotations.length}`,
        customer: form.customer,
        projectTitle: form.projectTitle,
        materialCharge: mat,
        labourCharge: lab,
        discount: disc,
        taxPercent: tax,
        total,
        status: form.status,
        date: form.date || '27 Dec 2026',
      };
      setQuotations((prev) => [newQ, ...prev]);
      onNotify(`Created quotation ${newQ.id} (₹${total.toLocaleString('en-IN')})`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Quotations &amp; Invoices</h1>
          <p className="text-xs text-slate-500">Create itemized material &amp; labour quotations, convert to GST invoices &amp; download PDFs.</p>
        </div>
        <button type="button" onClick={openCreateModal} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Create Quotation
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {quotations.map((q) => (
          <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-bold text-navy">{q.id}</span>
                <h3 className="text-sm font-extrabold text-slate-900">{q.projectTitle}</h3>
                <p className="text-xs text-slate-500">{q.customer} • {q.date}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">{q.status}</span>
                <button
                  type="button"
                  onClick={() => openEditModal(q)}
                  title={`Edit ${q.id}`}
                  className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuotations((prev) => prev.filter((x) => x.id !== q.id));
                    onNotify(`Deleted quotation ${q.id}`);
                  }}
                  title={`Delete ${q.id}`}
                  className="rounded-lg border border-slate-200 p-1 text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-3 space-y-1 rounded-xl bg-slate-50 p-3 text-xs">
              <div className="flex justify-between"><span className="text-slate-500">Materials:</span><span className="font-semibold">₹{q.materialCharge.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Labour:</span><span className="font-semibold">₹{q.labourCharge.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Discount:</span><span className="font-semibold text-emerald-700">-₹{q.discount.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 font-extrabold text-navy"><span>Total (incl. {q.taxPercent}% GST):</span><span>₹{q.total.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setPreviewDoc(q)} className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
                <Download className="h-3.5 w-3.5" /> PDF
              </button>
              {q.status !== 'Invoiced' && (
                <button
                  type="button"
                  onClick={() => {
                    setQuotations((prev) => prev.map((x) => (x.id === q.id ? { ...x, status: 'Invoiced' } : x)));
                    onNotify(`Generated GST Invoice from ${q.id}`);
                  }}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#0F1E36] py-2 text-xs font-bold text-[#E5B85B]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Generate Invoice
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={saveQuotation} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">{editing ? `Edit ${editing.id}` : 'New Quotation'}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <input required value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="Customer Name" className="col-span-2 rounded-xl border border-slate-200 px-3 py-2" />
              <input required value={form.projectTitle} onChange={(e) => setForm({ ...form, projectTitle: e.target.value })} placeholder="Project Title" className="col-span-2 rounded-xl border border-slate-200 px-3 py-2" />
              <div><label className="mb-1 block font-bold">Material (₹)</label><input type="number" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold">Labour (₹)</label><input type="number" value={form.labour} onChange={(e) => setForm({ ...form, labour: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold">Discount (₹)</label><input type="number" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold">GST (%)</label><input type="number" value={form.tax} onChange={(e) => setForm({ ...form, tax: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div><label className="mb-1 block font-bold">Date</label><input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="e.g. 27 Dec 2026" className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              <div>
                <label className="mb-1 block font-bold">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AdminQuotation['status'] })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  <option value="Draft">Draft</option>
                  <option value="Sent">Sent</option>
                  <option value="Approved">Approved</option>
                  <option value="Invoiced">Invoiced</option>
                </select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">{editing ? 'Save Changes' : 'Create & Send'}</button>
            </div>
          </form>
        </div>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                  BATHEX STUDIO • {previewDoc.status === 'Invoiced' ? 'TAX INVOICE' : 'QUOTATION'}
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-navy">{previewDoc.id}</h3>
                <p className="text-xs text-slate-500">Date: {previewDoc.date}</p>
              </div>
              <button type="button" onClick={() => setPreviewDoc(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase text-slate-400">Billed To</p>
                <p className="font-extrabold text-slate-900">{previewDoc.customer}</p>
                <p className="text-slate-600">{previewDoc.projectTitle}</p>
              </div>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-3">
                <div className="flex justify-between py-2.5"><span className="text-slate-600">Sanitaryware, Tiles &amp; Materials</span><span className="font-bold">₹{previewDoc.materialCharge.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between py-2.5"><span className="text-slate-600">Civil, Plumbing &amp; Installation Labour</span><span className="font-bold">₹{previewDoc.labourCharge.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between py-2.5 text-emerald-700"><span>Studio Discount</span><span className="font-bold">-₹{previewDoc.discount.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between py-2.5"><span className="text-slate-600">GST ({previewDoc.taxPercent}%)</span><span className="font-bold">₹{(previewDoc.total - Math.max(0, previewDoc.materialCharge + previewDoc.labourCharge - previewDoc.discount)).toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between py-3 text-sm font-extrabold text-navy"><span>Grand Total</span><span>₹{previewDoc.total.toLocaleString('en-IN')}</span></div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setPreviewDoc(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">Close</button>
              <button
                type="button"
                onClick={() => {
                  onNotify(`Printing / Saving PDF for ${previewDoc.id}`);
                  window.print();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-[#E5B85B]"
              >
                <Download className="h-3.5 w-3.5" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
