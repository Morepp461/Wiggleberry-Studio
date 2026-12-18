import { useEffect, useState } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase.js';

export default function AuthPanel({ session, profile, roles = [], application, authEvent, onSignOut }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(()=>{if(authEvent==='PASSWORD_RECOVERY')setMode('update');},[authEvent]);

  async function signInWithProvider(provider) {
    setError('');
    setMessage('');
    if (!supabaseConfigured || !supabase) return;
    setBusy(true);
    try {
      const options = {
        redirectTo: window.location.origin + '/account',
      };
      if (provider === 'google') {
        options.queryParams = { prompt: 'select_account' };
      } else if (provider === 'apple') {
        options.scopes = 'name email';
      }
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider,
        options,
      });
      if (authError) throw authError;
    } catch (err) {
      setError(err?.message || `Sign in with ${provider} could not be started.`);
      setBusy(false);
    }
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    if (!supabaseConfigured || !supabase) return;
    if (mode === 'signup' && !adultConfirmed) {
      setError('Please confirm that this account is managed by an adult.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'update') {
        const { error: updateError } = await supabase.auth.updateUser({ password });
        if (updateError) throw updateError;
        await supabase.auth.signOut();
        setPassword('');
        setMode('signin');
        setMessage('Password updated. Sign in with your new password.');
      } else if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: displayName.trim() },
            emailRedirectTo: window.location.origin + '/account',
          },
        });
        if (authError) throw authError;
        setMessage(data.session
          ? 'Your account is ready. You are signed in.'
          : 'Check your email to confirm your account before signing in.');
      } else if (mode === 'reset') {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin + '/account',
        });
        if (authError) throw authError;
        setMessage('If that email belongs to an account, a password reset link will be sent.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        setMessage('You are signed in.');
      }
    } catch (err) {
      setError(err?.message || 'Authentication could not be completed.');
    } finally {
      setBusy(false);
    }
  }

  if (!supabaseConfigured) {
    return <div className="wb-auth-panel"><div className="wb-demo-banner"><b>Account service is not configured</b><p>Supabase connection settings are missing from this deployment.</p></div></div>;
  }

  if (session && mode !== 'update') {
    return <section className="wb-auth-panel">
      <div className="wb-auth-profile"><span className="wb-auth-avatar">☺</span><div><b>{profile?.display_name || session.user.user_metadata?.display_name || 'Wiggleberry member'}</b><small>{session.user.email}</small></div></div>
      <div className="wb-auth-roles"><span>Account status</span><b>Signed in</b></div>
      <div className="wb-auth-roles"><span>Access roles</span><b>{roles.length ? roles.join(', ') : 'Buyer'}</b></div>
      {application && <div className="wb-auth-roles"><span>Seller application</span><b>{application.status.replaceAll('_', ' ')}</b></div>}
      <p className="wb-auth-help">Role permissions are managed by the marketplace. An account cannot grant itself seller or admin access.</p>
      <button className="wb-primary-button" onClick={onSignOut}>Sign out</button>
    </section>;
  }

  return <section className="wb-auth-panel">
    <div className="wb-auth-tabs">
      <button className={mode === 'signin' ? 'selected' : ''} onClick={() => {setMode('signin');setError('');setMessage('');}}>Sign in</button>
      <button className={mode === 'signup' ? 'selected' : ''} onClick={() => {setMode('signup');setError('');setMessage('');}}>Create account</button>
    </div>
    <h2>{mode === 'signup' ? 'A little space of your own.' : mode === 'reset' ? 'Reset your password.' : mode === 'update' ? 'Choose a new password.' : 'Welcome back.'}</h2>
    <p className="wb-auth-help">Wiggleberry accounts are intended for adults managing learning resources and creator shops.</p>
    <div className="wb-social-auth" aria-label="Social sign in">
      <button type="button" className="wb-social-button" onClick={() => signInWithProvider('google')} disabled={busy}>
        <span className="wb-google-mark" aria-hidden="true">G</span> Continue with Google
      </button>
      <button type="button" className="wb-social-button wb-apple-button" onClick={() => signInWithProvider('apple')} disabled={busy}>
        <span className="wb-apple-mark" aria-hidden="true">●</span> Continue with Apple
      </button>
    </div>
    <div className="wb-auth-divider"><span>or use email</span></div>
    <form className="wb-demo-form" onSubmit={submit}>
      {mode === 'signup' && <label>Display name<input required maxLength="80" value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Your name"/></label>}
      {mode !== 'update' && <label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>}
      {mode !== 'reset' && <label>Password<input required type="password" minLength="8" autoComplete={mode === 'signup' || mode === 'update' ? 'new-password' : 'current-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>}
      {mode === 'signup' && <label className="wb-auth-check"><input type="checkbox" checked={adultConfirmed} onChange={e=>setAdultConfirmed(e.target.checked)}/> I confirm this account is managed by an adult.</label>}
      <button className="wb-primary-button" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset link' : 'Sign in'}</button>
    </form>
    {error && <p className="wb-form-error" role="alert">{error}</p>}
    {message && <p className="wb-form-success" role="status">{message}</p>}
    {mode === 'signin' && <button className="wb-auth-text-button" onClick={()=>{setMode('reset');setError('');setMessage('');}}>Forgot password?</button>}
    {mode === 'reset' && <button className="wb-auth-text-button" onClick={()=>{setMode('signin');setError('');setMessage('');}}>Back to sign in</button>}
  </section>;
}
