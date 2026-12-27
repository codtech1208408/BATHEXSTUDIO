import React, { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  Coins,
  Layers,
  Package,
  Plus,
  ShoppingCart,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AdminEnquiry,
  AdminModuleId,
  AdminOrder,
  AdminPackage,
  AdminProduct,
  AdminProject,
  PROJECT_DONUT_DATA,
  REVENUE_CHART_SERIES,
} from './adminData';

interface AdminDashboardViewProps {
  orders: AdminOrder[];
  projects: AdminProject[];
  enquiries: AdminEnquiry[];
  products: AdminProduct[];
  packages: AdminPackage[];
  onNavigateModule: (module: AdminModuleId) => void;
  onQuickAction: (action: 'add-product' | 'create-package' | 'add-project' | 'add-staff') => void;
}

const DATE_RANGES = [
  'Dec 1, 2026 - Dec 27, 2026',
  'Nov 1, 2026 - Nov 30, 2026',
  'Last 90 Days (Oct - Dec)',
  'Full Year 2026',
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  orders,
  projects,
  enquiries,
  products,
  packages,
  onNavigateModule,
  onQuickAction,
}) => {
  const [dateRange, setDateRange] = useState(DATE_RANGES[0]);
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [chartPeriod, setChartPeriod] = useState<'Monthly' | 'Quarterly' | 'Yearly'>('Monthly');
  const [hoveredIdx, setHoveredIdx] = useState<number>(5);

  const series = REVENUE_CHART_SERIES[chartPeriod];
  const activePoint = series[Math.min(hoveredIdx, series.length - 1)] || series[series.length - 1];

  const getOrderStatusBadge = (status: AdminOrder['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/70';
      case 'In Progress':
        return 'bg-blue-50 text-blue-700 border border-blue-200/70';
      case 'Confirmed':
        return 'bg-amber-50 text-amber-700 border border-amber-200/70';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border border-rose-200/70';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const getProjectStatusBadge = (status: AdminProject['status']) => {
    if (status === 'Completed') return 'bg-emerald-50 text-emerald-700';
    if (status === 'Work in Progress') return 'bg-blue-50 text-blue-700';
    if (status === 'Planning') return 'bg-amber-50 text-amber-700';
    if (status === 'On Hold') return 'bg-rose-50 text-rose-700';
    return 'bg-slate-100 text-slate-700';
  };

  const getEnquiryBadge = (status: AdminEnquiry['status']) => {
    if (status === 'New') return 'bg-emerald-50 text-emerald-700';
    if (status === 'Follow-up') return 'bg-amber-50 text-amber-700';
    if (status === 'Contacted') return 'bg-blue-50 text-blue-700';
    if (status === 'Converted') return 'bg-purple-50 text-purple-700';
    return 'bg-slate-100 text-slate-700';
  };

  // Build SVG Donut arcs
  const totalDonut = PROJECT_DONUT_DATA.reduce((sum, item) => sum + item.count, 0);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  // Chart scaling
  const maxVal = chartPeriod === 'Quarterly' ? 75 : 40;
  const yTicks =
    chartPeriod === 'Quarterly'
      ? ['₹75L', '₹60L', '₹45L', '₹30L', '₹15L', '0']
      : ['₹40L', '₹32L', '₹24L', '₹16L', '₹8L', '0'];

  const chartWidth = 480;
  const chartHeight = 160;
  const barWidth = 34;

  return (
    <div className="space-y-5">
      {/* Greeting + Date Range Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Welcome Back, Admin 👋
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Here&apos;s what&apos;s happening at Bathex Studio today.
          </p>
        </div>

        <div className="relative self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setDateMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
          >
            <Calendar className="h-4 w-4 text-slate-500" />
            <span>{dateRange}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          </button>
          {dateMenuOpen && (
            <div className="absolute right-0 z-30 mt-1.5 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
              {DATE_RANGES.map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => {
                    setDateRange(range);
                    setDateMenuOpen(false);
                  }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                    dateRange === range
                      ? 'bg-navy text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 6 KPI Cards Row */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {/* Card 1: Highlighted Dark Navy */}
        <div className="rounded-2xl bg-[#0F1E36] p-4 text-white shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5B85B]">
              <Coins className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-300">Total Revenue</p>
              <p className="mt-0.5 text-lg font-extrabold tracking-tight sm:text-xl">₹28,75,000</p>
              <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                <ArrowUpRight className="h-3 w-3" /> +18.4%{' '}
                <span className="font-normal text-slate-300">vs last month</span>
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Total Orders */}
        <div className="rounded-2xl border border-rose-100 bg-[#FDF2F4] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-500 shadow-xs">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">Total Orders</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">346</p>
              <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ +12.6%
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Total Projects */}
        <div className="rounded-2xl border border-blue-100 bg-[#EFF6FF] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
              <Briefcase className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">Total Projects</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">124</p>
              <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ +22.1%
              </span>
            </div>
          </div>
        </div>

        {/* Card 4: Total Customers */}
        <div className="rounded-2xl border border-emerald-100 bg-[#ECFDF5] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-xs">
              <Users className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">Total Customers</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">892</p>
              <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ +9.8%
              </span>
            </div>
          </div>
        </div>

        {/* Card 5: Total Products */}
        <div className="rounded-2xl border border-amber-100 bg-[#FEFCE8] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-600 shadow-xs">
              <Package className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">Total Products</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">256</p>
              <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ +15.2%
              </span>
            </div>
          </div>
        </div>

        {/* Card 6: Active Packages */}
        <div className="rounded-2xl border border-indigo-100 bg-[#F5F3FF] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-xs">
              <Layers className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">Active Packages</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">18</p>
              <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ +5.6%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Revenue Overview + Project Status + Quick Actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Revenue Overview Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">Revenue Overview</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#13294B]" /> Revenue
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#D4A24C]" /> Orders
                </span>
              </div>
              <div className="relative">
                <select
                  aria-label="Chart Period"
                  value={chartPeriod}
                  onChange={(e) => {
                    setChartPeriod(e.target.value as 'Monthly' | 'Quarterly' | 'Yearly');
                    setHoveredIdx(0);
                  }}
                  className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-1 pl-2.5 pr-7 text-xs font-semibold text-slate-700 focus:border-navy focus:outline-none"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              </div>
            </div>
          </div>

          <div className="relative mt-4">
            {/* Hover Tooltip */}
            <div className="mb-2 flex justify-end">
              <div className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] shadow-md">
                <p className="font-bold text-slate-800">
                  {activePoint.label} {chartPeriod === 'Yearly' ? '' : '2026'}
                </p>
                <p className="text-slate-600">
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#13294B]" />
                  Revenue: <span className="font-bold text-slate-900">{activePoint.displayRev}</span>
                </p>
                <p className="text-slate-600">
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#D4A24C]" />
                  Orders: <span className="font-bold text-slate-900">{activePoint.orders}</span>
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              {/* Y-Axis Labels */}
              <div className="flex flex-col justify-between pb-6 text-[10px] font-medium text-slate-400">
                {yTicks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {/* SVG Chart */}
              <div className="min-w-0 flex-1 overflow-x-auto">
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 28}`} className="h-44 w-full">
                  {[0, 1, 2, 3, 4, 5].map((lineIdx) => {
                    const y = (lineIdx / 5) * chartHeight;
                    return (
                      <line
                        key={lineIdx}
                        x1={0}
                        y1={y}
                        x2={chartWidth}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="3 3"
                        strokeWidth={1}
                      />
                    );
                  })}

                  {/* Bars */}
                  {series.map((pt, idx) => {
                    const stepX = chartWidth / series.length;
                    const cx = stepX * idx + stepX / 2;
                    const barH = Math.max(8, (pt.revenue / maxVal) * chartHeight);
                    const y = chartHeight - barH;
                    const isActive = idx === hoveredIdx;
                    return (
                      <g
                        key={pt.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                      >
                        <rect
                          x={cx - barWidth / 2}
                          y={y}
                          width={barWidth}
                          height={barH}
                          rx={6}
                          fill={isActive ? '#0F1E36' : '#1B3358'}
                          opacity={isActive ? 1 : 0.88}
                        />
                        <text
                          x={cx}
                          y={chartHeight + 18}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight={isActive ? '700' : '500'}
                          fill={isActive ? '#0F1E36' : '#64748B'}
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Gold Orders Trend Line */}
                  <polyline
                    fill="none"
                    stroke="#D4A24C"
                    strokeWidth={2.5}
                    points={series
                      .map((pt, idx) => {
                        const stepX = chartWidth / series.length;
                        const cx = stepX * idx + stepX / 2;
                        const y = chartHeight - (pt.revenue / maxVal) * chartHeight - 4;
                        return `${cx},${Math.max(8, y)}`;
                      })
                      .join(' ')}
                  />
                  {series.map((pt, idx) => {
                    const stepX = chartWidth / series.length;
                    const cx = stepX * idx + stepX / 2;
                    const y = Math.max(8, chartHeight - (pt.revenue / maxVal) * chartHeight - 4);
                    return (
                      <circle
                        key={`dot-${pt.label}`}
                        cx={cx}
                        cy={y}
                        r={idx === hoveredIdx ? 5 : 3.5}
                        fill="#FFFFFF"
                        stroke="#D4A24C"
                        strokeWidth={2.5}
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Project Status Donut Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-4">
          <h2 className="text-base font-bold text-slate-900">Project Status</h2>
          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 130 130" className="h-full w-full -rotate-90">
                {PROJECT_DONUT_DATA.map((item) => {
                  const segLength = (item.count / totalDonut) * circumference;
                  const dashArray = `${segLength} ${circumference - segLength}`;
                  const dashOffset = -accumulatedOffset;
                  accumulatedOffset += segLength;
                  return (
                    <circle
                      key={item.label}
                      cx="65"
                      cy="65"
                      r={radius}
                      fill="transparent"
                      stroke={item.color}
                      strokeWidth="18"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-extrabold text-slate-900">{totalDonut}</span>
                <span className="text-[11px] font-medium text-slate-500">Projects</span>
              </div>
            </div>

            <div className="w-full space-y-2 text-xs">
              {PROJECT_DONUT_DATA.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-slate-700">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  <div className="shrink-0 font-bold text-slate-900">
                    {item.count}{' '}
                    <span className="font-normal text-slate-400">({item.percent})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-3">
          <h2 className="text-base font-bold text-slate-900">Quick Actions</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onQuickAction('add-product')}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-navy/30 hover:bg-slate-100"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy shadow-xs">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold text-slate-800">Add Product</span>
            </button>

            <button
              type="button"
              onClick={() => onQuickAction('create-package')}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-navy/30 hover:bg-slate-100"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy shadow-xs">
                <Layers className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold text-slate-800">Create Package</span>
            </button>

            <button
              type="button"
              onClick={() => onQuickAction('add-project')}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-navy/30 hover:bg-slate-100"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600 shadow-xs">
                <Briefcase className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold text-slate-800">Add Project</span>
            </button>

            <button
              type="button"
              onClick={() => onQuickAction('add-staff')}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-navy/30 hover:bg-slate-100"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600 shadow-xs">
                <UserPlus className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold text-slate-800">Add Staff</span>
            </button>
          </div>
        </div>
      </div>

      {/* Second Row: Recent Orders + Recent Projects + Enquiries & Leads */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Orders</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('orders')}
              className="text-xs font-semibold text-slate-600 hover:text-navy"
            >
              View All →
            </button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400">
                  <th className="py-2 pr-2">Order ID</th>
                  <th className="py-2 pr-2">Customer</th>
                  <th className="py-2 pr-2">Type</th>
                  <th className="py-2 pr-2">Amount</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(0, 5).map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pr-2 font-bold text-slate-800">{ord.id}</td>
                    <td className="py-2.5 pr-2 font-medium text-slate-700">{ord.customer}</td>
                    <td className="py-2.5 pr-2 text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        {ord.type === 'Products' ? (
                          <Package className="h-3.5 w-3.5 text-slate-400" />
                        ) : (
                          <Layers className="h-3.5 w-3.5 text-amber-500" />
                        )}
                        {ord.type}
                      </span>
                    </td>
                    <td className="py-2.5 pr-2 font-bold text-slate-900">
                      ₹{ord.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getOrderStatusBadge(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Projects</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('projects')}
              className="text-xs font-semibold text-slate-600 hover:text-navy"
            >
              View All →
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {projects.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                onClick={() => onNavigateModule('projects')}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 p-2.5 transition hover:border-slate-200 hover:bg-slate-50/70"
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-12 w-16 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900">{proj.title}</p>
                  <p className="truncate text-[11px] text-slate-500">
                    {proj.id} • {proj.location}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          proj.progress === 100
                            ? 'bg-emerald-500'
                            : proj.progress >= 60
                            ? 'bg-blue-600'
                            : 'bg-amber-500'
                        }`}
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700">{proj.progress}%</span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${getProjectStatusBadge(
                        proj.status
                      )}`}
                    >
                      {proj.status === 'Work in Progress' ? 'In Progress' : proj.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiries & Leads */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Enquiries &amp; Leads</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('enquiries')}
              className="text-xs font-semibold text-slate-600 hover:text-navy"
            >
              View All →
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {enquiries.slice(0, 3).map((enq, i) => {
              const avatarColors = [
                'bg-emerald-100 text-emerald-700',
                'bg-amber-100 text-amber-700',
                'bg-blue-100 text-blue-700',
              ];
              return (
                <div
                  key={enq.id}
                  onClick={() => onNavigateModule('enquiries')}
                  className="flex cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-slate-100 p-2.5 transition hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        avatarColors[i % avatarColors.length]
                      }`}
                    >
                      {enq.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">{enq.name}</p>
                      <p className="truncate text-[11px] text-slate-500">{enq.subject}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[10px] text-slate-400">{enq.timeAgo}</p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${getEnquiryBadge(
                        enq.status
                      )}`}
                    >
                      {enq.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Popular Products + Top Packages */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Popular Products */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Popular Products</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('products')}
              className="text-xs font-semibold text-slate-600 hover:text-navy"
            >
              View All →
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {products.slice(0, 4).map((prod) => (
              <div
                key={prod.id}
                onClick={() => onNavigateModule('products')}
                className="group cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 p-2.5 transition hover:border-slate-300"
              >
                <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-contain transition group-hover:scale-105"
                  />
                  <span className="absolute right-1.5 top-1.5 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    -{prod.discountPercent}%
                  </span>
                </div>
                <p className="mt-2 truncate text-xs font-bold text-slate-800">{prod.name}</p>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="text-xs font-extrabold text-rose-600">
                    ₹{prod.offerPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 line-through">
                    ₹{prod.regularPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Packages */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Top Packages</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('packages')}
              className="text-xs font-semibold text-slate-600 hover:text-navy"
            >
              View All →
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {packages.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => onNavigateModule('packages')}
                className="group cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 transition hover:border-slate-300"
              >
                <div className="h-24 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="truncate text-xs font-bold text-slate-800">{pkg.name}</p>
                  <p className="mt-1 text-sm font-extrabold text-navy">
                    ₹{pkg.discountPrice.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
