import React from 'react';
import { useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SellerApplicationForm({ user, application, onSubmitted }) {
  const [studio, setStudio] = useState(application?.studio_name || '');
  const [email, setEmail] = useState(application?.contact_email || user?.email || '');
  const [website, setWebsite] = useState(application?.website_url || '');
  const [description, setDescription] = useState(application?.description || '');
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const canResubmit = application?.status === 'needs_information';

  if (application && !canResubmit) {
    return <section className="wb-auth-panel">
      <span className="wb-soon-label">APPLICATION STATUS</span>
      <h2>Your creator application</h2>
      <p>Status: <b>{application.status.replaceAll('_', ' ')}</b></p>
      {application.review_note && <p className="wb-auth-help">Review note: {application.review_note}</p>}
      <p className="wb-auth-help">Applications are reviewed manually. Seller permissions are granted only after approval.</p>
    </section>;
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!rightsConfirmed) return setError('Please confirm that you own or have permission to submit the work.');
    setBusy(true);
    try {
      const values = {
        studio_name: studio.trim(),
        contact_email: email.trim(),
        website_url: website.trim() || null,
        description: description.trim(),
      };
      let data, submitError;
      if (canResubmit) {
        ({ data, error: submitError } = await supabase
          .from('seller_applications')
          .update({ ...values, status: 'submitted' })
          .eq('id', application.id)
          .eq('user_id', user.id)
          .select('id,status,submitted_at,studio_name,contact_email,website_url,description,review_note')
          .single());
      } else {
        ({ data, error: submitError } = await supabase
          .from('seller_applications')
          .insert({ ...values, user_id: user.id, status: 'submitted' })
          .select('id,status,submitted_at,studio_name,contact_email,website_url,description,review_note')
          .single());
      }
      if (submitError) throw submitError;
      onSubmitted?.(data);
    } catch (err) {
      setError(err?.code === '23505' ? 'An application already exists for this account.' : (err?.message || 'Your application could not be submitted.'));
    } finally {
      setBusy(false);
    }
  }

  return <form className="wb-demo-form" onSubmit={submit}>
    {canResubmit && <div className="wb-demo-banner"><b>More information requested</b><p>{application.review_note || 'Please update your application details and submit them for another review.'}</p></div>}
    <label>Creator or studio name<input required minLength="2" maxLength="100" value={studio} onChange={e=>setStudio(e.target.value)} placeholder="Your studio name"/></label>
    <label>Contact email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
    <label>Portfolio or website<input type="url" value={website} onChange={e=>setWebsite(e.target.value)} placeholder="https://"/></label>
    <label>Tell us about your original work<textarea required minLength="20" maxLength="4000" rows="5" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Describe your printable products and audience…"/></label>
    <label className="wb-auth-check"><input type="checkbox" checked={rightsConfirmed} onChange={e=>setRightsConfirmed(e.target.checked)}/> I own or have permission to submit the work described above.</label>
    <button className="wb-primary-button" type="submit" disabled={busy}>{busy ? 'Submitting…' : canResubmit ? 'Resubmit application' : 'Submit seller application'}</button>
    {error && <p className="wb-form-error" role="alert">{error}</p>}
  </form>;
}
