create type public.app_role as enum ('admin', 'manager', 'employee');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- First account to sign up becomes admin
create or replace function public.handle_first_admin()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
revoke execute on function public.handle_first_admin() from public, anon, authenticated;
create trigger on_auth_user_created_admin after insert on auth.users for each row execute function public.handle_first_admin();

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_description text not null default '',
  body text not null default '',
  image_url text,
  icon text not null default 'Home',
  seo_title text,
  seo_description text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index services_sort_idx on public.services (sort_order);
create trigger services_touch before update on public.services for each row execute function public.touch_updated_at();

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  location text,
  rating integer not null default 5,
  review text not null,
  photo_url text,
  source text not null default 'manual',
  approved boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index testimonials_sort_idx on public.testimonials (sort_order);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  storage_path text,
  caption text,
  category text not null default 'Residential',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index gallery_sort_idx on public.gallery_images (sort_order);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  address text,
  service text,
  roof_type text,
  message text,
  budget text,
  status text not null default 'new',
  priority text not null default 'normal',
  notes text,
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index quote_requests_created_idx on public.quote_requests (created_at desc);

grant select on public.services, public.testimonials, public.gallery_images to anon;
grant select, insert, update, delete on public.services, public.testimonials, public.gallery_images, public.quote_requests to authenticated;
grant insert on public.quote_requests to anon;
grant all on public.services, public.testimonials, public.gallery_images, public.quote_requests to service_role;

alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.gallery_images enable row level security;
alter table public.quote_requests enable row level security;

create policy "Public read services" on public.services for select to anon using (published);
create policy "Auth read services" on public.services for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert services" on public.services for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update services" on public.services for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete services" on public.services for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Public read testimonials" on public.testimonials for select to anon using (approved);
create policy "Auth read testimonials" on public.testimonials for select to authenticated using (approved or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert testimonials" on public.testimonials for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update testimonials" on public.testimonials for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete testimonials" on public.testimonials for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Public read gallery" on public.gallery_images for select to anon using (true);
create policy "Auth read gallery" on public.gallery_images for select to authenticated using (true);
create policy "Admin insert gallery" on public.gallery_images for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update gallery" on public.gallery_images for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete gallery" on public.gallery_images for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Anyone submits quotes" on public.quote_requests for insert to anon with check (length(name) between 1 and 100 and length(email) between 3 and 255 and length(phone) between 7 and 30 and coalesce(length(message),0) <= 2000 and status = 'new' and notes is null and archived = false);
create policy "Auth submit or admin insert quotes" on public.quote_requests for insert to authenticated with check (length(name) between 1 and 100 and length(email) between 3 and 255 and length(phone) between 7 and 30 and coalesce(length(message),0) <= 2000);
create policy "Admin read quotes" on public.quote_requests for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update quotes" on public.quote_requests for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete quotes" on public.quote_requests for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

alter publication supabase_realtime add table public.quote_requests;

insert into public.services (slug, title, short_description, body, icon, featured, sort_order) values
('roof-replacement','Roof Replacement','Complete tear-off and premium installation with lifetime materials.','A full roof replacement from Texas Roofing & Construction starts with a free inspection and a transparent, written proposal. Our certified crews remove the old roof down to the deck, repair any damaged decking, install premium underlayment and ice & water shield, and finish with the shingle or metal system you choose. Most homes are completed in a single day, followed by a magnetic nail sweep and a final walk-through.','Home',true,1),
('roof-repair','Roof Repair','Fast, precise repairs that extend the life of your existing roof.','Leaks, missing shingles, flashing failures and worn pipe boots — we diagnose the true source of the problem and fix it right the first time, with photos before and after.','Wrench',true,2),
('storm-damage','Storm Damage','Rapid response after hail, wind, or hurricane events — 24/7.','Texas storms are brutal. We provide emergency tarping, document hail and wind damage for your insurance company, and restore your roof to pre-storm condition or better.','CloudLightning',true,3),
('metal-roofing','Metal Roofing','Standing seam and stone-coated steel built for Texas weather.','Metal roofs last 50+ years, reflect heat to lower cooling bills, and stand up to hail and high winds. We install standing seam, corrugated and stone-coated steel systems.','Layers',false,4),
('shingle-roofing','Shingle Roofing','Architectural, designer, and impact-rated shingle systems.','We are certified installers of top manufacturer shingle systems, including Class 4 impact-rated options that may qualify you for insurance discounts.','Hammer',false,5),
('commercial-roofing','Commercial Roofing','TPO, EPDM, and modified bitumen for offices and warehouses.','From retail centers to warehouses, we install and maintain commercial roofing systems with minimal disruption to your business.','Building2',false,6),
('roof-inspection','Roof Inspection','Comprehensive, no-obligation inspections with photo reports.','Buying, selling, or just checking after a storm? Our inspectors deliver a detailed photo report of your roof''s condition within 24 hours.','Search',false,7),
('insurance-claims','Insurance Claims','We work directly with your adjuster from start to finish.','We meet your adjuster on-site, document every bit of damage, and handle the paperwork so you get the coverage you are owed.','FileCheck',false,8),
('gutters','Gutters','Seamless aluminum and copper gutter systems installed to spec.','Seamless gutters protect your foundation, siding and landscaping. Choose from multiple colors, sizes and gutter guard options.','Droplets',false,9);

insert into public.testimonials (customer_name, location, rating, review, sort_order) values
('Jessica M.','Austin, TX',5,'From the estimate to the final walk-through, everything was flawless. The crew treated our home with such care and finished a full replacement in one day.',1),
('Marcus D.','Houston, TX',5,'After a hailstorm, they handled our insurance claim from start to finish. The new roof looks incredible and we didn''t have to lift a finger.',2),
('Priya S.','Dallas, TX',5,'Truly a premium experience. Communication was constant, the materials were top-tier, and the pricing was more than fair.',3);