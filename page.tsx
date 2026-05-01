'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({
    full_name: '', email: '', phone: '', password: '', confirm_password: ''
  });
  const [mode, setMode] = useState<'home' | 'login' | 'signup'>('home');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (signupData.password !== signupData.confirm_password) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');
      setSuccess(`Account created! Your account number: ${data.account_number}`);
      setTimeout(() => { setMode('login'); setSuccess(''); }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      {/* Background effects */}
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(30,45,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30,45,74,0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px', pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column',
        minHeight: '100vh'
      }}>
        {/* Navbar */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 40px', borderBottom: '1px solid var(--border)',
          background: 'rgba(10,15,30,0.8)', backdropFilter: 'blur(20px)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', fontWeight: '800', color: 'white'
            }}>B</div>
            <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text)' }}>BankApp</span>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => { setMode('login'); setError(''); }}
              style={{
                padding: '10px 24px', borderRadius: '10px', border: '1px solid var(--border)',
                background: 'transparent', color: 'var(--text2)', cursor: 'pointer',
                fontFamily: 'Sora, sans-serif', fontSize: '14px', fontWeight: '600',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--accent)'; (e.target as HTMLButtonElement).style.color = 'var(--text)'; }}
              onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.target as HTMLButtonElement).style.color = 'var(--text2)'; }}
            >Log In</button>
            <button onClick={() => { setMode('signup'); setError(''); }}
              className="btn-primary" style={{ width: 'auto', padding: '10px 24px' }}>
              Sign Up
            </button>
          </div>
        </nav>

        {/* Main Content */}
        {mode === 'home' && (
          <main style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: '60px 20px', textAlign: 'center'
          }}>
            <div style={{ animation: 'fadeUp 0.6s ease forwards', maxWidth: '700px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '8px 18px', borderRadius: '20px',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                marginBottom: '28px', fontSize: '13px', color: 'var(--accent)', fontWeight: '600'
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
                Secure • Fast • Reliable
              </div>

              <h1 style={{
                fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: '800',
                lineHeight: '1.05', marginBottom: '24px',
                background: 'linear-gradient(135deg, #fff 30%, var(--accent) 70%, var(--accent2))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Banking for the<br />Digital Age
              </h1>

              <p style={{ fontSize: '18px', color: 'var(--text2)', marginBottom: '44px', lineHeight: '1.7' }}>
                Transfer money, pay bills, load mobile credit, and manage your finances —
                all in one beautifully designed platform.
              </p>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => setMode('signup')} className="btn-primary"
                  style={{ width: 'auto', padding: '16px 40px', fontSize: '16px' }}>
                  Open Free Account →
                </button>
                <button onClick={() => setMode('login')}
                  style={{
                    padding: '16px 40px', borderRadius: '12px', border: '1px solid var(--border)',
                    background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer',
                    fontFamily: 'Sora, sans-serif', fontSize: '16px', fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--accent)'; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--border)'; }}
                >Sign In</button>
              </div>

              {/* Feature pills */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap' }}>
                {[
                  { icon: '💸', label: 'Instant Transfers' },
                  { icon: '📱', label: 'Mobile Load' },
                  { icon: '📊', label: 'Analytics' },
                  { icon: '🔔', label: 'Notifications' },
                  { icon: '⏰', label: 'Scheduled Payments' },
                ].map(f => (
                  <div key={f.label} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 18px', borderRadius: '30px',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    fontSize: '13px', color: 'var(--text2)', fontWeight: '500'
                  }}>
                    <span>{f.icon}</span> {f.label}
                  </div>
                ))}
              </div>
            </div>
          </main>
        )}

        {/* Login Modal */}
        {mode === 'login' && (
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '40px 20px', animation: 'fadeUp 0.4s ease'
          }}>
            <div style={{
              width: '100%', maxWidth: '420px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '24px', padding: '40px', boxShadow: '0 24px 64px rgba(0,0,0,0.4)'
            }}>
              <button onClick={() => setMode('home')} style={{
                background: 'none', border: 'none', color: 'var(--text2)',
                cursor: 'pointer', marginBottom: '24px', fontSize: '14px', fontFamily: 'Sora, sans-serif',
                display: 'flex', alignItems: 'center', gap: '6px', padding: 0
              }}>← Back</button>

              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Welcome back</h2>
                <p style={{ color: 'var(--text2)', fontSize: '14px' }}>Sign in to your BankApp account</p>
              </div>

              {error && (
                <div style={{
                  padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                  color: '#ef4444', fontSize: '14px'
                }}>{error}</div>
              )}

              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Email Address</label>
                  <input
                    className="input-field"
                    type="email" required
                    placeholder="ali@demo.com"
                    value={loginData.email}
                    onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Password</label>
                  <input
                    className="input-field"
                    type="password" required
                    placeholder="••••••••"
                    value={loginData.password}
                    onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
                  {loading ? 'Signing in...' : 'Sign In →'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text2)' }}>
                No account?{' '}
                <button onClick={() => { setMode('signup'); setError(''); }}
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'Sora, sans-serif', fontSize: '14px', fontWeight: '600' }}>
                  Create one
                </button>
              </p>
            </div>
          </div>
        )}

        {/* Signup Modal */}
        {mode === 'signup' && (
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '40px 20px', animation: 'fadeUp 0.4s ease'
          }}>
            <div style={{
              width: '100%', maxWidth: '460px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '24px', padding: '40px', boxShadow: '0 24px 64px rgba(0,0,0,0.4)'
            }}>
              <button onClick={() => setMode('home')} style={{
                background: 'none', border: 'none', color: 'var(--text2)',
                cursor: 'pointer', marginBottom: '24px', fontSize: '14px', fontFamily: 'Sora, sans-serif',
                display: 'flex', alignItems: 'center', gap: '6px', padding: 0
              }}>← Back</button>

              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Create Account</h2>
                <p style={{ color: 'var(--text2)', fontSize: '14px' }}>Join BankApp — it&apos;s free</p>
              </div>

              {error && (
                <div style={{
                  padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                  color: '#ef4444', fontSize: '14px'
                }}>{error}</div>
              )}

              {success && (
                <div style={{
                  padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
                  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                  color: 'var(--green)', fontSize: '14px'
                }}>{success}</div>
              )}

              <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Full Name</label>
                  <input className="input-field" type="text" required placeholder="Ali Hassan"
                    value={signupData.full_name}
                    onChange={e => setSignupData({ ...signupData, full_name: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Email Address</label>
                  <input className="input-field" type="email" required placeholder="ali@example.com"
                    value={signupData.email}
                    onChange={e => setSignupData({ ...signupData, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Phone Number</label>
                  <input className="input-field" type="tel" required placeholder="03001234567"
                    value={signupData.phone}
                    onChange={e => setSignupData({ ...signupData, phone: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Password</label>
                  <input className="input-field" type="password" required placeholder="Min. 8 characters"
                    value={signupData.password}
                    onChange={e => setSignupData({ ...signupData, password: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text2)', marginBottom: '8px', fontWeight: '600' }}>Confirm Password</label>
                  <input className="input-field" type="password" required placeholder="Re-enter password"
                    value={signupData.confirm_password}
                    onChange={e => setSignupData({ ...signupData, confirm_password: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
                  {loading ? 'Creating Account...' : 'Create Account →'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text2)' }}>
                Already have an account?{' '}
                <button onClick={() => { setMode('login'); setError(''); }}
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'Sora, sans-serif', fontSize: '14px', fontWeight: '600' }}>
                  Sign In
                </button>
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{
          textAlign: 'center', padding: '24px',
          borderTop: '1px solid var(--border)', color: 'var(--text3)', fontSize: '13px'
        }}>
          © 2025 BankApp. All rights reserved. • Secure Banking Platform
        </footer>
      </div>
    </div>
  );
}
