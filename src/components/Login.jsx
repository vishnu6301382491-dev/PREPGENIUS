import React, { useState } from 'react';

export default function Login({ onLogin, goToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(true);

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    setError('');
    if (!email || !password) { setError('Email and password are required'); return; }
    setLoading(true);
    // Simulate server auth and JWT
    setTimeout(() => {
      const fakeToken = btoa(email + '::token');
      const profile = { email, fullName: email.split('@')[0], id: 'u_' + Date.now() };
      if (remember) localStorage.setItem('pg_auth_token', fakeToken);
      sessionStorage.setItem('pg_auth_token', fakeToken);
      localStorage.setItem('pg_profile', JSON.stringify(profile));
      setLoading(false);
      onLogin({ token: fakeToken, profile });
    }, 900);
  };

  return (
    <div style={{ maxWidth: 540, margin: '2rem auto' }}>
      <div className="glass-card">
        <h2>Welcome back</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Sign in to continue to PrepGenius</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input className="form-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <input className="form-input" type={showPwd ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} />
              <button type="button" onClick={()=>setShowPwd(s=>!s)} style={{ position: 'absolute', right: 8, top: 8 }} className="btn btn-secondary">{showPwd? 'Hide' : 'Show'}</button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} /> Remember me</label>
            <a href="#" onClick={(e)=>{ e.preventDefault(); alert('Password reset flow not implemented in demo.'); }}>Forgot Password?</a>
          </div>

          {error && <div style={{ color: 'var(--color-danger)', marginBottom: '0.5rem' }}>{error}</div>}

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-primary" disabled={loading} type="submit">{loading ? 'Signing in...' : 'Sign in'}</button>
            <button type="button" onClick={goToSignup} className="btn btn-secondary">Create account</button>
          </div>

          <div style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Or continue with
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '.5rem' }}>
              <button className="btn btn-secondary" onClick={(e)=>{ e.preventDefault(); alert('Google OAuth not wired in demo.'); }}>Google</button>
              <button className="btn btn-secondary" onClick={(e)=>{ e.preventDefault(); alert('GitHub OAuth not wired in demo.'); }}>GitHub</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
