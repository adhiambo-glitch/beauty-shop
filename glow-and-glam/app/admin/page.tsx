"use client";

import { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, Banknote, AlertTriangle, TrendingUp } from "lucide-react";

type Overview = { sales:number; orders:number; customers:number; products:number; pending:number; lowStock:{id:string;name:string;stock:number}[]; recent:{id:string;number:string;status:string;total:number;createdAt:string}[] };

export default function AdminDashboard() {
  const [data,setData]=useState<Overview|null>(null);
  const [error,setError]=useState("");
  useEffect(()=>{fetch("/api/admin/overview").then(r=>r.json()).then(setData).catch(()=>setError("Could not load dashboard"));},[]);
  const cards=[{label:"Total sales",value:`KES ${(data?.sales||0).toLocaleString()}`,icon:Banknote},{label:"Total orders",value:data?.orders||0,icon:ShoppingCart},{label:"Customers",value:data?.customers||0,icon:Users},{label:"Products",value:data?.products||0,icon:Package},{label:"Pending orders",value:data?.pending||0,icon:AlertTriangle}];
  return <main className="admin-shell">
    <aside><div className="admin-brand">GLOW <i>&amp;</i> GLAM</div><nav><a className="active">Overview</a><a href="#">Products</a><a href="#">Categories</a><a href="#">Orders</a><a href="#">Customers</a><a href="#">Inventory</a><a href="#">Promotions</a><a href="#">Analytics</a><a href="#">Settings</a></nav></aside>
    <section className="admin-main"><header><div><p>ADMIN DASHBOARD</p><h1>Business overview</h1></div><button>View storefront</button></header>
    {error&&<div className="admin-error">{error}</div>}
    <div className="metric-grid">{cards.map(({label,value,icon:Icon})=><article key={label}><div className="metric-icon"><Icon/></div><p>{label}</p><strong>{value}</strong></article>)}</div>
    <div className="admin-grid"><section className="panel"><div className="panel-heading"><h2>Sales performance</h2><TrendingUp/></div><div className="chart-bars">{[42,58,47,72,64,83,68,92,76,88,79,96].map((n,i)=><span key={i} style={{height:`${n}%`}}><i/></span>)}</div><div className="chart-labels"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div></section>
    <section className="panel"><div className="panel-heading"><h2>Low stock</h2><span>{data?.lowStock?.length||0} items</span></div>{data?.lowStock?.length?<div className="stock-list">{data.lowStock.map(p=><div key={p.id}><span>{p.name}</span><b>{p.stock} left</b></div>)}</div>:<p className="empty">No low-stock products</p>}</section></div>
    <section className="panel recent"><div className="panel-heading"><h2>Recent transactions</h2><button>View all</button></div><table><thead><tr><th>Order</th><th>Status</th><th>Total</th><th>Date</th></tr></thead><tbody>{data?.recent?.map(o=><tr key={o.id}><td>{o.number}</td><td><span className="status">{o.status}</span></td><td>KES {o.total.toLocaleString()}</td><td>{new Date(o.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></section>
    </section>
  </main>;
}
