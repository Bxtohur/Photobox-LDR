'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePhotoStore } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const setSessionId = usePhotoStore((state) => state.setSessionId);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      setSessionId(data.sessionId);
      router.push('/dashboard');
    } catch (err) {
      setError('Connection error');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-neon-pink/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-52 h-52 bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md z-10 animate-slide-in">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-2 gradient-text">PHOTOBOX</h1>
          <p className="text-neon-cyan text-sm font-mono">VIRTUAL BOOTH v1.0</p>
        </div>

        {/* Login Card */}
        <form
          onSubmit={handleLogin}
          className="neo-box p-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-bold text-neon-lime mb-3">
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter session password"
              className="neo-input w-full"
              disabled={loading}
            />
            <p className="text-xs text-gray-400 mt-2 font-mono">
              Hint: Default is &apos;photobox2024&apos;
            </p>
          </div>

          {error && (
            <div className="bg-neon-orange/20 border-2 border-neon-orange p-3 text-neon-orange text-sm font-mono">
              × {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="neo-button w-full disabled:opacity-50"
          >
            {loading ? 'AUTHENTICATING...' : 'ENTER BOOTH'}
          </button>
        </form>

        {/* Info */}
        <div className="mt-8 text-center text-xs text-gray-500 space-y-2">
          <p>🎭 Real-time collaborative photo booth</p>
          <p>💾 Frame design • 📥 Download photos</p>
        </div>
      </div>
    </div>
  );
}
