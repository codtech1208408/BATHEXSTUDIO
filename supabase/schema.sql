-- Bathex Studio Supabase Schema
-- Run this in your Supabase Dashboard -> SQL Editor

create table if not exists public.orders (
  order_number text primary key,
  order_date text,
  status text not null default 'Confirmed',
  items jsonb not null default '[]'::jsonb,
  subtotal numeric not null default 0,
  gst_total numeric not null default 0,
  delivery_charge numeric not null default 0,
  discount numeric not null default 0,
  total numeric not null default 0,
  customer_name text not null,
  mobile text not null,
  email text,
  shipping_address text,
  payment_method text,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id text primary key,
  full_name text not null,
  mobile text not null,
  whatsapp text,
  email text,
  property_location text,
  address text,
  bathroom_type text default 'Existing Bathroom',
  length text,
  width text,
  package_id text default 'premium',
  visit_date text,
  visit_time text,
  requirements text,
  status text not null default 'Scheduled',
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id text primary key,
  title text not null,
  customer_name text not null,
  location text,
  package_name text,
  budget numeric not null default 0,
  paid_amount numeric not null default 0,
  quote_amount numeric not null default 0,
  status text not null default 'New Project',
  progress integer not null default 0,
  start_date text,
  target_date text,
  assigned_staff text,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.project_payments (
  id text primary key,
  project_id text,
  customer_name text not null,
  amount numeric not null default 0,
  payment_type text,
  payment_method text,
  notes text,
  receipt_number text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text,
  brand text,
  price numeric not null default 0,
  original_price numeric not null default 0,
  discount_percent numeric not null default 0,
  gst_percent numeric not null default 18,
  in_stock boolean not null default true,
  image_url text,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.product_categories (
  id text primary key,
  name text not null,
  description text,
  image_url text,
  item_count integer not null default 0,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists public.packages (
  id text primary key,
  name text not null,
  price_per_sqft numeric not null default 0,
  tagline text,
  badge text,
  image_url text,
  timeline text,
  highlights jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id text primary key,
  name text not null,
  phone text,
  email text,
  location text,
  enquiry_type text,
  budget text,
  status text not null default 'New',
  assigned_to text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.staff_members (
  id text primary key,
  staff_code text,
  name text not null,
  role text,
  department text,
  phone text,
  email text,
  region text,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_projects (
  id text primary key,
  title text not null,
  location text,
  category text,
  image_url text,
  before_image_url text,
  area_sqft text,
  package_used text,
  duration text,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security & open policies for client app
alter table public.orders enable row level security;
alter table public.bookings enable row level security;
alter table public.projects enable row level security;
alter table public.project_payments enable row level security;
alter table public.products enable row level security;
alter table public.product_categories enable row level security;
alter table public.packages enable row level security;
alter table public.enquiries enable row level security;
alter table public.staff_members enable row level security;
alter table public.gallery_projects enable row level security;
alter table public.site_settings enable row level security;

create policy "Allow all on orders" on public.orders for all using (true) with check (true);
create policy "Allow all on bookings" on public.bookings for all using (true) with check (true);
create policy "Allow all on projects" on public.projects for all using (true) with check (true);
create policy "Allow all on project_payments" on public.project_payments for all using (true) with check (true);
create policy "Allow all on products" on public.products for all using (true) with check (true);
create policy "Allow all on product_categories" on public.product_categories for all using (true) with check (true);
create policy "Allow all on packages" on public.packages for all using (true) with check (true);
create policy "Allow all on enquiries" on public.enquiries for all using (true) with check (true);
create policy "Allow all on staff_members" on public.staff_members for all using (true) with check (true);
create policy "Allow all on gallery_projects" on public.gallery_projects for all using (true) with check (true);
create policy "Allow all on site_settings" on public.site_settings for all using (true) with check (true);

grant usage on schema public to anon, authenticated;
grant all on all tables in schema public to anon, authenticated;
grant all on all sequences in schema public to anon, authenticated;
