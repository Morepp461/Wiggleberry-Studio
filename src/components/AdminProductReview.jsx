import React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function AdminProductReview() {
  const [items,setItems]=useState([]);
  const [notes,setNotes]=useState({});
  const [busyId,setBusyId]=useState('');
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  const load=useCallback(async()=>{
    setLoading(true);setError('');
    const {data,error:loadError}=await supabase.from('products')
      .select('id,title,subtitle,description,price_cents,currency,status,age_min,age_max,page_count,created_at,seller_user_id')
      .in('status',['submitted','approved','needs_changes'])
      .order('created_at',{ascending:true});
    if(loadError)setError(loadError.message);else setItems(data||[]);
    setLoading(false);
  },[]);
  useEffect(()=>{load();},[load]);

  async function review(productId,decision){
    setBusyId(productId);setError('');setNotice('');
    try{
      const {data,error:reviewError}=await supabase.functions.invoke('moderate-product',{
        body:{productId,decision,note:notes[productId]||''}
      });
      if(reviewError)throw reviewError;
      if(data?.error)throw new Error(data.error);
      setNotice(decision==='approved'?'Product approved. It still needs a private downloadable file before publication.':'Product review saved.');
      setItems(current=>current.filter(item=>item.id!==productId));
    }catch(err){setError(err?.message||'Product review could not be saved.');}
    finally{setBusyId('');}
  }

  return <section className="wb-admin-review">
    <div className="wb-admin-review-head"><div><h2>Product moderation</h2><p>Review original product listings before they can appear in the shop.</p></div><button className="wb-quiet-button" onClick={load} disabled={loading}>Refresh</button></div>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {notice&&<p className="wb-form-success" role="status">{notice}</p>}
    {loading?<p>Loading products…</p>:!items.length?<div className="wb-empty"><span>🌱</span><h3>No products waiting</h3><p>Submitted product listings will appear here.</p></div>:<div className="wb-admin-application-list">
      {items.map(item=><article className="wb-admin-application" key={item.id}>
        <div className="wb-admin-application-top"><div><h3>{item.title}</h3><span>{item.status.replaceAll('_',' ')} · {item.currency} {(item.price_cents/100).toFixed(2)}</span></div><small>{new Date(item.created_at).toLocaleDateString()}</small></div>
        {item.subtitle&&<b>{item.subtitle}</b>}
        <p>{item.description}</p>
        <p className="wb-admin-product-meta">Ages {item.age_min??'—'}–{item.age_max??'—'} · {item.page_count??'—'} pages · Seller {item.seller_user_id.slice(0,8)}…</p>
        <label>Review note<textarea rows="2" maxLength="2000" value={notes[item.id]||''} onChange={e=>setNotes(current=>({...current,[item.id]:e.target.value}))} placeholder="Optional feedback for the creator…"/></label>
        <div className="wb-admin-review-actions">
          <button disabled={busyId===item.id} onClick={()=>review(item.id,'needs_changes')}>Request changes</button>
          <button disabled={busyId===item.id} onClick={()=>review(item.id,'rejected')}>Reject</button>
          <button className="wb-primary-button" disabled={busyId===item.id||item.status==='approved'} onClick={()=>review(item.id,'approved')}>{busyId===item.id?'Saving…':'Approve listing'}</button>
        </div>
      </article>)}
    </div>}
  </section>;
}
