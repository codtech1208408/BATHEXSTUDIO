import React, { useState } from 'react';
import { uploadImageToCloudinary } from '../lib/cloudinary';
import {
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  Eye,
  FileText,
  Image as ImageIcon,
  IndianRupee,
  MapPin,
  Pause,
  Phone,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Trash2,
  User,
  UserCheck,
  X,
} from 'lucide-react';
import {
  ALL_PROJECT_STATUSES,
  AdminProject,
  AdminStaffMember,
  ProjectStatus,
} from './adminData';

interface AdminProjectsPageProps {
  projects: AdminProject[];
  setProjects: React.Dispatch<React.SetStateAction<AdminProject[]>>;
  staffList: AdminStaffMember[];
  openAddOnMount?: boolean;
  onClearOpenAdd?: () => void;
  onRecordAdvancePayment?: (proj: AdminProject, advanceAmount: number) => void;
  onNotify: (msg: string) => void;
}

export const AdminProjectsPage: React.FC<AdminProjectsPageProps> = ({
  projects,
  setProjects,
  staffList,
  openAddOnMount,
  onClearOpenAdd,
  onRecordAdvancePayment,
  onNotify,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Assigned' | 'In Progress' | 'Completed' | 'On Hold'>('All');
  const [periodFilter, setPeriodFilter] = useState('This Month');
  const [currentPage, setCurrentPage] = useState(1);

  // Create & Assign Project inline form (Desktop left panel + Mobile modal)
  const [mobileCreateOpen, setMobileCreateOpen] = useState(Boolean(openAddOnMount));
  const [createForm, setCreateForm] = useState({
    title: '',
    customer: '',
    phone: '',
    budget: '',
    advance: '',
    staff: staffList[0]?.name || 'Rajesh Kumar',
    location: '',
    startDate: '',
    completionDate: '',
    description: '',
  });

  // View Details & Edit Modals
  const [viewingProject, setViewingProject] = useState<AdminProject | null>(null);
  const [editingProject, setEditingProject] = useState<AdminProject | null>(null);
  const [editForm, setEditForm] = useState({
    title: '',
    customer: '',
    phone: '',
    location: '',
    budget: '',
    quotationId: '',
    startDate: '',
    completionDate: '',
    status: 'Work in Progress' as ProjectStatus,
    progress: 50,
    staff: '',
    image: '',
  });

  React.useEffect(() => {
    if (openAddOnMount) {
      setMobileCreateOpen(true);
      onClearOpenAdd?.();
    }
  }, [openAddOnMount, onClearOpenAdd]);

  const mapToBucket = (status: ProjectStatus): 'Assigned' | 'In Progress' | 'Completed' | 'On Hold' => {
    if (status === 'Completed') return 'Completed';
    if (status === 'On Hold' || status === 'Cancelled') return 'On Hold';
    if (status === 'New Project' || status === 'Site Inspection' || status === 'Planning' || status === 'Quotation Sent' || status === 'Approved') {
      return 'Assigned';
    }
    return 'In Progress';
  };

  const counts = {
    All: projects.length,
    Assigned: projects.filter((p) => mapToBucket(p.status) === 'Assigned').length,
    'In Progress': projects.filter((p) => mapToBucket(p.status) === 'In Progress').length,
    Completed: projects.filter((p) => mapToBucket(p.status) === 'Completed').length,
    'On Hold': projects.filter((p) => mapToBucket(p.status) === 'On Hold').length,
  };

  const totalValueLakhs = (
    projects.reduce((sum, p) => sum + p.budget, 0) / 100000
  ).toFixed(1);

  const filtered = projects.filter((p) => {
    const bucket = mapToBucket(p.status);
    const matchStatus = statusFilter === 'All' || bucket === statusFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.customer.toLowerCase().includes(q) ||
      p.assignedStaff.some((s) => s.toLowerCase().includes(q));
    return matchStatus && matchSearch;
  });

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const budgetAmt = Number(createForm.budget) || 250000;
    const advanceAmt = Math.min(budgetAmt, Math.max(0, Number(createForm.advance) || 0));
    const newProj: AdminProject = {
      id: `PRJ-${1046 + projects.length}`,
      title: createForm.title.trim() || 'Luxury Bathroom Renovation',
      customer: createForm.customer.trim() || 'New Customer',
      phone: createForm.phone.trim() || '+91 98480 00000',
      location: createForm.location.trim() || 'Hyderabad',
      budget: budgetAmt,
      paidAmount: advanceAmt,
      quotationId: `QT-2026-0${95 + projects.length}`,
      startDate: createForm.startDate || '28 Dec 2026',
      completionDate: createForm.completionDate || '15 Jan 2027',
      assignedStaff: [createForm.staff],
      progress: 15,
      status: 'New Project',
      image: '/images/pkg-suite.png',
      beforeImage: '/images/gallery-3-before.png',
      afterImage: '/images/gallery-4-after.png',
      progressImages: ['/images/pkg-suite.png', '/images/gallery-4-after.png', '/images/pkg-classic.png'],
      packageUsed: 'Bathex Premium',
    };
    setProjects((prev) => [newProj, ...prev]);
    if (advanceAmt > 0) {
      onRecordAdvancePayment?.(newProj, advanceAmt);
    }
    onNotify(
      advanceAmt > 0
        ? `Created ${newProj.id} with ₹${advanceAmt.toLocaleString('en-IN')} advance recorded`
        : `Created & assigned ${newProj.id} to ${createForm.staff}`
    );
    setCreateForm({
      title: '',
      customer: '',
      phone: '',
      budget: '',
      advance: '',
      staff: staffList[0]?.name || 'Rajesh Kumar',
      location: '',
      startDate: '',
      completionDate: '',
      description: '',
    });
    setMobileCreateOpen(false);
    setCurrentPage(1);
  };

  const openEdit = (proj: AdminProject) => {
    setEditingProject(proj);
    setEditForm({
      title: proj.title,
      customer: proj.customer,
      phone: proj.phone,
      location: proj.location,
      budget: String(proj.budget),
      quotationId: proj.quotationId,
      startDate: proj.startDate,
      completionDate: proj.completionDate,
      status: proj.status,
      progress: proj.progress,
      staff: proj.assignedStaff[0] || 'Rajesh Kumar',
      image: proj.image,
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === editingProject.id
          ? {
              ...p,
              title: editForm.title,
              customer: editForm.customer,
              phone: editForm.phone,
              location: editForm.location,
              budget: Number(editForm.budget) || p.budget,
              quotationId: editForm.quotationId || p.quotationId,
              startDate: editForm.startDate || p.startDate,
              completionDate: editForm.completionDate || p.completionDate,
              status: editForm.status,
              progress: editForm.progress,
              assignedStaff: [editForm.staff],
              image: editForm.image || p.image,
            }
          : p
      )
    );
    onNotify(`Updated ${editingProject.id}`);
    setEditingProject(null);
  };

  const getStatusBadge = (status: ProjectStatus) => {
    const bucket = mapToBucket(status);
    if (bucket === 'Completed') return 'bg-emerald-50 text-emerald-700 border border-emerald-200/70';
    if (bucket === 'In Progress') return 'bg-amber-50 text-amber-700 border border-amber-200/70';
    if (bucket === 'On Hold') return 'bg-rose-50 text-rose-700 border border-rose-200/70';
    return 'bg-blue-50 text-blue-700 border border-blue-200/70';
  };

  const getStatusLabel = (status: ProjectStatus) => {
    if (status === 'Work in Progress') return 'In Progress';
    if (status === 'New Project' || status === 'Planning') return 'Assigned';
    if (status === 'Material Procurement') return 'Procurement';
    return status;
  };

  const renderCreateFormFields = () => (
    <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
      <div>
        <label className="mb-1 block font-bold text-slate-700">
          Project Title <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            required
            value={createForm.title}
            onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })}
            placeholder="Luxury Bathroom Renovation"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-bold text-slate-700">
            Customer Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              required
              value={createForm.customer}
              onChange={(e) => setCreateForm({ ...createForm, customer: e.target.value })}
              placeholder="Enter customer name"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-2.5 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block font-bold text-slate-700">
            Customer Number <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              required
              value={createForm.phone}
              onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
              placeholder="+91 Enter mobile number"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-2.5 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-bold text-slate-700">
            Project Cost (₹) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            required
            value={createForm.budget}
            onChange={(e) => setCreateForm({ ...createForm, budget: e.target.value })}
            placeholder="₹ Enter project cost"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block font-bold text-slate-700">Advance Amount (₹)</label>
          <input
            type="number"
            value={createForm.advance}
            onChange={(e) => setCreateForm({ ...createForm, advance: e.target.value })}
            placeholder="₹ Enter advance amount"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block font-bold text-slate-700">
          Assign Employee <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <UserCheck className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <select
            value={createForm.staff}
            onChange={(e) => setCreateForm({ ...createForm, staff: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 font-medium focus:border-navy focus:bg-white focus:outline-none"
          >
            {staffList.map((st) => (
              <option key={st.id} value={st.name}>
                {st.name} ({st.role})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block font-bold text-slate-700">Project Location / Address</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={createForm.location}
            onChange={(e) => setCreateForm({ ...createForm, location: e.target.value })}
            placeholder="Enter project address"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-bold text-slate-700">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="date"
              value={createForm.startDate}
              onChange={(e) => setCreateForm({ ...createForm, startDate: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-2.5 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block font-bold text-slate-700">Expected Completion</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="date"
              value={createForm.completionDate}
              onChange={(e) => setCreateForm({ ...createForm, completionDate: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-2.5 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1 block font-bold text-slate-700">Project Description / Instructions</label>
        <textarea
          rows={2}
          value={createForm.description}
          onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
          placeholder="Enter project details, requirements and instructions..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 focus:border-navy focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B38632] py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#9c7328]"
      >
        <Send className="h-3.5 w-3.5" />
        <span>Create &amp; Assign Project</span>
      </button>
    </form>
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="hidden h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-[#B38632] sm:flex">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Project Management</h1>
            <p className="text-xs text-slate-500 sm:hidden">
              Assign projects, track progress &amp; manage updates
            </p>
            <p className="hidden text-xs text-slate-500 sm:block">
              Assign projects, track progress, view updates and proofs — all in one place.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileCreateOpen(true)}
          className="hidden shrink-0 items-center gap-1.5 rounded-xl bg-[#0F1E36] px-3.5 py-2 text-xs font-bold text-white shadow-sm md:inline-flex 2xl:hidden"
        >
          <Plus className="h-4 w-4 text-[#E5B85B]" /> Create Project
        </button>
      </div>

      {/* 6 KPI Stat Cards (3x2 on mobile matching image copy 15.png, 6-col on xl desktop) */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 xl:grid-cols-6 xl:gap-2.5">
        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-10 sm:w-10 sm:rounded-xl">
            <Briefcase className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">Total</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">
              {counts.All}{' '}
              <span className="hidden text-[11px] font-bold text-emerald-600 sm:inline">↑ +12%</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 sm:h-10 sm:w-10 sm:rounded-xl">
            <UserCheck className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">Assigned</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">{counts.Assigned}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 sm:h-10 sm:w-10 sm:rounded-xl">
            <Clock className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">In Progress</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">{counts['In Progress']}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 sm:h-10 sm:w-10 sm:rounded-xl">
            <CheckCircle2 className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">Completed</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">{counts.Completed}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-500 sm:h-10 sm:w-10 sm:rounded-xl">
            <Pause className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">On Hold</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">{counts['On Hold']}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs sm:gap-3 sm:p-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-[#B38632] sm:h-10 sm:w-10 sm:rounded-xl">
            <IndianRupee className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold leading-tight tracking-tight text-slate-500 sm:text-[11px]">Project Value</p>
            <p className="text-sm font-extrabold leading-tight text-slate-900 sm:text-lg">₹{totalValueLakhs}L</p>
          </div>
        </div>
      </div>

      {/* Main Split: Left Create & Assign Form (2XL Desktop) + Right Projects & Tracking */}
      <div className="grid grid-cols-1 gap-4 2xl:grid-cols-12">
        {/* Left Form Card (2XL Desktop) */}
        <div className="hidden min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm 2xl:col-span-4 2xl:block">
          <div className="mb-3.5 flex items-center gap-2 border-b border-slate-100 pb-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#B38632] text-white">
              <Plus className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-extrabold text-slate-900">Create &amp; Assign Project</h2>
          </div>
          {renderCreateFormFields()}
        </div>

        {/* Right Projects & Tracking Card */}
        <div className="min-w-0 md:rounded-2xl md:border md:border-slate-200/80 md:bg-white md:p-4 md:shadow-sm 2xl:col-span-8">
          {/* Card Header (Desktop) */}
          <div className="hidden flex-wrap items-center justify-between gap-2 md:flex">
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
              Projects &amp; Tracking ({filtered.length})
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNotify('Exported Projects & Tracking CSV')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" /> Export
              </button>
              <select
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="This Month">This Month</option>
                <option value="Last 3 Months">Last 3 Months</option>
                <option value="All Time">All Time</option>
              </select>
            </div>
          </div>

          {/* Search + Status Pills */}
          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by project, customer or employee..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 text-xs focus:border-navy focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileCreateOpen(true)}
                className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden"
                aria-label="Filter or Create"
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {(['All', 'Assigned', 'In Progress', 'Completed', 'On Hold'] as const).map((tab) => {
                const active = statusFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setStatusFilter(tab);
                      setCurrentPage(1);
                    }}
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      active
                        ? 'bg-[#B38632] text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab} ({counts[tab]})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="mt-3 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[940px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400">
                  <th className="py-2.5 pr-2">#</th>
                  <th className="py-2.5 pr-3">Project Details</th>
                  <th className="py-2.5 pr-3">Customer</th>
                  <th className="py-2.5 pr-3">Assigned To</th>
                  <th className="py-2.5 pr-3">Progress</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 pr-3">Latest Update &amp; Proofs</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paged.map((proj, idx) => {
                  const rowNum = (currentPage - 1) * pageSize + idx + 1;
                  const thumbs = proj.progressImages.length > 0 ? proj.progressImages : [proj.image];
                  return (
                    <tr key={proj.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-2 font-semibold text-slate-400">{rowNum}</td>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="h-11 w-12 shrink-0 rounded-lg border border-slate-100 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-slate-400">{proj.id}</p>
                            <p className="truncate font-bold text-slate-900">{proj.title}</p>
                            <p className="text-[11px] font-bold text-navy">
                              ₹{proj.budget.toLocaleString('en-IN')}
                            </p>
                            <p className="text-[10px] font-semibold text-emerald-700">
                              Paid: ₹{(proj.paidAmount || 0).toLocaleString('en-IN')}{' '}
                              <span className="text-amber-700">
                                • Bal: ₹{Math.max(0, proj.budget - (proj.paidAmount || 0)).toLocaleString('en-IN')}
                              </span>
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3">
                        <p className="font-bold text-slate-800">{proj.customer}</p>
                        <p className="text-[11px] text-slate-500">{proj.phone}</p>
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3">
                        <div className="flex items-center gap-1.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F1E36] text-[10px] font-bold text-[#E5B85B]">
                            {proj.assignedStaff[0]?.charAt(0) || 'S'}
                          </span>
                          <span className="font-medium text-slate-700">{proj.assignedStaff[0]}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <div className="w-20">
                          <p className="mb-1 text-right text-[11px] font-extrabold text-slate-800">
                            {proj.progress}%
                          </p>
                          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                proj.progress === 100 ? 'bg-emerald-500' : 'bg-[#B38632]'
                              }`}
                              style={{ width: `${proj.progress}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadge(
                            proj.status
                          )}`}
                        >
                          {getStatusLabel(proj.status)}
                        </span>
                      </td>
                      <td className="px-2 py-3 align-middle">
                        <p className="mb-1 whitespace-nowrap text-[10px] text-slate-500">
                          {proj.progress === 100 ? `Completed ${proj.completionDate}` : `Updated ${proj.startDate}`}
                        </p>
                        <div className="flex items-center gap-1 whitespace-nowrap">
                          {thumbs.slice(0, 2).map((src, i) => (
                            <img
                              key={`${proj.id}-img-${i}`}
                              src={src}
                              alt="Proof"
                              onClick={() => setViewingProject(proj)}
                              className="h-7 w-7 shrink-0 cursor-pointer rounded border border-slate-200 object-cover"
                            />
                          ))}
                          <button
                            type="button"
                            onClick={() => setViewingProject(proj)}
                            className="flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded bg-slate-700 px-1.5 text-[10px] font-bold text-white"
                          >
                            +{thumbs.length}
                          </button>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-3 pl-2 text-right align-middle">
                        <div className="inline-flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setViewingProject(proj)}
                            title="View Details & Proofs"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(proj)}
                            title="Edit Project"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProjects((prev) => prev.filter((p) => p.id !== proj.id));
                              onNotify(`Deleted project ${proj.id}`);
                            }}
                            title="Delete Project"
                            className="rounded-lg border border-slate-200 p-1.5 text-rose-500 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (matching image copy 15.png) */}
          <div className="mt-3 space-y-3 md:hidden">
            {paged.map((proj) => {
              const bucket = mapToBucket(proj.status);
              const thumbs = proj.progressImages.length > 0 ? proj.progressImages : [proj.image];
              const stepIdx =
                bucket === 'Completed' ? 4 : proj.progress >= 60 ? 2 : proj.progress >= 25 ? 1 : 0;

              return (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-16 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-xs font-extrabold text-slate-900">
                          {proj.id} • {proj.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusBadge(
                            proj.status
                          )}`}
                        >
                          {getStatusLabel(proj.status)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600">
                        {proj.customer} | {proj.phone}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
                        {proj.assignedStaff[0]} | ₹{proj.budget.toLocaleString('en-IN')}
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-emerald-700">
                        Paid: ₹{(proj.paidAmount || 0).toLocaleString('en-IN')}{' '}
                        <span className="text-amber-700">
                          | Balance: ₹{Math.max(0, proj.budget - (proj.paidAmount || 0)).toLocaleString('en-IN')}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-600">Progress</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          proj.progress === 100 ? 'bg-emerald-500' : 'bg-[#B38632]'
                        }`}
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-extrabold text-slate-900">{proj.progress}%</span>
                  </div>

                  {/* 5-step Milestone Stepper */}
                  <div className="mt-3 grid grid-cols-5 gap-1 text-center text-[9px] font-semibold text-slate-500">
                    {['Assigned', 'Site Visit', 'In Progress', 'Finished', 'Completed'].map(
                      (step, i) => (
                        <div key={step} className="flex flex-col items-center gap-1">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full ${
                              i < stepIdx
                                ? 'bg-emerald-500 text-white'
                                : i === stepIdx
                                ? 'bg-amber-400 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {i <= stepIdx ? <Check className="h-2.5 w-2.5" /> : '•'}
                          </span>
                          <span className="truncate">{step}</span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Proof Thumbnails */}
                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {thumbs.slice(0, 3).map((src, i) => (
                      <img
                        key={`${proj.id}-mimg-${i}`}
                        src={src}
                        alt="Site Proof"
                        onClick={() => setViewingProject(proj)}
                        className="h-12 w-full rounded-lg object-cover"
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => setViewingProject(proj)}
                      className="flex h-12 flex-col items-center justify-center rounded-lg bg-slate-100 text-[10px] font-bold text-slate-700"
                    >
                      +{thumbs.length}
                      <span className="font-normal text-slate-500">More</span>
                    </button>
                  </div>

                  <p className="mt-2.5 text-[10px] text-slate-500">
                    Started: {proj.startDate} | Expected: {proj.completionDate}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingProject(proj)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-navy/30 py-2 text-xs font-bold text-navy"
                    >
                      <Eye className="h-3.5 w-3.5" /> View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(proj)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F1E36] py-2 text-xs font-bold text-[#E5B85B]"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Update
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProjects((prev) => prev.filter((p) => p.id !== proj.id));
                        onNotify(`Deleted project ${proj.id}`);
                      }}
                      className="rounded-xl border border-rose-200 px-2.5 py-2 text-rose-500"
                      aria-label="Delete project"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>
              Showing {filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} –{' '}
              {Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} projects
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold disabled:opacity-40"
              >
                &lt; Previous
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    currentPage === idx + 1
                      ? 'bg-[#B38632] text-white'
                      : 'border border-slate-200 text-slate-600'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold disabled:opacity-40"
              >
                Next &gt;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Create & Assign Project Modal */}
      {mobileCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">Create &amp; Assign Project</h3>
              <button type="button" onClick={() => setMobileCreateOpen(false)} className="rounded-lg p-1 text-slate-400">
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderCreateFormFields()}
          </div>
        </div>
      )}

      {/* View Project Details & Proofs Modal */}
      {viewingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-[#B38632]">{viewingProject.id}</span>
                <h3 className="text-base font-extrabold text-slate-900">{viewingProject.title}</h3>
              </div>
              <button type="button" onClick={() => setViewingProject(null)} className="rounded-lg p-1 text-slate-400">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div><p className="text-slate-400">Customer</p><p className="font-bold text-slate-900">{viewingProject.customer}</p><p>{viewingProject.phone}</p></div>
                <div><p className="text-slate-400">Budget &amp; Quote</p><p className="font-extrabold text-navy">₹{viewingProject.budget.toLocaleString('en-IN')}</p><p>{viewingProject.quotationId}</p></div>
                <div><p className="text-slate-400">Paid &amp; Balance</p><p className="font-bold text-emerald-700">Paid: ₹{(viewingProject.paidAmount || 0).toLocaleString('en-IN')}</p><p className="font-bold text-amber-700">Balance: ₹{Math.max(0, viewingProject.budget - (viewingProject.paidAmount || 0)).toLocaleString('en-IN')}</p></div>
                <div><p className="text-slate-400">Location</p><p className="font-semibold text-slate-800">{viewingProject.location}</p><p className="text-[11px] text-slate-500">Staff: {viewingProject.assignedStaff.join(', ')}</p></div>
              </div>

              <div>
                <p className="mb-2 font-bold text-slate-800">Before &amp; After / Work Progress Proofs</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  <div className="relative overflow-hidden rounded-xl border border-slate-200">
                    <img src={viewingProject.beforeImage} alt="Before" className="h-24 w-full object-cover" />
                    <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">Before</span>
                  </div>
                  <div className="relative overflow-hidden rounded-xl border border-slate-200">
                    <img src={viewingProject.afterImage} alt="After" className="h-24 w-full object-cover" />
                    <span className="absolute bottom-1 left-1 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">After</span>
                  </div>
                  {viewingProject.progressImages.map((src, i) => (
                    <img key={i} src={src} alt="Progress" className="h-24 w-full rounded-xl border border-slate-200 object-cover" />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setViewingProject(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Close</button>
              <button
                type="button"
                onClick={() => {
                  const p = viewingProject;
                  setViewingProject(null);
                  openEdit(p);
                }}
                className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white"
              >
                Edit / Update Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form onSubmit={handleSaveEdit} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">Edit {editingProject.id}</h3>
              <button type="button" onClick={() => setEditingProject(null)} className="rounded-lg p-1 text-slate-400">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Project Title</label>
                <input required value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Customer</label>
                <input required value={editForm.customer} onChange={(e) => setEditForm({ ...editForm, customer: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Location</label>
                <input required value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Budget (₹)</label>
                <input type="number" value={editForm.budget} onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Quote ID</label>
                <input value={editForm.quotationId} onChange={(e) => setEditForm({ ...editForm, quotationId: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Start Date</label>
                <input value={editForm.startDate} onChange={(e) => setEditForm({ ...editForm, startDate: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Target Date</label>
                <input value={editForm.completionDate} onChange={(e) => setEditForm({ ...editForm, completionDate: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Status</label>
                <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value as ProjectStatus })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  {ALL_PROJECT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Assigned Staff</label>
                <select value={editForm.staff} onChange={(e) => setEditForm({ ...editForm, staff: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  {staffList.map((st) => <option key={st.id} value={st.name}>{st.name}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Progress: {editForm.progress}%</label>
                <input type="range" min={0} max={100} value={editForm.progress} onChange={(e) => setEditForm({ ...editForm, progress: Number(e.target.value) })} className="w-full accent-navy" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-bold text-slate-700">Project Cover Image</label>
                <div className="flex items-center gap-3">
                  <img src={editForm.image} alt="Cover" className="h-12 w-16 rounded-lg border border-slate-200 object-cover" />
                  <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadImageToCloudinary(f, 'bathex-studio/projects'); setEditForm((prev) => ({ ...prev, image: url })); } }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0F1E36] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white" />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setEditingProject(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white">Save Changes</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
