import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function AdminSupportQueue() {
  const [tickets,setTickets]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');

  const load=useCallback(async()=>{
    setLoading(true);setError('');
    const {data,error:loadError}=await supabase.from('support_tickets')
      .select('id,user_id,subject,message,status,created_at')
      .order('created_at',{ascending:false}).limit(100);
    if(loadError)setError(loadError.message);else setTickets(data||[]);
    setLoading(false);
  },[]);
  useEffect(()=>{load();},[load]);

  return <section className="wb-admin-review">
    <div className="wb-admin-review-head"><div><h2>Support inbox</h2><p>Private support requests from signed-in buyers and creators.</p></div><button className="wb-quiet-button" onClick={load} disabled={loading}>Refresh</button></div>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {loading?<p>Loading support requests…</p>:!tickets.length?<div className="wb-empty"><span>🌱</span><h3>No support requests</h3><p>New customer messages will appear here.</p></div>:<div className="wb-admin-application-list">
      {tickets.map(ticket=><article className="wb-admin-application" key={ticket.id}>
        <div className="wb-admin-application-top"><div><h3>{ticket.subject}</h3><span>Customer {ticket.user_id.slice(0,8)}…</span></div><small>{new Date(ticket.created_at).toLocaleString()}</small></div>
        <p>{ticket.message}</p>
        <span className="wb-soon-label">{ticket.status.replaceAll('_',' ')}</span>
      </article>)}
    </div>}
  </section>;
}
