import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const currency = (amount, code='USD') => new Intl.NumberFormat('en-US',{style:'currency',currency:code}).format(amount/100);

export default function BuyerAccountSummary({ userId }) {
  const [orders,setOrders]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [downloading,setDownloading]=useState('');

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

  async function downloadFile(entitlementId){
    setError('');setDownloading(entitlementId);
    try{
      const {data,error:downloadError}=await supabase.functions.invoke('download-product-file',{body:{entitlement_id:entitlementId}});
      if(downloadError)throw downloadError;
      if(!data?.download_url)throw new Error(data?.error||'A secure download link could not be created.');
      window.location.assign(data.download_url);
    }catch(err){setError(err?.message||'Download could not be authorized.');}
    finally{setDownloading('');}
  }

  return <section className="wb-buyer-account">
    <div className="wb-account-section-head"><div><h2>Your orders</h2><p>Order history and digital download entitlements.</p></div></div>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {loading?<p>Loading your order history…</p>:!orders.length?<div className="wb-empty"><span>🧺</span><h3>No orders yet</h3><p>When the real shop and secure checkout launch, your purchases will appear here.</p></div>:<div className="wb-order-list">
      {orders.map(order=><article key={order.id} className="wb-order-card">
        <div className="wb-order-head"><div><b>Order {order.id.slice(0,8).toUpperCase()}</b><small>{new Date(order.created_at).toLocaleDateString()}</small></div><span>{order.status.replaceAll('_',' ')}</span></div>
        {(order.order_items||[]).map(item=>{const entitlements=Array.isArray(item.download_entitlements)?item.download_entitlements:(item.download_entitlements?[item.download_entitlements]:[]);return <div className="wb-order-item" key={item.id}><span>{item.product_title_snapshot} × {item.quantity}</span><div><b>{currency(item.line_total_cents,order.currency)}</b>{entitlements.map(ent=><button key={ent.id} className="wb-auth-text-button" disabled={downloading===ent.id||ent.successful_downloads>=ent.download_limit||order.status!=='paid'} onClick={()=>downloadFile(ent.id)}>{downloading===ent.id?'Preparing…':'Download PDF'}</button>)}</div></div>;})}
        <div className="wb-order-total"><span>Total</span><b>{currency(order.total_cents,order.currency)}</b></div>
        {(order.order_items||[]).some(item=>Boolean(item.download_entitlements))&&<p className="wb-auth-help">Download links are private, short-lived, and limited to the entitlement shown. A demo order never grants a download.</p>}
      </article>)}
    </div>}
  </section>;
}
