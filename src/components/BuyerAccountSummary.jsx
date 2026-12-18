import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const currency = (amount, code='USD') => new Intl.NumberFormat('en-US',{style:'currency',currency:code}).format(amount/100);

export default function BuyerAccountSummary({ userId }) {
  const [orders,setOrders]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');

  useEffect(()=>{
    let active=true;
    async function load(){
      const {data,error:loadError}=await supabase.from('orders')
        .select('id,status,total_cents,currency,created_at,order_items(id,product_title_snapshot,quantity,line_total_cents,download_entitlements(id,successful_downloads,download_limit))')
        .eq('buyer_user_id',userId).order('created_at',{ascending:false});
      if(!active)return;
      if(loadError)setError(loadError.message);else setOrders(data||[]);
      setLoading(false);
    }
    load();
    return()=>{active=false;};
  },[userId]);

  return <section className="wb-buyer-account">
    <div className="wb-account-section-head"><div><h2>Your orders</h2><p>Order history and digital download entitlements.</p></div></div>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {loading?<p>Loading your order history…</p>:!orders.length?<div className="wb-empty"><span>🧺</span><h3>No orders yet</h3><p>When the real shop and secure checkout launch, your purchases will appear here.</p></div>:<div className="wb-order-list">
      {orders.map(order=><article key={order.id} className="wb-order-card">
        <div className="wb-order-head"><div><b>Order {order.id.slice(0,8).toUpperCase()}</b><small>{new Date(order.created_at).toLocaleDateString()}</small></div><span>{order.status.replaceAll('_',' ')}</span></div>
        {(order.order_items||[]).map(item=><div className="wb-order-item" key={item.id}><span>{item.product_title_snapshot} × {item.quantity}</span><b>{currency(item.line_total_cents,order.currency)}</b></div>)}
        <div className="wb-order-total"><span>Total</span><b>{currency(order.total_cents,order.currency)}</b></div>
        {(order.order_items||[]).some(item=>Boolean(item.download_entitlements))&&<p className="wb-auth-help">Your download entitlement is recorded. Secure file delivery will be enabled when private storage is configured.</p>}
      </article>)}
    </div>}
  </section>;
}
