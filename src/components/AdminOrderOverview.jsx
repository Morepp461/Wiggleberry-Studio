import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const money=(cents,currency='USD')=>new Intl.NumberFormat('en-US',{style:'currency',currency}).format((cents||0)/100);
export default function AdminOrderOverview(){
 const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
 useEffect(()=>{let active=true;supabase.functions.invoke('admin-order-overview',{body:{}}).then(({data,error:loadError})=>{if(!active)return;if(loadError)setError(loadError.message);else setData(data);}).catch(e=>{if(active)setError(e?.message||'Admin overview unavailable.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[]);
 return <section className="wb-admin-order-overview">
  <div className="wb-account-section-head"><div><h2>Marketplace overview</h2><p>Operational counts and recent order activity. Demo orders are kept separate from paid orders.</p></div></div>
  {error&&<p className="wb-form-error" role="alert">{error}</p>}
  {loading?<p>Loading marketplace overview…</p>:data?<><div className="wb-dashboard-grid">
    <article><span>🧾</span><h3>{data.metrics.orders}</h3><p>Recent orders (up to 50)</p></article>
    <article><span>🧩</span><h3>{data.metrics.products}</h3><p>Product records</p></article>
    <article><span>📝</span><h3>{data.metrics.pending_seller_applications}</h3><p>Seller applications awaiting review</p></article>
  </div><h3>Recent orders</h3>{data.recent_orders.length?<div className="wb-order-list">{data.recent_orders.map(order=><article className="wb-order-card" key={order.id}>
    <div className="wb-order-head"><div><b>{order.id.slice(0,8).toUpperCase()}</b><small>{new Date(order.created_at).toLocaleString()}</small></div><span>{order.status==='demo_completed'?'Demo · unpaid':order.status.replaceAll('_',' ')}</span></div>
    {(order.items||[]).map((item,i)=><div className="wb-order-item" key={i}><span>{item.product_title_snapshot} × {item.quantity}</span><b>{money(item.line_total_cents,order.currency)}</b></div>)}
    <div className="wb-order-total"><span>{order.status==='paid'?'Paid total':'Recorded total'}</span><b>{money(order.total_cents,order.currency)}</b></div>
  </article>)}</div>:<div className="wb-empty"><span>🧾</span><h3>No orders yet</h3><p>Order activity will appear here when buyers check out.</p></div>}</>:null}
 </section>;
}
