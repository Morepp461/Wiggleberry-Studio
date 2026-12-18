import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const money=(cents,currency='USD')=>new Intl.NumberFormat('en-US',{style:'currency',currency}).format((cents||0)/100);

export default function SellerOrderSummary(){
  const [orders,setOrders]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  useEffect(()=>{
    let active=true;
    supabase.functions.invoke('seller-order-summary',{body:{}})
      .then(({data,error:loadError})=>{if(!active)return;if(loadError)setError(loadError.message);else setOrders(data?.orders||[]);})
      .catch(err=>{if(active)setError(err?.message||'Seller orders could not be loaded.');})
      .finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;};
  },[]);
  return <section className="wb-seller-orders">
    <div className="wb-account-section-head"><div><h2>Order activity</h2><p>Only line items sold by your store are shown. Buyer contact details stay private.</p></div></div>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {loading?<p>Loading seller orders…</p>:!orders.length?<div className="wb-empty"><span>📦</span><h3>No order activity yet</h3><p>Order line items will appear here after a buyer completes checkout.</p></div>:<div className="wb-order-list">{orders.map(item=><article className="wb-order-card" key={item.id}>
      <div className="wb-order-head"><div><b>{item.product_title} × {item.quantity}</b><small>{item.order_created_at?new Date(item.order_created_at).toLocaleString():'Order date unavailable'}</small></div><span>{item.order_status==='demo_completed'?'Demo · unpaid':(item.order_status||'unknown').replaceAll('_',' ')}</span></div>
      <div className="wb-order-total"><span>Line total</span><b>{money(item.line_total_cents,item.currency)}</b></div>
      <small>Order reference {item.order_id.slice(0,8).toUpperCase()}</small>
    </article>)}</div>}
  </section>;
}
