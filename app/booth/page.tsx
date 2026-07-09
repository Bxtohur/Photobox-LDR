'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePhotoStore } from '@/lib/store';
import PhotoCardGenerator from '@/components/PhotoCardGenerator';
import CameraCapture from '@/components/CameraCapture';

export default function BoothPage() {
  const router = useRouter();
  const isAuthenticated = usePhotoStore((state) => state.isAuthenticated);
  const resetCapture = usePhotoStore((state) => state.resetCapture);

  const [phase, setPhase] = useState<'standby' | 'capturing' | 'review'>('standby');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleStartCapture = () => {
    resetCapture();
    setPhase('capturing');
  };

  const handleCaptureComplete = () => {
    setPhase('review');
  };

  const handleRetake = () => {
    resetCapture();
    setPhase('standby');
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="p-6 border-b-4 border-dark-border bg-dark-surface">
          <div className="flex justify-between items-center max-w-6xl mx-auto">
            <div>
              <h1 className="text-3xl font-black gradient-text">PHOTO BOOTH</h1>
              <p className="text-neon-cyan text-xs font-mono">{phase.toUpperCase()}</p>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="neo-button text-sm"
            >
              BACK
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="w-full max-w-6xl">
            {phase === 'standby' && (
              <div className="text-center space-y-8 animate-slide-in">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black gradient-text">READY?</h2>
                  <p className="text-gray-300 text-lg">
                    Capture 3 photos for your photocard
                  </p>
                </div>
                <button
                  onClick={handleStartCapture}
                  className="neo-button mx-auto text-xl px-12 py-6"
                >
                  START CAPTURE
                </button>
              </div>
            )}

            {phase === 'capturing' && (
              <CameraCapture onComplete={handleCaptureComplete} />
            )}

            {phase === 'review' && (
              <PhotoCardGenerator onRetake={handleRetake} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
