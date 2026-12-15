insert into public.store_settings (id, store_name, currency, delivery_fee, whatsapp_number)
values (1, 'Glow & Glam Beauty Store', 'KES', 350, '')
on conflict (id) do nothing;

insert into public.categories (name, slug, description, is_active) values
('Skincare','skincare','Daily skincare for radiant, healthy-looking skin.',true),
('Makeup','makeup','Color and complexion essentials for every look.',true),
('Haircare','haircare','Nourishing care for soft, strong hair.',true),
('Body Care','body-care','Luxurious care for your everyday ritual.',true),
('Fragrances','fragrances','Modern scents for memorable moments.',true),
('Beauty Accessories','beauty-accessories','Useful accessories for an effortless routine.',true),
('Nail Products','nail-products','Polish and care essentials for polished nails.',true),
('Beauty Tools','beauty-tools','Tools for precise application.',true)
on conflict (slug) do nothing;

insert into public.products (category_id, name, slug, description, price, discount_price, sku, stock_quantity, brand, is_featured, is_bestseller, is_active)
select c.id, p.name, p.slug, p.description, p.price, p.discount_price, p.sku, p.stock_quantity, 'Glow & Glam', p.is_featured, p.is_bestseller, true
from (values
('makeup','Velvet Skin Tint','velvet-skin-tint','A breathable second-skin tint with buildable coverage.',2900,2450,'GG-MK-001',42,true,true),
('skincare','Cloud Glass Serum','cloud-glass-serum','A deeply hydrating serum for luminous, bouncy skin.',3200,null,'GG-SK-001',28,true,false),
('makeup','Rosewater Lip Oil','rosewater-lip-oil','A nourishing lip oil with a soft glass finish.',2100,1850,'GG-MK-002',55,false,true),
('haircare','Silk Ritual Shampoo','silk-ritual-shampoo','A gentle cleansing shampoo that leaves hair silky and soft.',2750,null,'GG-HC-001',36,true,true)
) as p(category_slug,name,slug,description,price,discount_price,sku,stock_quantity,is_featured,is_bestseller)
join public.categories c on c.slug=p.category_slug
on conflict (slug) do nothing;
