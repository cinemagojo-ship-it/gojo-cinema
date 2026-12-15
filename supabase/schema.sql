-- Optional Supabase SQL Schema for GOJO CINEMA
-- Run this in your Supabase SQL Editor when connecting Supabase in .env.local

create table if not exists public.booking_enquiries (
  id uuid primary key,
  reference_code text not null,
  full_name text not null,
  mobile_number text not null,
  email_address text,
  experience text not null,
  preferred_date date not null,
  preferred_time text not null,
  number_of_guests integer not null check (number_of_guests > 0),
  special_requirements text default '',
  status text not null default 'New' check (status in ('New', 'Contacted', 'Confirmed', 'Completed', 'Cancelled')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_booking_enquiries_date on public.booking_enquiries (preferred_date);
create index if not exists idx_booking_enquiries_experience on public.booking_enquiries (experience);
create index if not exists idx_booking_enquiries_status on public.booking_enquiries (status);
