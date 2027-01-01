import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileCheck2,
  Image as ImageIcon,
  Landmark,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  PauseCircle,
  Phone,
  Plus,
  RefreshCw,
  RotateCw,
  Search,
  Upload,
  User,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { uploadImageToCloudinary } from '../lib/cloudinary';

type ProjectStatus =
  | 'In Progress'
  | 'Completed'
  | 'Material Received'
  | 'On Hold'
  | 'Work in Progress'
  | 'Assigned'
  | 'Site Visit'
  | 'Finished';

interface StaffProject {
  id: string;
  title: string;
  location: string;
  startDate: string;
  customerName: string;
  customerPhone: string;
  status: ProjectStatus;
  progress: number;
  image: string;
  photos: string[];
  remarks: string;
}

const INITIAL_PROJECTS: StaffProject[] = [
  {
    id: 'PRJ-1024',
    title: 'Apartment Renovation',
    location: 'Kondapur, Hyderabad',
    startDate: '26 Dec 2026',
    customerName: 'Priya Sharma',
    customerPhone: '+91 9845012345',
    status: 'In Progress',
    progress: 60,
    image: '/images/pkg-suite.png',
    photos: ['/images/before-old-bath.png', '/images/prod-shower.png', '/images/prod-tiles.png'],
    remarks: 'Tile installation in progress. Expected to complete by 28 Dec.',
  },
  {
    id: 'PRJ-1021',
    title: 'New Bathroom Setup',
    location: 'Gachibowli, Hyderabad',
    startDate: '24 Dec 2026',
    customerName: 'Arjun Mehta',
    customerPhone: '+91 9886779971',
    status: 'Completed',
    progress: 100,
    image: '/images/pkg-classic.png',
    photos: ['/images/pkg-classic.png', '/images/prod-basin.png'],
    remarks: 'Final handover and deep cleaning completed.',
  },
  {
    id: 'PRJ-1018',
    title: 'Bathroom Upgrade',
    location: 'Madhapur, Hyderabad',
    startDate: '22 Dec 2026',
    customerName: 'Sneha Reddy',
    customerPhone: '+91 9110664236',
    status: 'Material Received',
    progress: 40,
    image: '/images/pkg-premium.png',
    photos: ['/images/gallery-4-after.png', '/images/service-waterproofing.png'],
    remarks: 'Sanitaryware and brushed gold fittings delivered to site.',
  },
  {
    id: 'PRJ-1015',
    title: 'Master Bath Remodel',
    location: 'Jubilee Hills, Hyderabad',
    startDate: '19 Dec 2026',
    customerName: 'Karthik Rao',
    customerPhone: '+91 9845098765',
    status: 'On Hold',
    progress: 25,
    image: '/images/gallery-2-after.png',
    photos: ['/images/gallery-6-after.png'],
    remarks: 'Awaiting client confirmation on vanity marble shade.',
  },
];

const STATUS_PROGRESS_MAP: Record<string, number> = {
  Assigned: 20,
  'Site Visit': 40,
  'Material Received': 50,
  'In Progress': 60,
  'Work in Progress': 60,
  Finished: 85,
  Completed: 100,
  'On Hold': 30,
};

interface StaffDashboardPageProps {
  onLogout: () => void;
}

export const StaffDashboardPage: React.FC<StaffDashboardPageProps> = ({
  onLogout,
}) => {
  const { showToast, navigate } = useApp();
  const [projects, setProjects] = useState<StaffProject[]>(INITIAL_PROJECTS);
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'projects' | 'update' | 'gallery' | 'profile'
  >('dashboard');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [projectSearch, setProjectSearch] = useState<string>('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Detail form state
  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) || null;
  const [editStatus, setEditStatus] = useState<ProjectStatus>('Work in Progress');
  const [editRemarks, setEditRemarks] = useState('');
  const [editPhotos, setEditPhotos] = useState<string[]>([]);

  // Staff Bank Accounts & Payment Details (Paid & Balance)
  const [bankAccounts, setBankAccounts] = useState([
    {
      id: 'BNK-1',
      holderName: 'Rajesh Kumar',
      bankName: 'HDFC Bank',
      accountNumber: 'XXXX XXXX 4821',
      ifsc: 'HDFC0001245',
      upiId: 'rajesh.k@okhdfcbank',
      isPrimary: true,
    },
  ]);
  const [bankModalOpen, setBankModalOpen] = useState(false);
  const [bankForm, setBankForm] = useState({
    holderName: 'Rajesh Kumar',
    bankName: '',
    accountNumber: '',
    ifsc: '',
    upiId: '',
  });

  const staffPayments = [
    { id: 'PAY-1', project: 'PRJ-1024 – Apartment Renovation', total: 20000, paid: 20000, date: '27 Dec 2026' },
    { id: 'PAY-2', project: 'PRJ-1021 – New Bathroom Setup', total: 15000, paid: 15000, date: '24 Dec 2026' },
    { id: 'PAY-3', project: 'PRJ-1018 – Bathroom Upgrade', total: 10000, paid: 0, date: 'Pending' },
  ];
  const totalPayable = staffPayments.reduce((s, p) => s + p.total, 0);
  const totalPaid = staffPayments.reduce((s, p) => s + p.paid, 0);
  const totalBalance = totalPayable - totalPaid;

  const handleAddBankAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankForm.bankName.trim() || !bankForm.accountNumber.trim()) return;
    setBankAccounts((prev) => [
      {
        id: `BNK-${prev.length + 1}`,
        holderName: bankForm.holderName.trim() || 'Rajesh Kumar',
        bankName: bankForm.bankName.trim(),
        accountNumber: bankForm.accountNumber.trim(),
        ifsc: bankForm.ifsc.trim().toUpperCase(),
        upiId: bankForm.upiId.trim(),
        isPrimary: prev.length === 0,
      },
      ...prev,
    ]);
    showToast(`Added ${bankForm.bankName.trim()} bank account`);
    setBankForm({ holderName: 'Rajesh Kumar', bankName: '', accountNumber: '', ifsc: '', upiId: '' });
    setBankModalOpen(false);
  };

  const openProjectDetail = (proj: StaffProject) => {
    setSelectedProjectId(proj.id);
    setEditStatus(proj.status === 'In Progress' ? 'Work in Progress' : proj.status);
    setEditRemarks(proj.remarks);
    setEditPhotos(proj.photos);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    const nextProgress = STATUS_PROGRESS_MAP[editStatus] ?? selectedProject.progress;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === selectedProject.id
          ? {
              ...p,
              status: editStatus,
              progress: nextProgress,
              remarks: editRemarks,
              photos: editPhotos,
            }
          : p
      )
    );
    showToast(`${selectedProject.id} updated to ${editStatus}`);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    showToast('Uploading photo...');
    const url = await uploadImageToCloudinary(file, 'bathex-studio/staff-progress');
    setEditPhotos((prev) => [...prev, url]);
    showToast('Photo uploaded');
  };

  const statusBadgeClass = (status: string) => {
    if (status === 'Completed') return 'bg-emerald-100 text-emerald-800';
    if (status === 'Material Received') return 'bg-sky-100 text-sky-800';
    if (status === 'On Hold') return 'bg-rose-100 text-rose-700';
    return 'bg-amber-100 text-amber-800';
  };

  const filteredProjects = projects.filter((p) => {
    const matchStatus =
      statusFilter === 'All'
        ? true
        : statusFilter === 'In Progress'
        ? p.status === 'In Progress' || p.status === 'Work in Progress'
        : p.status === statusFilter;
    const q = projectSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.customerName.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const progressSteps = [
    { label: 'Assigned', icon: Check },
    { label: 'Site Visit', icon: Check },
    { label: 'Work in Progress', icon: Wrench },
    { label: 'Finished', icon: Check },
    { label: 'Completed', icon: FileCheck2 },
  ];

  const activeStepIdx =
    editStatus === 'Completed'
      ? 4
      : editStatus === 'Finished'
      ? 3
      : editStatus === 'In Progress' || editStatus === 'Work in Progress'
      ? 2
      : editStatus === 'Site Visit' || editStatus === 'Material Received'
      ? 1
      : 0;

  return (
    <div className="min-h-screen bg-cream pb-24 md:pb-8">
      {/* Top Navy Staff Header */}
      <header className="sticky top-0 z-40 bg-navy px-2.5 py-2 text-white shadow-md sm:px-6 sm:py-2.5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
            {selectedProject ? (
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Back to dashboard"
                className="shrink-0 rounded-lg p-1 text-white hover:bg-white/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open staff menu"
                className="shrink-0 rounded-lg p-1 text-white hover:bg-white/10"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            <div className="min-w-0 origin-left scale-[0.82] sm:scale-100">
              <BrandLogo dark compact />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => showToast('2 new site visit notifications')}
              aria-label="Notifications"
              className="relative rounded-full p-1.5 text-white hover:bg-white/10"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedProjectId(null);
                setActiveTab('profile');
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold bg-gold-soft text-xs font-bold text-navy"
            >
              RK
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Staff Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col justify-between bg-navy p-5 text-white shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="min-w-0 flex-1 origin-left scale-[0.9]">
                  <BrandLogo dark compact />
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="shrink-0 rounded-lg p-1.5 text-white/80 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setSelectedProjectId(null);
                    setActiveTab('dashboard');
                  }}
                  className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    activeTab === 'dashboard' && !selectedProject
                      ? 'gold-gradient font-bold text-navy'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  Staff Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setSelectedProjectId(null);
                    setActiveTab('projects');
                  }}
                  className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    activeTab === 'projects' && !selectedProject
                      ? 'gold-gradient font-bold text-navy'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  My Assigned Projects
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openProjectDetail(projects[0]);
                  }}
                  className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    selectedProject
                      ? 'gold-gradient font-bold text-navy'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  Update Progress
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setSelectedProjectId(null);
                    setActiveTab('gallery');
                  }}
                  className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    activeTab === 'gallery' && !selectedProject
                      ? 'gold-gradient font-bold text-navy'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  Site Gallery
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setSelectedProjectId(null);
                    setActiveTab('profile');
                  }}
                  className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    activeTab === 'profile' && !selectedProject
                      ? 'gold-gradient font-bold text-navy'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  My Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('home');
                  }}
                  className="block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  Public Website (Home)
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onLogout();
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-rose-400/50 bg-rose-500/10 py-2.5 text-sm font-bold text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-3 pt-5 sm:px-6 sm:pt-6">
        {selectedProject ? (
          /* ================= PROJECT DETAILS VIEW ================= */
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-navy sm:text-2xl">
                  Project Details
                </h1>
                <p className="text-xs font-medium text-gray-500">
                  {selectedProject.id}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${statusBadgeClass(
                  editStatus
                )}`}
              >
                {editStatus}
              </span>
            </div>

            {/* Project Summary Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm sm:p-5">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20"
                />
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-navy sm:text-base">
                    {selectedProject.title}
                  </h2>
                  <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="truncate">{selectedProject.location}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>Start: {selectedProject.startDate}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs font-medium text-navy">
                    <User className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>Customer: {selectedProject.customerName}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={`tel:${selectedProject.customerPhone.replace(/\s+/g, '')}`}
                  aria-label="Call Customer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-gold-soft text-gold-dark"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={`https://wa.me/${selectedProject.customerPhone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp Customer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Project Progress Stepper */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-navy sm:text-base">
                  Project Process
                </h3>
                <span className="text-xs font-bold text-navy">
                  {STATUS_PROGRESS_MAP[editStatus] ?? selectedProject.progress}%
                  Completed
                </span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  style={{
                    width: `${
                      STATUS_PROGRESS_MAP[editStatus] ?? selectedProject.progress
                    }%`,
                  }}
                  className="gold-gradient h-full rounded-full transition-all duration-300"
                />
              </div>

              <div className="mt-4 grid grid-cols-5 gap-1 text-center">
                {progressSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const done = idx <= activeStepIdx;
                  const current = idx === activeStepIdx;
                  return (
                    <div key={step.label} className="flex flex-col items-center">
                      <div
                        className={`flex items-center justify-center rounded-full transition ${
                          current
                            ? 'gold-gradient h-9 w-9 text-navy shadow-gold'
                            : done
                            ? 'h-7 w-7 bg-gold-dark text-white'
                            : 'h-7 w-7 border border-gray-300 bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={`mt-1.5 text-[10px] leading-tight ${
                          current
                            ? 'font-bold text-navy'
                            : done
                            ? 'font-semibold text-gray-700'
                            : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Update Status & Photos Form */}
            <form
              onSubmit={handleUpdateProject}
              className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div>
                <label className="mb-1.5 block text-xs font-bold text-navy">
                  Update Project Status *
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as ProjectStatus)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-navy focus:border-gold focus:outline-none"
                >
                  <option value="Assigned">Assigned</option>
                  <option value="Site Visit">Site Visit</option>
                  <option value="Material Received">Material Received</option>
                  <option value="Work in Progress">Work in Progress</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Finished">Finished</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-navy">
                  Add Project Photos
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {editPhotos.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square overflow-hidden rounded-xl border border-gray-200"
                    >
                      <img
                        src={src}
                        alt="Site progress"
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditPhotos((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-navy/80 text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-gold bg-gold-soft/40 p-2 text-center text-[10px] font-semibold text-navy hover:bg-gold-soft">
                    <Upload className="h-5 w-5 text-gold-dark" />
                    <span className="mt-1 leading-tight">Upload Photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-navy">
                  Work Update / Remarks *
                </label>
                <textarea
                  required
                  maxLength={250}
                  rows={3}
                  value={editRemarks}
                  onChange={(e) => setEditRemarks(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 p-3 text-sm text-navy focus:border-gold focus:outline-none"
                />
                <div className="mt-1 text-right text-[11px] text-gray-400">
                  {editRemarks.length}/250
                </div>
              </div>

              <button
                type="submit"
                className="gold-gradient gold-gradient-hover flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-navy shadow-gold transition"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Update Status</span>
              </button>
            </form>
          </div>
        ) : activeTab === 'projects' ? (
          /* ================= DEDICATED PROJECTS TAB ================= */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-navy sm:text-2xl">
                  All Assigned Projects
                </h1>
                <p className="text-xs text-gray-500">
                  Search, track progress, and update any assigned site
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold-light">
                {filteredProjects.length} Projects
              </span>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Search by PRJ ID, project, customer, or location..."
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-xs text-navy shadow-sm focus:border-gold focus:outline-none sm:text-sm"
              />
            </div>

            {/* Filter Pills */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {[
                { id: 'All', label: 'All (12)' },
                { id: 'In Progress', label: 'In Progress (5)' },
                { id: 'Completed', label: 'Completed (6)' },
                { id: 'On Hold', label: 'On Hold (1)' },
              ].map((f) => {
                const active = statusFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-navy bg-navy text-white'
                        : 'border-gray-200 bg-white text-navy hover:border-gold'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Expanded Project Cards with Progress Bar & Quick Contact */}
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => openProjectDetail(proj)}
                  className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-gold hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gold-dark">
                          {proj.id}
                        </div>
                        <div className="truncate text-sm font-bold text-navy">
                          {proj.title}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500">
                          <MapPin className="h-3 w-3 shrink-0 text-gold-dark" />
                          <span className="truncate">{proj.location}</span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-navy">
                          <User className="h-3 w-3 shrink-0 text-gold-dark" />
                          <span>{proj.customerName}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusBadgeClass(
                        proj.status
                      )}`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                      <span>Completion Progress</span>
                      <span className="text-navy">{proj.progress}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                      <div
                        style={{ width: `${proj.progress}%` }}
                        className="gold-gradient h-full rounded-full"
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-gray-500">
                      <Clock className="h-3 w-3 text-gold-dark" />
                      <span>Start: {proj.startDate}</span>
                    </div>
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={`tel:${proj.customerPhone.replace(/\s+/g, '')}`}
                        aria-label="Call Customer"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 bg-gold-soft text-gold-dark"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={`https://wa.me/${proj.customerPhone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="WhatsApp Customer"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'gallery' ? (
          /* ================= STAFF SITE PHOTO GALLERY TAB ================= */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-navy sm:text-2xl">
                  Project Site Gallery
                </h1>
                <p className="text-xs text-gray-500">
                  Photos uploaded across your assigned renovation sites
                </p>
              </div>
              <button
                type="button"
                onClick={() => openProjectDetail(projects[0])}
                className="gold-gradient shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold text-navy shadow-sm"
              >
                + Add Photo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {projects.flatMap((proj) =>
                proj.photos.map((photo, pIdx) => (
                  <button
                    key={`${proj.id}-${pIdx}`}
                    type="button"
                    onClick={() => openProjectDetail(proj)}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition hover:border-gold hover:shadow-card"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={photo}
                        alt={proj.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-bold ${statusBadgeClass(
                          proj.status
                        )}`}
                      >
                        {proj.status}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="text-xs font-bold text-navy">{proj.id}</div>
                      <div className="truncate text-[11px] text-gray-500">
                        {proj.title}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        ) : activeTab === 'profile' ? (
          /* ================= PROFILE, PAYMENTS & BANK TAB ================= */
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-navy text-xl font-bold text-gold-light">
                  RK
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy">Rajesh Kumar</h2>
                  <p className="text-xs font-medium text-gray-500">
                    Field Technician • Staff ID: BTX-STF-042
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs sm:text-sm text-navy">
                <div>
                  <span className="text-gray-500">Region:</span>{' '}
                  <strong>Hyderabad &amp; Bengaluru</strong>
                </div>
                <div>
                  <span className="text-gray-500">Assigned Projects:</span>{' '}
                  <strong>{projects.length} Active</strong>
                </div>
              </div>
            </div>

            {/* Payment Details (Paid & Balance) */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-gold-dark" />
                  <h3 className="text-base font-bold text-navy">Payment Details</h3>
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-gold-dark">
                  Balance: ₹{totalBalance.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <p className="text-[10px] font-semibold text-gray-500">Total Amount</p>
                  <p className="text-sm font-extrabold text-navy">₹{totalPayable.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-2.5">
                  <p className="text-[10px] font-semibold text-emerald-700">Paid</p>
                  <p className="text-sm font-extrabold text-emerald-700">₹{totalPaid.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-2.5">
                  <p className="text-[10px] font-semibold text-amber-700">Balance</p>
                  <p className="text-sm font-extrabold text-amber-700">₹{totalBalance.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="mt-3 divide-y divide-gray-100 rounded-xl border border-gray-100">
                {staffPayments.map((pay) => {
                  const balance = pay.total - pay.paid;
                  return (
                    <div key={pay.id} className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                      <div>
                        <p className="font-bold text-navy">{pay.project}</p>
                        <p className="text-[11px] text-gray-500">
                          Total: ₹{pay.total.toLocaleString('en-IN')} • {pay.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-emerald-700">Paid: ₹{pay.paid.toLocaleString('en-IN')}</p>
                        <p className={`text-[11px] font-bold ${balance > 0 ? 'text-amber-700' : 'text-gray-400'}`}>
                          Balance: ₹{balance.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bank Accounts Section */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Landmark className="h-5 w-5 text-navy" />
                  <h3 className="text-base font-bold text-navy">Bank Accounts</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBankModalOpen(true)}
                  className="gold-gradient inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-navy shadow-xs"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Bank Account
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {bankAccounts.map((acc) => (
                  <div key={acc.id} className="rounded-xl border border-gray-200 bg-slate-50/60 p-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-extrabold text-navy">{acc.bankName}</p>
                      {acc.isPrimary && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-gray-700">
                      {acc.holderName} • A/C: <span className="font-bold text-navy">{acc.accountNumber}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                      IFSC: {acc.ifsc} {acc.upiId ? `• UPI: ${acc.upiId}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onLogout}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50 py-2.5 text-sm font-bold text-rose-700"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="flex-1 rounded-xl bg-navy py-2.5 text-sm font-bold text-white"
              >
                Main Website
              </button>
            </div>
          </div>
        ) : (
          /* ================= STAFF DASHBOARD VIEW ================= */
          <div className="space-y-5">
            {/* Greeting Banner */}
            <div className="relative flex min-h-[122px] items-center overflow-hidden rounded-2xl bg-navy px-5 py-6 text-white shadow-card sm:min-h-[145px] sm:p-7">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[62%] sm:w-[52%]">
                <img
                  src="/images/pkg-classic.png"
                  alt=""
                  className="h-full w-full object-cover object-[70%_45%] opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 via-30% to-transparent" />
              </div>
              <div className="relative z-10 pr-2">
                <h1 className="text-lg font-bold leading-snug sm:text-2xl">
                  Hello, Rajesh 👋
                </h1>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  Field Technician
                </p>
              </div>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gold-dark shadow-sm">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-navy">12</div>
                  <div className="text-[11px] font-medium text-gray-600">
                    Assigned Projects
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                  <RotateCw className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-navy">5</div>
                  <div className="text-[11px] font-medium text-gray-600">
                    In Progress
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-navy">6</div>
                  <div className="text-[11px] font-medium text-gray-600">
                    Completed
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-navy">1</div>
                  <div className="text-[11px] font-medium text-gray-600">
                    On Hold
                  </div>
                </div>
              </div>
            </div>

            {/* Payment & Bank Account Summary Card */}
            <div className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-gold-dark" />
                  <h2 className="text-sm font-bold text-navy">Payment &amp; Bank Details</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBankModalOpen(true)}
                    className="rounded-lg border border-gold/50 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-navy hover:bg-amber-100"
                  >
                    + Add Bank Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="text-[11px] font-bold text-gold-dark hover:underline"
                  >
                    View Details →
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-50 p-2">
                  <p className="text-[10px] font-semibold text-gray-500">Total Payable</p>
                  <p className="text-sm font-extrabold text-navy">₹{totalPayable.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-2">
                  <p className="text-[10px] font-semibold text-emerald-700">Paid</p>
                  <p className="text-sm font-extrabold text-emerald-700">₹{totalPaid.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-2">
                  <p className="text-[10px] font-semibold text-amber-700">Balance</p>
                  <p className="text-sm font-extrabold text-amber-700">₹{totalBalance.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            {/* My Assigned Projects */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-navy">
                  My Assigned Projects
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="text-xs font-bold text-gold-dark hover:underline"
                >
                  View All →
                </button>
              </div>

              {/* Filter Pills */}
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                {[
                  { id: 'All', label: 'All (12)' },
                  { id: 'In Progress', label: 'In Progress (5)' },
                  { id: 'Completed', label: 'Completed (6)' },
                  { id: 'On Hold', label: 'On Hold (1)' },
                ].map((f) => {
                  const active = statusFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStatusFilter(f.id)}
                      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                        active
                          ? 'bg-navy text-white border-navy'
                          : 'border-gray-200 bg-white text-navy hover:border-gold'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {/* Project Cards */}
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => openProjectDetail(proj)}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-sm transition hover:border-gold hover:shadow-card"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-navy">
                          {proj.id}
                        </div>
                        <div className="truncate text-sm font-bold text-navy">
                          {proj.title}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500">
                          <MapPin className="h-3 w-3 shrink-0 text-gold-dark" />
                          <span className="truncate">{proj.location}</span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500">
                          <Clock className="h-3 w-3 shrink-0 text-gold-dark" />
                          <span>Start: {proj.startDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusBadgeClass(
                          proj.status
                        )}`}
                      >
                        {proj.status}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add Bank Account Modal */}
      {bankModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-xs">
          <form onSubmit={handleAddBankAccount} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-bold text-navy">Add Bank Account</h3>
              <button type="button" onClick={() => setBankModalOpen(false)} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-navy">Account Holder Name</label>
                <input required value={bankForm.holderName} onChange={(e) => setBankForm({ ...bankForm, holderName: e.target.value })} className="w-full rounded-xl border border-gray-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-navy">Bank Name</label>
                <input required value={bankForm.bankName} onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })} placeholder="e.g. SBI / ICICI / HDFC Bank" className="w-full rounded-xl border border-gray-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-navy">Account Number</label>
                <input required value={bankForm.accountNumber} onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })} placeholder="Enter account number" className="w-full rounded-xl border border-gray-200 px-3 py-2" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-navy">IFSC Code</label>
                <input required value={bankForm.ifsc} onChange={(e) => setBankForm({ ...bankForm, ifsc: e.target.value })} placeholder="e.g. HDFC0001245" className="w-full rounded-xl border border-gray-200 px-3 py-2 uppercase" />
              </div>
              <div>
                <label className="mb-1 block font-bold text-navy">UPI ID (Optional)</label>
                <input value={bankForm.upiId} onChange={(e) => setBankForm({ ...bankForm, upiId: e.target.value })} placeholder="e.g. name@okaxis" className="w-full rounded-xl border border-gray-200 px-3 py-2" />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setBankModalOpen(false)} className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600">Cancel</button>
              <button type="submit" className="gold-gradient rounded-xl px-4 py-2 text-xs font-bold text-navy shadow-sm">Save Bank Account</button>
            </div>
          </form>
        </div>
      )}

      {/* Fixed Bottom Navigation Bar (Mobile only; Desktop uses sidebar menu) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold/25 bg-navy px-2 py-1.5 text-white shadow-[0_-4px_20px_rgba(0,0,0,0.2)] md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => {
              setSelectedProjectId(null);
              setActiveTab('dashboard');
            }}
            className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'dashboard' && !selectedProject
                ? 'text-gold'
                : 'text-white/75'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedProjectId(null);
              setActiveTab('projects');
            }}
            className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'projects' && !selectedProject
                ? 'text-gold'
                : 'text-white/75'
            }`}
          >
            <ClipboardList className="h-5 w-5" />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={() => openProjectDetail(projects[0])}
            className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-gold"
          >
            <span className="gold-gradient flex h-7 w-7 items-center justify-center rounded-md text-navy shadow">
              <Plus className="h-4 w-4" />
            </span>
            <span>Update</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedProjectId(null);
              setActiveTab('gallery');
            }}
            className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'gallery' && !selectedProject
                ? 'text-gold'
                : 'text-white/75'
            }`}
          >
            <ImageIcon className="h-5 w-5" />
            <span>Gallery</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedProjectId(null);
              setActiveTab('profile');
            }}
            className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'profile' ? 'text-gold' : 'text-white/75'
            }`}
          >
            <User className="h-5 w-5" />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
