'use client';

import { useEffect, useRef, useState } from 'react';
import { usePhotoStore } from '@/lib/store';

interface CameraCaptureProps {
  onComplete: () => void;
}

export default function CameraCapture({ onComplete }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState('');

  const addPhoto = usePhotoStore((state) => state.addPhoto);
  const photos = usePhotoStore((state) => state.photos);

  useEffect(() => {
    let isMounted = true;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });

        if (isMounted && videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setCameraReady(true);
          };
        }
      } catch (err) {
        if (isMounted) {
          setError('Camera access denied. Please enable camera permissions.');
        }
      }
    };

    startCamera();

    return () => {
      isMounted = false;
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      capturePhoto();
      return;
    }

    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0);

    const photoData = canvasRef.current.toDataURL('image/jpeg', 0.9);
    addPhoto(photoData);
    setCountdown(null);

    if (photos.length >= 2) {
      setTimeout(onComplete, 500);
    }
  };

  const startCountdown = () => {
    setCountdown(3);
  };

  if (error) {
    return (
      <div className="neo-box p-8 border-neon-orange bg-dark-surface text-center">
        <p className="text-neon-orange font-mono mb-4">⚠ {error}</p>
        <button
          onClick={() => window.location.reload()}
          className="neo-button"
        >
          RETRY
        </button>
      </div>
    );
  }

  return (
    <div className="animate-slide-in space-y-6">
      {/* Camera Preview */}
      <div className="relative aspect-video bg-black border-4 border-neon-cyan rounded-lg overflow-hidden neo-box">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
        />

        {/* Countdown Overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="text-8xl font-black text-neon-pink animate-pulse-glow">
              {countdown}
            </div>
          </div>
        )}

        {/* Photo Counter */}
        <div className="absolute top-4 right-4 neo-box px-4 py-2 bg-dark-surface">
          <p className="font-mono font-bold text-neon-lime">
            {photos.length}/3
          </p>
        </div>
      </div>

      {/* Canvas (hidden) */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Controls */}
      <div className="flex gap-4 justify-center">
        {!cameraReady ? (
          <div className="neo-box px-6 py-3 text-neon-cyan font-mono">
            ⏳ Camera initializing...
          </div>
        ) : (
          <>
            <button
              onClick={startCountdown}
              disabled={countdown !== null || photos.length >= 3}
              className="neo-button flex-1 disabled:opacity-50"
            >
              {countdown !== null ? `WAIT... ${countdown}` : 'CAPTURE'}
            </button>

            {photos.length > 0 && (
              <button
                onClick={onComplete}
                className="neo-button secondary"
              >
                FINISH
              </button>
            )}
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="text-center text-sm text-gray-400 font-mono space-y-1">
        <p>📸 Capture {3 - photos.length} more photo{photos.length !== 2 ? 's' : ''}</p>
        <p>🎯 Face the camera and smile!</p>
      </div>
    </div>
  );
}
