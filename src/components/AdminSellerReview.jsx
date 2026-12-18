import React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const dateLabel = value => new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));

export default function AdminSellerReview({ adminUserId }) {
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState({});
  const [busyId, setBusyId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error: loadError } = await supabase
      .from('seller_applications')
      .select('id,studio_name,contact_email,website_url,description,status,submitted_at')
      .in('status', ['submitted', 'under_review', 'needs_information'])
      .order('submitted_at', { ascending: true });
    if (loadError) setError(loadError.message);
    else setItems(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function review(applicationId, decision) {
    setBusyId(applicationId);
    setError('');
    setNotice('');
    try {
      const { data, error: reviewError } = await supabase.functions.invoke('review-seller-application', {
        body: {
          applicationId,
          decision,
          note: notes[applicationId] || '',
        },
      });
      if (reviewError) throw reviewError;
      if (data?.error) throw new Error(data.error);
      setNotice(decision === 'approved' ? 'Creator approved and seller access activated.' : 'Application review saved.');
      setItems(current => current.filter(item => item.id !== applicationId));
    } catch (err) {
      setError(err?.message || 'Review could not be saved.');
    } finally {
      setBusyId('');
    }
  }

  return <section className="wb-admin-review">
    <div className="wb-admin-review-head">
      <div><h2>Seller applications</h2><p>Review creator applications before granting seller access.</p></div>
      <button className="wb-quiet-button" onClick={load} disabled={loading}>Refresh</button>
    </div>
    {error && <p className="wb-form-error" role="alert">{error}</p>}
    {notice && <p className="wb-form-success" role="status">{notice}</p>}
    {loading ? <p>Loading applications…</p> : !items.length ? <div className="wb-empty"><span>🌱</span><h3>No applications waiting</h3><p>New seller applications will appear here.</p></div> : <div className="wb-admin-application-list">
      {items.map(item => <article className="wb-admin-application" key={item.id}>
        <div className="wb-admin-application-top"><div><h3>{item.studio_name}</h3><span>{item.contact_email}</span></div><small>{dateLabel(item.submitted_at)}</small></div>
        {item.website_url && <a href={item.website_url} target="_blank" rel="noreferrer">{item.website_url}</a>}
        <p>{item.description}</p>
        <label>Review note<textarea rows="2" maxLength="2000" value={notes[item.id] || ''} onChange={e=>setNotes(current=>({...current,[item.id]:e.target.value}))} placeholder="Optional feedback for the creator…"/></label>
        <div className="wb-admin-review-actions">
          <button disabled={busyId===item.id} onClick={()=>review(item.id,'needs_information')}>Request info</button>
          <button disabled={busyId===item.id} onClick={()=>review(item.id,'rejected')}>Reject</button>
          <button className="wb-primary-button" disabled={busyId===item.id} onClick={()=>review(item.id,'approved')}>{busyId===item.id?'Saving…':'Approve seller'}</button>
        </div>
      </article>)}
    </div>}
  </section>;
}
