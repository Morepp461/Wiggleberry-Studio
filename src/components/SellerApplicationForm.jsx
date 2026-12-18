import { useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SellerApplicationForm({ user, application, onSubmitted }) {
  const [studio, setStudio] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (application) {
    return <section className="wb-auth-panel">
      <span className="wb-soon-label">APPLICATION RECEIVED</span>
      <h2>Your creator application</h2>
      <p>Status: <b>{application.status.replaceAll('_', ' ')}</b></p>
      <p className="wb-auth-help">Seller applications are reviewed manually. Store access and seller permissions are only granted after approval.</p>
    </section>;
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!rightsConfirmed) return setError('Please confirm that you own or have permission to submit the work.');
    setBusy(true);
    try {
      const { data, error: submitError } = await supabase
        .from('seller_applications')
        .insert({
          user_id: user.id,
          studio_name: studio.trim(),
          contact_email: email.trim(),
          website_url: website.trim() || null,
          description: description.trim(),
          status: 'submitted',
        })
        .select('status, submitted_at')
        .single();
      if (submitError) throw submitError;
      onSubmitted?.(data);
    } catch (err) {
      setError(err?.code === '23505' ? 'An application already exists for this account.' : (err?.message || 'Your application could not be submitted.'));
    } finally {
      setBusy(false);
    }
  }

  return <form className="wb-demo-form" onSubmit={submit}>
    <label>Creator or studio name<input required minLength="2" maxLength="100" value={studio} onChange={e=>setStudio(e.target.value)} placeholder="Your studio name"/></label>
    <label>Contact email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
    <label>Portfolio or website<input type="url" value={website} onChange={e=>setWebsite(e.target.value)} placeholder="https://"/></label>
    <label>Tell us about your original work<textarea required minLength="20" maxLength="4000" rows="5" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Describe your printable products and audience…"/></label>
    <label className="wb-auth-check"><input type="checkbox" checked={rightsConfirmed} onChange={e=>setRightsConfirmed(e.target.checked)}/> I own or have permission to submit the work described above.</label>
    <button className="wb-primary-button" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit seller application'}</button>
    {error && <p className="wb-form-error" role="alert">{error}</p>}
  </form>;
}
