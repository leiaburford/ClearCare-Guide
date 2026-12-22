create table if not exists communities (
  id serial primary key,
  slug text not null unique,
  name text not null,
  city text not null,
  city_slug text not null,
  state text not null,
  state_code text not null,
  state_slug text not null,
  zip text not null,
  address text not null,
  care_types text[] not null,
  price_min integer not null,
  price_max integer not null,
  room_types text[] not null,
  amenities text[] not null,
  phone text not null,
  website text not null,
  description text not null,
  verified boolean not null default false,
  featured boolean not null default false,
  sponsor boolean not null default false,
  tier text not null default 'none',
  is_sample boolean not null default true,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists communities_state_slug_idx on communities (state_slug);
create index if not exists communities_city_slug_idx on communities (state_slug, city_slug);
create index if not exists communities_published_idx on communities (published);

create table if not exists leads (
  id serial primary key,
  community_id integer references communities(id),
  community_slug text not null,
  community_name text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  preferred_date text,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);

create table if not exists listing_orders (
  id serial primary key,
  community_slug text,
  community_name text not null,
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  city text,
  state_code text,
  tier text not null,
  amount_cents integer not null,
  status text not null,
  mode text not null,
  stripe_session_id text,
  created_at timestamptz not null default now()
);

create table if not exists app_runtime (
  key text primary key,
  value text not null
);
