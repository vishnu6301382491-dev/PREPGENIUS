import React, { useState } from 'react';

function checkPasswordStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd)) score += 1;
  if (/[0-9]/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
  return score; // 0..4
}

export default function Signup({ onSignup, goToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [accept, setAccept] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e && e.preventDefault();
    setError('');
    if (!fullName || !email || !password) { setError('All fields are required'); return; }
    if (password !== confirm) { setError('Passwords do not match'); return; }
    if (!accept) { setError('Accept terms to continue'); return; }
    setLoading(true);
    setTimeout(() => {
      // Simulate account creation and auto-login with token
      const token = btoa(email + '::token');
      const profile = { email, fullName, id: 'u_' + Date.now(), verified: false };
      localStorage.setItem('pg_auth_token', token);
      sessionStorage.setItem('pg_auth_token', token);
      localStorage.setItem('pg_profile', JSON.stringify(profile));
      setLoading(false);
      onSignup({ token, profile });
    }, 1000);
  };

  const strength = checkPasswordStrength(password);

  return (
    <div style={{ maxWidth: 640, margin: '2rem auto' }}>
      <div className="glass-card">
        <h2>Create your account</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Start preparing with one account — fast signup.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full name</label>
            <input className="form-input" value={fullName} onChange={e=>setFullName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input className="form-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <div style={{ marginTop: '.4rem', fontSize: '.85rem' }}>Strength: {['Very Weak','Weak','Medium','Strong','Very Strong'][strength]}</div>
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input className="form-input" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
          </div>

          <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center', marginBottom: '1rem' }}>
            <input type="checkbox" checked={accept} onChange={e=>setAccept(e.target.checked)} />
            <label>I accept the <a href="#">Terms & Conditions</a></label>
          </div>

          {error && <div style={{ color: 'var(--color-danger)', marginBottom: '0.5rem' }}>{error}</div>}

          <div style={{ display: 'flex', gap: '.5rem' }}>
            <button className="btn btn-primary" disabled={loading} type="submit">{loading ? 'Creating...' : 'Create account'}</button>
            <button type="button" onClick={goToLogin} className="btn btn-secondary">Already have an account</button>
          </div>
        </form>
      </div>
    </div>
  );
}
