import React from 'react';
import { useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SellerStoreProfileForm({store,onUpdated}){
 const [name,setName]=useState(store?.store_name||'');
 const [slug,setSlug]=useState(store?.slug||'');
 const [description,setDescription]=useState(store?.description||'');
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 async function save(event){
  event.preventDefault();setError('');setNotice('');
  const normalized=slug.trim().toLowerCase();
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized))return setError('Use lowercase letters, numbers, and single hyphens in the shop URL.');
  if(name.trim().length<2||name.trim().length>100)return setError('Shop name must be 2–100 characters.');
  setBusy(true);
  try{
   const {data,error:saveError}=await supabase.from('stores').update({store_name:name.trim(),slug:normalized,description:description.trim()||null})
    .eq('seller_user_id',store.seller_user_id).select('id,store_name,slug,description,status').single();
   if(saveError)throw saveError;
   onUpdated?.(data);setNotice('Your public shop profile has been updated.');
  }catch(err){setError(err?.message||'Shop profile could not be updated.');}
  finally{setBusy(false);}
 }
 return <form className="wb-demo-form wb-seller-store-form" onSubmit={save}>
  <h2>Shop profile</h2><p className="wb-auth-help">These details appear in your public creator storefront.</p>
  <label>Shop name<input required minLength="2" maxLength="100" value={name} onChange={e=>setName(e.target.value)}/></label>
  <label>Shop URL slug<input required maxLength="100" value={slug} onChange={e=>setSlug(e.target.value)}/><small>bumbleberry-studio.vercel.app/store/{slug||'your-shop'}</small></label>
  <label>About your shop<textarea rows="4" maxLength="3000" value={description} onChange={e=>setDescription(e.target.value)}/></label>
  <button className="wb-primary-button" disabled={busy} type="submit">{busy?'Saving…':'Save shop profile'}</button>
  {error&&<p className="wb-form-error" role="alert">{error}</p>}{notice&&<p className="wb-form-success" role="status">{notice}</p>}
 </form>;
}
