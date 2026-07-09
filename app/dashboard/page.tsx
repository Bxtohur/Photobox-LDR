'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePhotoStore } from '@/lib/store';
import { generateToken } from '@/lib/auth';

export default function DashboardPage() {
  const router = useRouter();
  const sessionId = usePhotoStore((state) => state.sessionId);
  const isAuthenticated = usePhotoStore((state) => state.isAuthenticated);
  const clearAuth = usePhotoStore((state) => state.clearAuth);
  
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [matched, setMatched] = useState(false);
  const [matchedWith, setMatchedWith] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const generateNewToken = () => {
    const newToken = generateToken();
    setToken(newToken);
    setShowToken(true);
    setMatched(false);
  };

  const matchToken = async () => {
    if (!token || token.length !== 6) return;
    
    setChecking(true);
    try {
      const res = await fetch('/api/token/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, token }),
      });

      const data = await res.json();

      if (data.matched) {
        setMatched(true);
        setMatchedWith(data.matchedWith);
      }
    } catch (error) {
      console.error('Match failed:', error);
    } finally {
      setChecking(false);
    }
  };

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  const handleStartPhotoBooth = () => {
    if (matched && matchedWith) {
      router.push('/booth');
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-dark-bg p-4">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black gradient-text">DASHBOARD</h1>
            <p className="text-neon-cyan text-sm font-mono">Session: {sessionId?.slice(0, 8)}...</p>
          </div>
          <button
            onClick={handleLogout}
            className="neo-button text-sm"
          >
            EXIT
          </button>
        </div>

        {/* Token Section */}
        <div className="neo-box p-8 mb-6 animate-slide-in">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-neon-lime">●</span>
            MATCH WITH PARTNER
          </h2>

          {!showToken ? (
            <button
              onClick={generateNewToken}
              className="neo-button w-full secondary"
            >
              GENERATE PAIRING TOKEN
            </button>
          ) : (
            <div className="space-y-4">
              <div className="bg-dark-bg border-3 border-neon-lime p-4">
                <p className="text-xs text-gray-400 mb-2">YOUR TOKEN</p>
                <p className="text-4xl font-black tracking-widest text-neon-lime font-mono">
                  {token}
                </p>
              </div>

              <p className="text-sm text-gray-300">
                Share this token with your partner. Enter the same token on their device to match.
              </p>

              <input
                type="text"
                placeholder="Enter partner's token here"
                maxLength={6}
                className="neo-input w-full uppercase"
                onChange={(e) => setToken(e.target.value.toUpperCase())}
                value={token}
              />

              <button
                onClick={matchToken}
                disabled={token.length !== 6 || checking}
                className="neo-button w-full disabled:opacity-50"
              >
                {checking ? 'CHECKING...' : 'MATCH TOKENS'}
              </button>
            </div>
          )}
        </div>

        {/* Status */}
        {matched && (
          <div className="neo-box p-8 mb-6 border-neon-lime bg-dark-surface animate-slide-in">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">✓</span>
              <h3 className="text-xl font-bold text-neon-lime">MATCHED!</h3>
            </div>
            <p className="text-sm text-gray-300 mb-6">
              You are now paired with another user. Ready to capture photos together?
            </p>
            <button
              onClick={handleStartPhotoBooth}
              className="neo-button w-full"
            >
              START PHOTO BOOTH
            </button>
          </div>
        )}

        {!matched && showToken && (
          <div className="neo-box p-6 bg-dark-surface border-neon-orange text-center">
            <p className="text-sm text-neon-orange font-mono">
              ⏳ Waiting for partner to enter your token...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
