import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  Boxes,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  FolderKanban,
  Globe,
  Headphones,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  Percent,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  User,
  UserCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { AdminDashboardView } from '../admin/AdminDashboardView';
import { AdminProjectsPage } from '../admin/AdminProjectsPage';
import {
  CategoriesModule,
  OrdersModule,
  PackagesModule,
  ProductsModule,
  ServicesModule,
} from '../admin/AdminModulesA';
import {
  CustomersModule,
  EnquiriesModule,
  InventoryModule,
  PaymentsModule,
  QuotationsModule,
  StaffModule,
} from '../admin/AdminModulesB';
import {
  GalleryModule,
  LocationsModule,
  NotificationsModule,
  OffersModule,
  ReportsModule,
  SettingsModule,
  SupportModule,
  TestimonialsModule,
  WebsiteContentModule,
} from '../admin/AdminModulesC';
import {
  AdminCategory,
  AdminCustomPackageReq,
  AdminCustomer,
  AdminEnquiry,
  AdminGalleryItem,
  AdminInventoryItem,
  AdminLocation,
  AdminModuleId,
  AdminNotification,
  AdminOffer,
  AdminOrder,
  AdminPackage,
  AdminPayment,
  AdminProduct,
  AdminProject,
  AdminQuotation,
  AdminService,
  AdminStaffMember,
  AdminSupplier,
  AdminSupportTicket,
  AdminTestimonial,
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_ENQUIRIES,
  INITIAL_ADMIN_ORDERS,
  INITIAL_ADMIN_PACKAGES,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_PROJECTS,
  INITIAL_ADMIN_SERVICES,
  INITIAL_ADMIN_STAFF,
  INITIAL_CUSTOM_PACKAGE_REQS,
  INITIAL_GALLERY,
  INITIAL_INVENTORY,
  INITIAL_LOCATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OFFERS,
  INITIAL_PAYMENTS,
  INITIAL_QUOTATIONS,
  INITIAL_SUPPLIERS,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_TESTIMONIALS,
} from '../admin/adminData';
import { useApp } from '../context/AppContext';

export const AdminPanelPage: React.FC<{ onLogout?: () => void }> = ({ onLogout }) => {
  const { navigate, showToast } = useApp();

  const [activeModule, setActiveModule] = useState<AdminModuleId>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    website: false,
    reports: false,
    settings: false,
  });

  // Quick action trigger flags
  const [quickAddTarget, setQuickAddTarget] = useState<
    'add-product' | 'create-package' | 'add-project' | 'add-staff' | null
  >(null);

  // Stateful Admin Data
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ADMIN_ORDERS);
  const [projects, setProjects] = useState<AdminProject[]>(INITIAL_ADMIN_PROJECTS);
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_ADMIN_PRODUCTS);
  const [categories, setCategories] = useState<AdminCategory[]>(INITIAL_ADMIN_CATEGORIES);
  const [packages, setPackages] = useState<AdminPackage[]>(INITIAL_ADMIN_PACKAGES);
  const [customRequests, setCustomRequests] = useState<AdminCustomPackageReq[]>(
    INITIAL_CUSTOM_PACKAGE_REQS
  );
  const [services, setServices] = useState<AdminService[]>(INITIAL_ADMIN_SERVICES);
  const [customers, setCustomers] = useState<AdminCustomer[]>(INITIAL_ADMIN_CUSTOMERS);
  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>(INITIAL_ADMIN_ENQUIRIES);
  const [staffList, setStaffList] = useState<AdminStaffMember[]>(INITIAL_ADMIN_STAFF);
  const [inventory, setInventory] = useState<AdminInventoryItem[]>(INITIAL_INVENTORY);
  const [suppliers] = useState<AdminSupplier[]>(INITIAL_SUPPLIERS);
  const [payments, setPayments] = useState<AdminPayment[]>(INITIAL_PAYMENTS);
  const [quotations, setQuotations] = useState<AdminQuotation[]>(INITIAL_QUOTATIONS);
  const [offers, setOffers] = useState<AdminOffer[]>(INITIAL_OFFERS);
  const [gallery, setGallery] = useState<AdminGalleryItem[]>(INITIAL_GALLERY);
  const [reviews, setReviews] = useState<AdminTestimonial[]>(INITIAL_TESTIMONIALS);
  const [tickets, setTickets] = useState<AdminSupportTicket[]>(INITIAL_SUPPORT_TICKETS);
  const [notifications, setNotifications] = useState<AdminNotification[]>(INITIAL_NOTIFICATIONS);
  const [locations, setLocations] = useState<AdminLocation[]>(INITIAL_LOCATIONS);

  const selectModule = (id: AdminModuleId) => {
    setActiveModule(id);
    setMobileMenuOpen(false);
  };

  const handleQuickAction = (
    action: 'add-product' | 'create-package' | 'add-project' | 'add-staff'
  ) => {
    setQuickAddTarget(action);
    if (action === 'add-product') setActiveModule('products');
    if (action === 'create-package') setActiveModule('packages');
    if (action === 'add-project') setActiveModule('projects');
    if (action === 'add-staff') setActiveModule('staff');
  };

  const handleConvertEnquiry = (enq: AdminEnquiry) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === enq.id ? { ...e, status: 'Converted' } : e))
    );
    const newCust: AdminCustomer = {
      id: `CUST-${105 + customers.length}`,
      name: enq.name,
      phone: enq.phone,
      email: enq.email,
      city: enq.location.split(',').pop()?.trim() || 'Hyderabad',
      totalOrders: 0,
      totalProjects: 1,
      totalSpent: 0,
      lastActive: 'Today',
      notes: enq.notes,
      orderHistory: [],
      projectHistory: [`Converted from ${enq.id}`],
      paymentHistory: [],
      enquiryHistory: [`${enq.id} - ${enq.subject}`],
    };
    setCustomers((prev) => [newCust, ...prev]);
    showToast(`Converted ${enq.name} into Customer & Project lead`);
  };

  const primaryMenu: {
    id: AdminModuleId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'orders', label: 'Orders & Bookings', icon: <ShoppingBag className="h-4 w-4" />, badge: 24 },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="h-4 w-4" />, badge: 12 },
    { id: 'products', label: 'Products', icon: <Package className="h-4 w-4" /> },
    { id: 'categories', label: 'Product Categories', icon: <Tag className="h-4 w-4" /> },
    { id: 'packages', label: 'Packages', icon: <Layers className="h-4 w-4" /> },
    { id: 'services', label: 'Services', icon: <Wrench className="h-4 w-4" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="h-4 w-4" /> },
    { id: 'enquiries', label: 'Enquiries & Leads', icon: <Sparkles className="h-4 w-4" />, badge: 8 },
    { id: 'staff', label: 'Staff Management', icon: <UserCheck className="h-4 w-4" /> },
    { id: 'inventory', label: 'Inventory & Stock', icon: <Boxes className="h-4 w-4" /> },
    { id: 'payments', label: 'Payments & Transactions', icon: <CreditCard className="h-4 w-4" /> },
    { id: 'quotations', label: 'Quotations & Invoices', icon: <FileText className="h-4 w-4" /> },
    { id: 'offers', label: 'Offers & Coupons', icon: <Percent className="h-4 w-4" /> },
    { id: 'gallery', label: 'Gallery & Portfolio', icon: <ImageIcon className="h-4 w-4" /> },
  ];

  const groupedMenus: {
    key: string;
    label: string;
    icon: React.ReactNode;
    items: { id: AdminModuleId; label: string; icon: React.ReactNode }[];
  }[] = [
    {
      key: 'website',
      label: 'Website Management',
      icon: <Globe className="h-4 w-4" />,
      items: [
        { id: 'website-content', label: 'Website Content', icon: <FolderKanban className="h-3.5 w-3.5" /> },
        { id: 'testimonials', label: 'Testimonials & Reviews', icon: <Star className="h-3.5 w-3.5" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell className="h-3.5 w-3.5" /> },
      ],
    },
    {
      key: 'reports',
      label: 'Reports & Analytics',
      icon: <BarChart3 className="h-4 w-4" />,
      items: [
        { id: 'reports', label: 'Business Analytics', icon: <BarChart3 className="h-3.5 w-3.5" /> },
        { id: 'locations', label: 'Locations & Areas', icon: <MapPin className="h-3.5 w-3.5" /> },
      ],
    },
    {
      key: 'settings',
      label: 'Settings',
      icon: <Settings className="h-4 w-4" />,
      items: [
        { id: 'support', label: 'Customer Support', icon: <MessageSquare className="h-3.5 w-3.5" /> },
        { id: 'settings', label: 'Admin & Security', icon: <Settings className="h-3.5 w-3.5" /> },
      ],
    },
  ];

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#0C182D] text-slate-300">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-2 py-3.5">
        <div className="min-w-0 flex-1">
          <div className="origin-left scale-[0.9] sm:scale-[0.94]">
            <BrandLogo dark compact />
          </div>
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Scrollable Navigation (scrollbar hidden) */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {primaryMenu.map((item) => {
          const active = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectModule(item.id)}
              title={sidebarCollapsed && !isMobile ? item.label : undefined}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                active
                  ? 'bg-white/12 font-bold text-white shadow-xs ring-1 ring-white/10'
                  : 'text-slate-300 hover:bg-white/6 hover:text-white'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className={active ? 'text-[#E5B85B]' : 'text-slate-400'}>{item.icon}</span>
                {(!sidebarCollapsed || isMobile) && <span className="truncate">{item.label}</span>}
              </span>
              {(!sidebarCollapsed || isMobile) && item.badge !== undefined && (
                <span className="ml-2 rounded-full bg-[#E5B85B] px-2 py-0.5 text-[10px] font-extrabold text-[#0C182D]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Expandable Groups */}
        <div className="pt-1 space-y-1">
          {groupedMenus.map((grp) => {
            const isOpen = openGroups[grp.key];
            const hasActiveChild = grp.items.some((i) => i.id === activeModule);
            return (
              <div key={grp.key}>
                <button
                  type="button"
                  onClick={() =>
                    sidebarCollapsed && !isMobile
                      ? selectModule(grp.items[0].id)
                      : setOpenGroups((prev) => ({ ...prev, [grp.key]: !prev[grp.key] }))
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                    hasActiveChild
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className={hasActiveChild ? 'text-[#E5B85B]' : 'text-slate-400'}>
                      {grp.icon}
                    </span>
                    {(!sidebarCollapsed || isMobile) && <span className="truncate">{grp.label}</span>}
                  </span>
                  {(!sidebarCollapsed || isMobile) && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>
                {isOpen && (!sidebarCollapsed || isMobile) && (
                  <div className="mt-1 space-y-0.5 pl-6">
                    {grp.items.map((sub) => {
                      const subActive = activeModule === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => selectModule(sub.id)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                            subActive
                              ? 'bg-white/12 font-bold text-[#E5B85B]'
                              : 'text-slate-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {sub.icon}
                          <span className="truncate">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Bottom Need Help Card */}
      {/* Bottom Need Help + Sign Out */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="space-y-2 p-3">
          <button
            type="button"
            onClick={() => selectModule('support')}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/6 p-3 text-left transition hover:bg-white/10"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-[#E5B85B]">
                <Headphones className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Need Help?</p>
                <p className="text-[10px] text-slate-400">Contact Support</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => {
              showToast('Signed out of Admin Panel');
              if (onLogout) onLogout();
              else navigate('home');
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/10 py-2 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = globalSearch.toLowerCase().trim();
    if (!q) return;
    if (q.includes('ord') || q.includes('order')) selectModule('orders');
    else if (q.includes('prj') || q.includes('proj')) selectModule('projects');
    else if (q.includes('prod') || q.includes('basin') || q.includes('shower')) selectModule('products');
    else if (q.includes('pkg') || q.includes('pack')) selectModule('packages');
    else if (q.includes('cust')) selectModule('customers');
    else if (q.includes('staff')) selectModule('staff');
    else if (q.includes('enq') || q.includes('lead')) selectModule('enquiries');
    else showToast(`Searching "${globalSearch}" across Bathex Studio Admin`);
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-[#F4F6FA] text-slate-900">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          sidebarCollapsed ? 'w-20' : 'w-72'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar (Dark Navy with Bathex Studio logo on mobile matching image copy 15.png; White Search bar on desktop) */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#0C182D] bg-[#0C182D] px-2.5 py-2.5 text-white lg:border-slate-200/80 lg:bg-white lg:px-6 lg:py-3 lg:text-slate-900">
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="rounded-xl p-1 text-white hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="-ml-1 origin-left scale-[0.76] sm:scale-[0.85] lg:hidden">
              <BrandLogo dark compact />
            </div>

            <form onSubmit={handleGlobalSearchSubmit} className="relative hidden w-full max-w-md lg:block">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search for projects, orders, customers..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-10 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:border-navy focus:bg-white focus:outline-none"
              />
            </form>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl p-2 text-white hover:bg-white/10 lg:text-slate-600 lg:hover:bg-slate-100"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-[#0C182D] lg:ring-white" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 z-40 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-extrabold text-slate-900">Recent Alerts</span>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        selectModule('notifications');
                      }}
                      className="text-[11px] font-bold text-navy hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-xl bg-slate-50 p-2"><p className="font-bold">New Lead: Ajay Sharma</p><p className="text-[11px] text-slate-500">Bathroom renovation enquiry • 2m ago</p></div>
                    <div className="rounded-xl bg-slate-50 p-2"><p className="font-bold">Low Stock: Smart LED Mirror</p><p className="text-[11px] text-slate-500">Only 6 units remaining</p></div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => selectModule('support')}
              className="hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100 sm:inline-flex"
              aria-label="Support"
            >
              <HelpCircle className="h-5 w-5" />
            </button>

            {/* Admin Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 hover:bg-slate-50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1E36] text-xs font-extrabold text-white">
                  B
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-extrabold leading-tight text-slate-900">Admin</p>
                  <p className="text-[11px] leading-tight text-slate-500">Super Admin</p>
                </div>
                <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 z-40 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 text-xs shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      selectModule('settings');
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Admin Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('staff');
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Open Staff Portal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('home');
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left font-semibold text-navy hover:bg-slate-100"
                  >
                    View Public Website →
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      showToast('Signed out of Admin Panel');
                      if (onLogout) onLogout();
                      else navigate('home');
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Active Module Viewport */}
        <main className="flex-1 p-4 pb-24 sm:p-6 lg:pb-6">
          {activeModule === 'dashboard' && (
            <AdminDashboardView
              orders={orders}
              projects={projects}
              enquiries={enquiries}
              products={products}
              packages={packages}
              onNavigateModule={selectModule}
              onQuickAction={handleQuickAction}
            />
          )}
          {activeModule === 'orders' && (
            <OrdersModule orders={orders} setOrders={setOrders} staffList={staffList} onNotify={showToast} />
          )}
          {activeModule === 'projects' && (
            <AdminProjectsPage
              projects={projects}
              setProjects={setProjects}
              staffList={staffList}
              openAddOnMount={quickAddTarget === 'add-project'}
              onClearOpenAdd={() => setQuickAddTarget(null)}
              onRecordAdvancePayment={(proj, adv) => {
                setPayments((prev) => [
                  {
                    id: `PAY-${8841 + prev.length}`,
                    orderOrProjectId: proj.id,
                    customer: proj.customer,
                    amount: adv,
                    type: 'Advance',
                    method: 'UPI',
                    status: 'Received',
                    date: '30 Dec 2026',
                  },
                  ...prev,
                ]);
              }}
              onNotify={showToast}
            />
          )}
          {activeModule === 'products' && (
            <ProductsModule
              products={products}
              setProducts={setProducts}
              openAddOnMount={quickAddTarget === 'add-product'}
              onClearOpenAdd={() => setQuickAddTarget(null)}
              onNotify={showToast}
            />
          )}
          {activeModule === 'categories' && (
            <CategoriesModule categories={categories} setCategories={setCategories} onNotify={showToast} />
          )}
          {activeModule === 'packages' && (
            <PackagesModule
              packages={packages}
              setPackages={setPackages}
              customRequests={customRequests}
              setCustomRequests={setCustomRequests}
              openAddOnMount={quickAddTarget === 'create-package'}
              onClearOpenAdd={() => setQuickAddTarget(null)}
              onNotify={showToast}
            />
          )}
          {activeModule === 'services' && (
            <ServicesModule services={services} setServices={setServices} onNotify={showToast} />
          )}
          {activeModule === 'customers' && (
            <CustomersModule
              customers={customers}
              setCustomers={setCustomers}
              projects={projects}
              onNotify={showToast}
            />
          )}
          {activeModule === 'enquiries' && (
            <EnquiriesModule
              enquiries={enquiries}
              setEnquiries={setEnquiries}
              staffList={staffList}
              onConvertToCustomer={handleConvertEnquiry}
              onNotify={showToast}
            />
          )}
          {activeModule === 'staff' && (
            <StaffModule
              staffList={staffList}
              setStaffList={setStaffList}
              projects={projects}
              openAddOnMount={quickAddTarget === 'add-staff'}
              onClearOpenAdd={() => setQuickAddTarget(null)}
              onNotify={showToast}
            />
          )}
          {activeModule === 'inventory' && (
            <InventoryModule
              inventory={inventory}
              setInventory={setInventory}
              suppliers={suppliers}
              onNotify={showToast}
            />
          )}
          {activeModule === 'payments' && (
            <PaymentsModule
              payments={payments}
              setPayments={setPayments}
              projects={projects}
              setProjects={setProjects}
              onNotify={showToast}
            />
          )}
          {activeModule === 'quotations' && (
            <QuotationsModule quotations={quotations} setQuotations={setQuotations} onNotify={showToast} />
          )}
          {activeModule === 'offers' && (
            <OffersModule offers={offers} setOffers={setOffers} onNotify={showToast} />
          )}
          {activeModule === 'gallery' && (
            <GalleryModule gallery={gallery} setGallery={setGallery} onNotify={showToast} />
          )}
          {activeModule === 'testimonials' && (
            <TestimonialsModule reviews={reviews} setReviews={setReviews} onNotify={showToast} />
          )}
          {activeModule === 'support' && (
            <SupportModule tickets={tickets} setTickets={setTickets} onNotify={showToast} />
          )}
          {activeModule === 'notifications' && (
            <NotificationsModule
              notifications={notifications}
              setNotifications={setNotifications}
              onNotify={showToast}
            />
          )}
          {activeModule === 'website-content' && <WebsiteContentModule onNotify={showToast} />}
          {activeModule === 'reports' && <ReportsModule onNotify={showToast} />}
          {activeModule === 'locations' && (
            <LocationsModule locations={locations} setLocations={setLocations} onNotify={showToast} />
          )}
          {activeModule === 'settings' && <SettingsModule onNotify={showToast} />}
        </main>

        {/* Mobile Bottom Navigation Bar (matching image copy 15.png) */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,30,54,0.08)] lg:hidden">
          <div className="mx-auto grid max-w-md grid-cols-5 items-end">
            <button
              type="button"
              onClick={() => selectModule('dashboard')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
                activeModule === 'dashboard' ? 'text-navy' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => selectModule('staff')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
                activeModule === 'staff' ? 'text-navy' : 'text-slate-400'
              }`}
            >
              <Users className="h-5 w-5" />
              <span>Staff</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickAction('add-project')}
              className="flex flex-col items-center gap-0.5"
            >
              <span className="-mt-5 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#B38632] text-white shadow-lg">
                <Plus className="h-5 w-5" />
              </span>
              <span className="whitespace-nowrap rounded-md bg-amber-50 px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#B38632]">
                Create Project
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectModule('reports')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
                activeModule === 'reports' ? 'text-navy' : 'text-slate-400'
              }`}
            >
              <BarChart3 className="h-5 w-5" />
              <span>Reports</span>
            </button>

            <button
              type="button"
              onClick={() => selectModule('settings')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
                activeModule === 'settings' ? 'text-navy' : 'text-slate-400'
              }`}
            >
              <User className="h-5 w-5" />
              <span>Profile</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};
