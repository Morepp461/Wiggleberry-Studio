import React from 'react';
import { useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SupportTicketForm({ user }) {
  const [subject,setSubject]=useState('');
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  async function submit(event){
    event.preventDefault();setError('');setNotice('');setBusy(true);
    try{
      const {data,error:saveError}=await supabase.from('support_tickets')
        .insert({user_id:user.id,subject:subject.trim(),message:message.trim()})
        .select('id,status,created_at').single();
      if(saveError)throw saveError;
      setSubject('');setMessage('');
      setNotice('Support request received. Reference: '+data.id.slice(0,8).toUpperCase()+'.');
    }catch(err){setError(err?.message||'Your support request could not be sent.');}
    finally{setBusy(false);}
  }

  return <form className="wb-demo-form" onSubmit={submit}>
    <p className="wb-auth-help">Signed in as {user.email}. Your message will be saved as a private support ticket.</p>
    <label>Subject<input required minLength="3" maxLength="160" value={subject} onChange={e=>setSubject(e.target.value)} placeholder="How can we help?"/></label>
    <label>Message<textarea required minLength="10" maxLength="8000" rows="5" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us what happened…"/></label>
    <button className="wb-primary-button" type="submit" disabled={busy}>{busy?'Sending…':'Send support request'}</button>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {notice&&<p className="wb-form-success" role="status">{notice}</p>}
  </form>;
}
