create extension if not exists pgcrypto;

create type public.app_role as enum ('customer', 'admin');
create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');
create type public.order_status as enum ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text not null default '',
  price numeric(12,2) not null check (price >= 0),
  discount_price numeric(12,2) check (discount_price is null or discount_price >= 0),
  sku text unique,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  brand text,
  is_featured boolean not null default false,
  is_bestseller boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  is_primary boolean not null default false,
  display_order integer not null default 0
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  variant_name text not null,
  variant_value text not null,
  price_adjustment numeric(12,2) not null default 0,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  unique (product_id, variant_name, variant_value)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  county text not null,
  town text not null,
  street_address text not null,
  delivery_instructions text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  session_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cart_owner check (user_id is not null or session_id is not null)
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id),
  variant_id uuid references public.product_variants(id),
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (cart_id, product_id, variant_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  delivery_address text not null,
  county text not null,
  town text not null,
  subtotal numeric(12,2) not null,
  delivery_fee numeric(12,2) not null default 0,
  discount_amount numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null,
  payment_status public.payment_status not null default 'pending',
  order_status public.order_status not null default 'pending',
  payment_method text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_image text,
  unit_price numeric(12,2) not null,
  quantity integer not null check (quantity > 0),
  variant_details jsonb,
  subtotal numeric(12,2) not null
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  payment_method text not null,
  transaction_reference text unique,
  mpesa_receipt_number text,
  amount numeric(12,2) not null,
  payment_status public.payment_status not null default 'pending',
  payment_response jsonb,
  created_at timestamptz not null default now()
);

create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent','fixed')),
  discount_value numeric(12,2) not null check (discount_value >= 0),
  minimum_order_amount numeric(12,2) not null default 0,
  usage_limit integer,
  used_count integer not null default 0,
  expires_at timestamptz,
  is_active boolean not null default true
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create table public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create table public.inventory_transactions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  transaction_type text not null,
  quantity integer not null,
  previous_stock integer not null,
  new_stock integer not null,
  reason text,
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.store_settings (
  id integer primary key default 1,
  store_name text not null default 'Glow & Glam Beauty Store',
  logo_url text,
  contact_email text,
  contact_phone text,
  currency text not null default 'KES',
  delivery_fee numeric(12,2) not null default 350,
  whatsapp_number text,
  updated_at timestamptz not null default now()
);

create index on public.products(category_id);
create index on public.products(is_active, is_featured);
create index on public.products(is_active, is_bestseller);
create index on public.orders(user_id, created_at desc);
create index on public.orders(order_status, payment_status);
create index on public.order_items(order_id);
create index on public.cart_items(cart_id);
create index on public.reviews(product_id, is_approved);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), new.email, new.raw_user_meta_data->>'phone')
  on conflict (id) do update set email = excluded.email, full_name = coalesce(excluded.full_name, profiles.full_name);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger products_updated before update on public.products for each row execute function public.set_updated_at();
create trigger orders_updated before update on public.orders for each row execute function public.set_updated_at();
create trigger carts_updated before update on public.carts for each row execute function public.set_updated_at();
create trigger store_settings_updated before update on public.store_settings for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.addresses enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;
alter table public.wishlists enable row level security;
alter table public.inventory_transactions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.store_settings enable row level security;

create policy "profiles own select" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles own update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));
create policy "profiles admin update" on public.profiles for update using (public.is_admin()) with check (public.is_admin());

create policy "active categories public" on public.categories for select using (is_active or public.is_admin());
create policy "categories admin insert" on public.categories for insert with check (public.is_admin());
create policy "categories admin update" on public.categories for update using (public.is_admin()) with check (public.is_admin());
create policy "categories admin delete" on public.categories for delete using (public.is_admin());

create policy "active products public" on public.products for select using (is_active or public.is_admin());
create policy "products admin insert" on public.products for insert with check (public.is_admin());
create policy "products admin update" on public.products for update using (public.is_admin()) with check (public.is_admin());
create policy "products admin delete" on public.products for delete using (public.is_admin());

create policy "product images public" on public.product_images for select using (exists (select 1 from public.products p where p.id = product_id and (p.is_active or public.is_admin())));
create policy "product images admin" on public.product_images for all using (public.is_admin()) with check (public.is_admin());
create policy "product variants public" on public.product_variants for select using (exists (select 1 from public.products p where p.id = product_id and (p.is_active or public.is_admin())));
create policy "product variants admin" on public.product_variants for all using (public.is_admin()) with check (public.is_admin());

create policy "addresses own" on public.addresses for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "carts own" on public.carts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cart items own" on public.cart_items for all using (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid())) with check (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()));

create policy "orders own or admin" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "orders admin update" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "order items own or admin" on public.order_items for select using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));
create policy "payments own or admin" on public.payments for select using (user_id = auth.uid() or public.is_admin());

create policy "coupons public validate" on public.coupons for select using (is_active and (expires_at is null or expires_at > now()));
create policy "coupons admin manage" on public.coupons for all using (public.is_admin()) with check (public.is_admin());
create policy "approved reviews public" on public.reviews for select using (is_approved or user_id = auth.uid() or public.is_admin());
create policy "reviews own insert" on public.reviews for insert with check (user_id = auth.uid());
create policy "reviews own update" on public.reviews for update using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "reviews own delete" on public.reviews for delete using (user_id = auth.uid() or public.is_admin());
create policy "wishlists own" on public.wishlists for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "inventory admin" on public.inventory_transactions for all using (public.is_admin()) with check (public.is_admin());
create policy "newsletter public insert" on public.newsletter_subscribers for insert with check (true);
create policy "newsletter admin" on public.newsletter_subscribers for select using (public.is_admin());
create policy "store settings public" on public.store_settings for select using (true);
create policy "store settings admin" on public.store_settings for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
 ('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']),
 ('category-images','category-images',true,5242880,array['image/jpeg','image/png','image/webp']),
 ('banners','banners',true,5242880,array['image/jpeg','image/png','image/webp']),
 ('avatars','avatars',true,2097152,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "public read storefront storage" on storage.objects for select using (bucket_id in ('product-images','category-images','banners','avatars'));
create policy "admin storage write" on storage.objects for insert with check (bucket_id in ('product-images','category-images','banners') and public.is_admin());
create policy "admin storage update" on storage.objects for update using (bucket_id in ('product-images','category-images','banners') and public.is_admin()) with check (bucket_id in ('product-images','category-images','banners') and public.is_admin());
create policy "admin storage delete" on storage.objects for delete using (bucket_id in ('product-images','category-images','banners') and public.is_admin());
create policy "own avatar insert" on storage.objects for insert with check (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "own avatar update" on storage.objects for update using (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "own avatar delete" on storage.objects for delete using (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);

create or replace function public.create_order(p_customer jsonb, p_items jsonb, p_payment_method text, p_coupon_code text default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid := gen_random_uuid();
  v_subtotal numeric(12,2) := 0;
  v_delivery numeric(12,2) := 0;
  v_discount numeric(12,2) := 0;
  v_total numeric(12,2);
  v_item jsonb;
  v_product public.products%rowtype;
  v_variant public.product_variants%rowtype;
  v_unit_price numeric(12,2);
  v_quantity integer;
  v_coupon public.coupons%rowtype;
  v_order_number text;
begin
  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'Cart is empty';
  end if;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    select * into v_product from public.products where id = (v_item->>'product_id')::uuid and is_active for update;
    if not found then raise exception 'Product unavailable: %', v_item->>'product_id'; end if;

    v_quantity := least(greatest(coalesce((v_item->>'quantity')::integer, 1), 1), 99);
    v_unit_price := coalesce(v_product.discount_price, v_product.price);

    if v_item->>'variant_id' is not null then
      select * into v_variant from public.product_variants where id = (v_item->>'variant_id')::uuid and product_id = v_product.id for update;
      if not found then raise exception 'Variant unavailable'; end if;
      v_quantity := least(v_quantity, v_variant.stock_quantity);
      v_unit_price := v_unit_price + v_variant.price_adjustment;
    else
      v_quantity := least(v_quantity, v_product.stock_quantity);
    end if;
    if v_quantity < 1 then raise exception 'Out of stock: %', v_product.name; end if;
    v_subtotal := v_subtotal + (v_unit_price * v_quantity);
  end loop;

  if p_coupon_code is not null then
    select * into v_coupon from public.coupons where upper(code) = upper(p_coupon_code) and is_active
      and (expires_at is null or expires_at > now())
      and (usage_limit is null or used_count < usage_limit) for update;
    if found and v_subtotal >= v_coupon.minimum_order_amount then
      if v_coupon.discount_type = 'percent' then v_discount := round(v_subtotal * v_coupon.discount_value / 100, 2);
      else v_discount := v_coupon.discount_value; end if;
      v_discount := least(v_discount, v_subtotal);
    else
      raise exception 'Coupon is invalid';
    end if;
  end if;

  select coalesce(delivery_fee, 350) into v_delivery from public.store_settings where id = 1;
  if v_delivery is null then v_delivery := 350; end if;
  if v_subtotal >= 5000 then v_delivery := 0; end if;
  v_total := v_subtotal - v_discount + v_delivery;
  v_order_number := 'GG-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));

  insert into public.orders (
    id, order_number, user_id, customer_name, customer_email, customer_phone,
    delivery_address, county, town, subtotal, delivery_fee, discount_amount,
    total_amount, payment_status, order_status, payment_method, notes
  ) values (
    v_order_id, v_order_number, auth.uid(), p_customer->>'full_name', p_customer->>'email', p_customer->>'phone',
    p_customer->>'street_address', p_customer->>'county', p_customer->>'town', v_subtotal, v_delivery, v_discount,
    v_total, 'pending', 'pending', p_payment_method, p_customer->>'notes'
  );

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_variant := null;
    select * into v_product from public.products where id = (v_item->>'product_id')::uuid;

    v_unit_price := coalesce(v_product.discount_price, v_product.price);
    v_quantity := least(greatest(coalesce((v_item->>'quantity')::integer, 1), 1), 99);
    if v_item->>'variant_id' is not null then
      select * into v_variant from public.product_variants where id = (v_item->>'variant_id')::uuid;
      v_quantity := least(v_quantity, v_variant.stock_quantity);
      v_unit_price := v_unit_price + v_variant.price_adjustment;
    else
      v_quantity := least(v_quantity, v_product.stock_quantity);
    end if;

    insert into public.order_items (order_id, product_id, product_name, product_image, unit_price, quantity, variant_details, subtotal)
    select v_order_id, v_product.id, v_product.name,
      (select image_url from public.product_images where product_id = v_product.id order by is_primary desc, display_order asc limit 1),
      v_unit_price, v_quantity,
      case when v_variant.id is not null then jsonb_build_object('variant_name', v_variant.variant_name, 'variant_value', v_variant.variant_value) else null end,
      v_unit_price * v_quantity;
  end loop;

  insert into public.payments (order_id, user_id, payment_method, amount, payment_status)
  values (v_order_id, auth.uid(), p_payment_method, v_total, 'pending');

  if auth.uid() is not null then
    delete from public.cart_items ci using public.carts c where c.id = ci.cart_id and c.user_id = auth.uid();
  end if;

  if v_coupon.id is not null then
    update public.coupons set used_count = used_count + 1 where id = v_coupon.id;
  end if;

  return v_order_id;
end;
$$;

revoke all on function public.create_order(jsonb, jsonb, text, text) from public;
grant execute on function public.create_order(jsonb, jsonb, text, text) to authenticated, anon;

create or replace function public.confirm_paid_payment(p_transaction_reference text, p_receipt text, p_response jsonb)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare v_payment public.payments%rowtype; v_item record; v_previous integer;
begin
  select * into v_payment from public.payments where transaction_reference = p_transaction_reference or mpesa_receipt_number = p_receipt for update;
  if not found then return false; end if;
  if v_payment.payment_status = 'paid' then return true; end if;

  update public.payments set payment_status='paid', mpesa_receipt_number=p_receipt, payment_response=p_response where id=v_payment.id;
  update public.orders set payment_status='paid', order_status='paid' where id=v_payment.order_id;

  for v_item in select oi.product_id, oi.quantity, oi.variant_details from public.order_items oi where oi.order_id=v_payment.order_id
  loop
    if v_item.variant_details is not null and v_item.variant_details->>'variant_name' is not null then
      update public.product_variants set stock_quantity = stock_quantity - v_item.quantity
      where product_id=v_item.product_id
        and variant_name=v_item.variant_details->>'variant_name'
        and variant_value=v_item.variant_details->>'variant_value'
      returning stock_quantity into v_previous;
    else
      select stock_quantity into v_previous from public.products where id=v_item.product_id for update;
      update public.products set stock_quantity=stock_quantity-v_item.quantity where id=v_item.product_id;
    end if;

    if v_item.variant_details is null then
      insert into public.inventory_transactions(product_id, transaction_type, quantity, previous_stock, new_stock, reason)
      select v_item.product_id,'sale',-v_item.quantity, p.stock_quantity+v_item.quantity, p.stock_quantity, 'Confirmed payment '||coalesce(p_receipt,p_transaction_reference)
      from public.products p where p.id=v_item.product_id;
    end if;
  end loop;
  return true;
end;
$$;

revoke all on function public.confirm_paid_payment(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.confirm_paid_payment(text, text, jsonb) to service_role;
