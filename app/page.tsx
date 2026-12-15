"use client";
import { useState } from "react";
import { Heart, Search, ShoppingBag, UserRound, Menu, X, ArrowRight, Star, Mail } from "lucide-react";

const products = [
 {id:1,name:"Velvet Skin Tint",category:"Makeup",price:2450,old:2900,rating:"4.9",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",badge:"Bestseller"},
 {id:2,name:"Cloud Glass Serum",category:"Skincare",price:3200,rating:"4.8",image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",badge:"New"},
 {id:3,name:"Rosewater Lip Oil",category:"Makeup",price:1850,old:2100,rating:"4.7",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",badge:"-12%"},
 {id:4,name:"Silk Ritual Shampoo",category:"Haircare",price:2750,rating:"4.9",image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85",badge:"Loved"}
];
const categories=[
 ["Skincare","https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85"],
 ["Makeup","https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"],
 ["Haircare","https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=700&q=85"],
 ["Fragrance","https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85"]
];

export default function Home(){
 const [menuOpen,setMenuOpen]=useState(false); const [cartCount,setCartCount]=useState(0); const [wish,setWish]=useState<number[]>([]);
 const toggleWish=(id:number)=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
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
  <section className="category-section" id="categories"><div className="section-heading"><div><p className="eyebrow">DISCOVER</p><h2>Beauty, beautifully sorted.</h2></div><a href="#shop">View all categories <ArrowRight/></a></div><div className="category-grid">{categories.map(([name,image])=><a className="category-card" href="#shop" key={name}><img src={image} alt={name}/><span>{name}</span><b><ArrowRight/></b></a>)}</div></section>
  <section className="shop-section" id="shop"><div className="section-heading"><div><p className="eyebrow">THE BEAUTY SHELF</p><h2 id="bestsellers">Bestsellers</h2></div><div className="tabs"><button className="active">All</button><button>Skincare</button><button>Makeup</button><button>Haircare</button></div></div><div className="product-grid">{products.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/><span className="badge">{p.badge}</span><button className={wish.includes(p.id)?"wish active":"wish"} onClick={()=>toggleWish(p.id)}><Heart/></button></div><p className="product-category">{p.category}</p><h3>{p.name}</h3><div className="rating"><Star fill="currentColor"/><b>{p.rating}</b><span>(128)</span></div><div className="product-bottom"><div><strong>KES {p.price.toLocaleString()}</strong>{p.old&&<del>KES {p.old.toLocaleString()}</del>}</div><button className="add-button" onClick={()=>setCartCount(c=>c+1)}><ShoppingBag/> Add</button></div></article>)}</div></section>
  <section className="ritual-section"><div className="ritual-image"><img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1100&q=90" alt="Beauty ritual"/></div><div className="ritual-copy"><p className="eyebrow">THE GLOW GUIDE</p><h2>Your skin. Your rules.</h2><p>Build a routine that feels right for you. From deep hydration to everyday SPF, our beauty experts will help you find the formulas you will love.</p><a className="text-button" href="#">Book a beauty consultation <ArrowRight/></a></div></section>
  <section className="testimonial"><p className="eyebrow">CUSTOMER LOVE</p><blockquote>“Everything feels thoughtful—from the beautiful packaging to the formulas that genuinely make my skin glow.”</blockquote><div><b>Amara W.</b><span>Verified customer</span></div></section>
  <section className="newsletter" id="journal"><div><p className="eyebrow">THE GLOSS LETTER</p><h2>Good beauty, delivered.</h2></div><form onSubmit={e=>e.preventDefault()}><Mail/><input type="email" placeholder="Your email address" aria-label="Email address"/><button>Subscribe <ArrowRight/></button></form></section>
  <footer><div className="footer-brand"><a className="brand light" href="#"><span>GLOW <i>&amp;</i> GLAM</span><small>BEAUTY STORE</small></a><p>Considered beauty essentials for every mood, moment and ritual.</p></div><div><b>Explore</b><a href="#shop">Shop all</a><a href="#categories">Categories</a><a href="#">Best sellers</a></div><div><b>Help</b><a href="#">Delivery</a><a href="#">Returns</a><a href="#">Contact</a></div><div><b>Follow</b><a href="#">Instagram</a><a href="#">TikTok</a></div><small className="copyright">© 2026 Glow &amp; Glam Beauty Store</small></footer>
 </main>;
}
