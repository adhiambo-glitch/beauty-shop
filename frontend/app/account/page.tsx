"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type Profile = { full_name:string|null; email:string|null; phone:string|null };
type Order = { id:string; order_number:string; order_status:string; payment_status:string; total_amount:number; created_at:string };

export default function AccountPage() {
  const [profile,setProfile]=useState<Profile|null>(null);
  const [orders,setOrders]=useState<Order[]>([]);
  const [tab,setTab]=useState<"orders"|"wishlist"|"profile">("orders");

  useEffect(()=>{let active=true;async function load(){try{const supabase=createSupabaseBrowserClient();const {data:{user}}=await supabase.auth.getUser();if(!user){window.location.href="/auth";return;}const [profileResponse,ordersResponse]=await Promise.all([supabase.from("profiles").select("full_name,email,phone").eq("id",user.id).maybeSingle(),supabase.from("orders").select("id,order_number,order_status,payment_status,total_amount,created_at").eq("user_id",user.id).order("created_at",{ascending:false})]);if(!active)return;setProfile(profileResponse.data);setOrders(ordersResponse.data||[]);}catch{window.location.href="/auth"}}load();return()=>{active=false}},[]);

  async function logout(){const supabase=createSupabaseBrowserClient();await supabase.auth.signOut();window.location.href="/"}

  return <main className="account-page"><div className="account-wrap"><p className="eyebrow">MY BEAUTY SPACE</p><h1>Hello, {profile?.full_name||"beautiful"}</h1><div className="account-grid"><aside className="account-nav"><button onClick={()=>setTab("orders")}>Order history</button><button onClick={()=>setTab("wishlist")}>Wishlist</button><button onClick={()=>setTab("profile")}>Profile</button><button onClick={logout}>Sign out</button></aside><section className="account-panel">{tab==="orders"&&<div><h2>Orders</h2>{orders.length?<div className="account-orders">{orders.map(order=><article className="account-order" key={order.id}><strong>{order.order_number}</strong><p>{order.order_status} · {order.payment_status}</p><b>KES {Number(order.total_amount).toLocaleString()}</b></article>)}</div>:<p>No orders yet.</p>}</div>} {tab==="wishlist"&&<p>Your saved beauty finds will appear here.</p>} {tab==="profile"&&<div><p><b>Name:</b> {profile?.full_name||"—"}</p><p><b>Email:</b> {profile?.email||"—"}</p><p><b>Phone:</b> {profile?.phone||"—"}</p></div>}</section></div></div></main>;
}
