"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type CartItem={id:string;quantity:number;product_id:string;products:{id:string;name:string;price:number;discount_price:number|null;stock_quantity:number;product_images?:{image_url:string}[]}};

export default function CartPage(){
 const [items,setItems]=useState<CartItem[]>([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;async function load(){try{const supabase=createSupabaseBrowserClient();const {data:{user}}=await supabase.auth.getUser();if(!user){if(active)setLoading(false);return}const {data:cart}=await supabase.from("carts").select("id").eq("user_id",user.id).maybeSingle();if(!cart){if(active)setLoading(false);return}const {data}=await supabase.from("cart_items").select("id,quantity,product_id,products(id,name,price,discount_price,stock_quantity,product_images(image_url))").eq("cart_id",cart.id);if(active)setItems((data||[]) as unknown as CartItem[]);}catch{}finally{if(active)setLoading(false)}load();return()=>{active=false}},[]);
 async function update(id:string,quantity:number){const supabase=createSupabaseBrowserClient();await supabase.from("cart_items").update({quantity}).eq("id",id);setItems(items=>items.map(item=>item.id===id?{...item,quantity}:item))}
 async function remove(id:string){const supabase=createSupabaseBrowserClient();await supabase.from("cart_items").delete().eq("id",id);setItems(items=>items.filter(item=>item.id!==id))}
 const subtotal=items.reduce((sum,item)=>sum+(item.products.discount_price??item.products.price)*item.quantity,0);
 if(loading)return <main className="cart-page"><p>Loading cart…</p></main>;
 if(!items.length)return <main className="cart-page"><div className="empty-state"><h1>Your bag is empty</h1><Link href="/shop">Continue shopping</Link></div></main>;
 return <main className="cart-page"><h1>Your shopping bag</h1><div className="cart-layout"><div className="cart-items">{items.map(item=><article className="cart-item" key={item.id}><div><b>{item.products.name}</b><p>KES {(item.products.discount_price??item.products.price).toLocaleString()}</p></div><div><button onClick={()=>update(item.id,Math.max(1,item.quantity-1))}>−</button><b>{item.quantity}</b><button onClick={()=>update(item.id,Math.min(item.quantity+1,item.products.stock_quantity))}>+</button><button onClick={()=>remove(item.id)}>Remove</button></div></article>)}</div><aside className="order-summary"><h2>Order summary</h2><p>Subtotal <b>KES {subtotal.toLocaleString()}</b></p><p>Delivery <b>Calculated at checkout</b></p><Link className="checkout-submit" href="/checkout">Proceed to checkout</Link></aside></div></main>;
}
