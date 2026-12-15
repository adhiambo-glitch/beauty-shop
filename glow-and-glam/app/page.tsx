"use client";
import { useEffect, useState } from "react";
import { Heart, Search, ShoppingBag, UserRound, Menu, X, ArrowRight, Star, Mail } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type StoreProduct = { id:string; name:string; slug:string; price:number; discount_price:number|null; is_featured:boolean; is_bestseller:boolean; categories?:{name:string}|null; product_images?:{image_url:string}[] };
type StoreCategory = { id:string; name:string; slug:string; image_url:string|null };

export default function Home(){
 const [menuOpen,setMenuOpen]=useState(false); const [cartCount,setCartCount]=useState(0); const [wish,setWish]=useState<string[]>([]);
 const [products,setProducts]=useState<StoreProduct[]>([]); const [categories,setCategories]=useState<StoreCategory[]>([]);
 const toggleWish=async(id:string)=>{
  setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
  try { const supabase=createSupabaseBrowserClient(); const {data:{user}}=await supabase.auth.getUser(); if(!user)return; await supabase.from("wishlists").upsert({user_id:user.id,product_id:id},{onConflict:"user_id,product_id"}); } catch {}
 };
 const addToCart=async(productId:string)=>{
  try {
   const supabase=createSupabaseBrowserClient(); const {data:{user}}=await supabase.auth.getUser();
   if(!user){setCartCount(c=>c+1);return;}
   let {data:cart}=await supabase.from("carts").select("id").eq("user_id",user.id).maybeSingle();
   if(!cart){const created=await supabase.from("carts").insert({user_id:user.id}).select("id").single();cart=created.data;}
   if(cart){await supabase.from("cart_items").upsert({cart_id:cart.id,product_id:productId,quantity:1},{onConflict:"cart_id,product_id,variant_id"});setCartCount(c=>c+1);}
  } catch {}
 };

 useEffect(()=>{
  let active=true;
  async function load(){
   try {
    const supabase=createSupabaseBrowserClient();
    const [productsResponse,categoriesResponse]=await Promise.all([
     supabase.from("products").select("id,name,slug,price,discount_price,is_featured,is_bestseller,category_id,product_images(image_url)").eq("is_active",true).eq("is_featured",true).limit(8),
     supabase.from("categories").select("id,name,slug,image_url").eq("is_active",true).limit(8)
    ]);
    if(!active)return;
    if(!productsResponse.error)setProducts((productsResponse.data||[]) as unknown as StoreProduct[]);
    if(!categoriesResponse.error)setCategories((categoriesResponse.data||[]) as unknown as StoreCategory[]);
   } catch {}
  }
  load();
  return ()=>{active=false};
 },[]);
 return <main>
  <div className="announcement">Complimentary delivery across Nairobi on orders over KES 5,000 <span>Shop now →</span></div>
  <header className="header">
   <button className="icon-button menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen?<X/>:<Menu/>}</button>
   <a className="brand" href="#"><span>GLOW <i>&amp;</i> GLAM</span><small>BEAUTY STORE</small></a>
   <nav className={menuOpen?"nav open":"nav"}><a href="#shop">Shop</a><a href="#categories">Categories</a><a href="#bestsellers">Bestsellers</a><a href="#journal">Journal</a></nav>
   <div className="header-actions"><button className="icon-button"><Search/></button><button className="icon-button account"><UserRound/></button><button className="bag-button"><ShoppingBag/><b>{cartCount}</b></button></div>
  </header>
  <section className="hero">
   <div className="hero-copy"><p className="eyebrow">THE NEW BEAUTY EDIT</p><h1>Made for your<br/><em>radiant rituals.</em></h1><p className="hero-text">Discover considered skincare, expressive makeup and everyday essentials curated to help you feel beautifully yourself.</p><a className="primary-button" href="#shop">Shop the collection <ArrowRight/></a></div>
   <div className="hero-images"><img className="hero-main" src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1100&q=90" alt="Luxury beauty products"/><div className="hero-badge"><span>01</span><b>Curated<br/>with care</b></div></div>
  </section>
  <section className="category-section" id="categories"><div className="section-heading"><div><p className="eyebrow">DISCOVER</p><h2>Beauty, beautifully sorted.</h2></div><a href="#shop">View all categories <ArrowRight/></a></div><div className="category-grid">{categories.map(c=><a className="category-card" href="#shop" key={c.id}><img src={c.image_url||""} alt={c.name}/><span>{c.name}</span><b><ArrowRight/></b></a>)}</div></section>
  <section className="shop-section" id="shop"><div className="section-heading"><div><p className="eyebrow">THE BEAUTY SHELF</p><h2 id="bestsellers">Bestsellers</h2></div><div className="tabs"><button className="active">All</button><button>Skincare</button><button>Makeup</button><button>Haircare</button></div></div><div className="product-grid">{products.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.product_images?.[0]?.image_url||""} alt={p.name}/><span className="badge">{p.is_bestseller?"Bestseller":"Featured"}</span><button className={wish.includes(p.id)?"wish active":"wish"} onClick={()=>toggleWish(p.id)}><Heart/></button></div><p className="product-category">Beauty essential</p><h3>{p.name}</h3><div className="rating"><Star fill="currentColor"/><b>Shop now</b></div><div className="product-bottom"><div><strong>KES {p.discount_price??p.price}</strong>{p.discount_price&&<del>KES {p.price.toLocaleString()}</del>}</div><button className="add-button" onClick={()=>addToCart(p.id)}><ShoppingBag/> Add</button></div></article>)}</div></section>
  <section className="ritual-section"><div className="ritual-image"><img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1100&q=90" alt="Beauty ritual"/></div><div className="ritual-copy"><p className="eyebrow">THE GLOW GUIDE</p><h2>Your skin. Your rules.</h2><p>Build a routine that feels right for you. From deep hydration to everyday SPF, our beauty experts will help you find the formulas you will love.</p><a className="text-button" href="#">Book a beauty consultation <ArrowRight/></a></div></section>
  <section className="testimonial"><p className="eyebrow">CUSTOMER LOVE</p><blockquote>“Everything feels thoughtful—from the beautiful packaging to the formulas that genuinely make my skin glow.”</blockquote><div><b>Amara W.</b><span>Verified customer</span></div></section>
  <section className="newsletter" id="journal"><div><p className="eyebrow">THE GLOSS LETTER</p><h2>Good beauty, delivered.</h2></div><form onSubmit={async e=>{e.preventDefault();const input=e.currentTarget.elements.namedItem("email") as HTMLInputElement;try{const supabase=createSupabaseBrowserClient();await supabase.from("newsletter_subscribers").upsert({email:input.value.trim().toLowerCase(),is_active:true},{onConflict:"email"});input.value="";}catch{}}}><Mail/><input name="email" type="email" placeholder="Your email address" aria-label="Email address" required/><button type="submit">Subscribe <ArrowRight/></button></form></section>
  <footer><div className="footer-brand"><a className="brand light" href="#"><span>GLOW <i>&amp;</i> GLAM</span><small>BEAUTY STORE</small></a><p>Considered beauty essentials for every mood, moment and ritual.</p></div><div><b>Explore</b><a href="#shop">Shop all</a><a href="#categories">Categories</a><a href="#">Best sellers</a></div><div><b>Help</b><a href="#">Delivery</a><a href="#">Returns</a><a href="#">Contact</a></div><div><b>Follow</b><a href="#">Instagram</a><a href="#">TikTok</a></div><small className="copyright">© 2026 Glow &amp; Glam Beauty Store</small></footer>
 </main>;
}
