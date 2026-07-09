'use client';

import { useRef, useState } from 'react';
import { usePhotoStore } from '@/lib/store';
import html2canvas from 'html2canvas';

interface PhotoCardGeneratorProps {
  onRetake: () => void;
}

// Frame presets dengan style neobrutalism
const FRAMES = [
  {
    id: 'gradient-pink',
    name: 'Neon Pink',
    gradient: 'from-neon-pink to-neon-orange',
    accent: 'neon-pink',
  },
  {
    id: 'gradient-cyan',
    name: 'Cyber Cyan',
    gradient: 'from-neon-cyan to-neon-lime',
    accent: 'neon-cyan',
  },
  {
    id: 'gradient-purple',
    name: 'Purple Haze',
    gradient: 'from-neon-purple to-neon-pink',
    accent: 'neon-purple',
  },
  {
    id: 'gradient-lime',
    name: 'Lime Rush',
    gradient: 'from-neon-lime to-neon-cyan',
    accent: 'neon-lime',
  },
];

const getFrameStyles = (frameId: string) => {
  const frame = FRAMES.find((f) => f.id === frameId);
  if (!frame) return FRAMES[0];
  return frame;
};

export default function PhotoCardGenerator({ onRetake }: PhotoCardGeneratorProps) {
  const photos = usePhotoStore((state) => state.photos);
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedFrame, setSelectedFrame] = useState(FRAMES[0].id);
  const [downloading, setDownloading] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const frameStyle = getFrameStyles(selectedFrame);

  const downloadCard = async () => {
    if (!cardRef.current) return;

    setDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0A0E27',
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `photocard-${Date.now()}.png`;
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download card. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const downloadIndividual = (photo: string, index: number) => {
    const link = document.createElement('a');
    link.href = photo;
    link.download = `photo-${index + 1}-${Date.now()}.jpg`;
    link.click();
  };

  if (!photos.length) {
    return (
      <div className="text-center neo-box p-8 border-neon-orange">
        <p className="text-neon-orange font-mono mb-4">No photos captured yet</p>
        <button onClick={onRetake} className="neo-button">
          TRY AGAIN
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Card Preview */}
      {showPreview && (
        <div className="flex justify-center">
          <div
            ref={cardRef}
            className="bg-dark-bg p-6 border-4 border-dark-border"
            style={{ width: '400px' }}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black gradient-text">PHOTOBOX</h2>
              <p className="text-xs text-neon-cyan font-mono">
                {new Date().toLocaleDateString()}
              </p>
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-1 gap-4 mb-6">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden border-4 bg-black neo-box`}
                  style={{
                    borderColor: frameStyle.accent === 'neon-pink' ? '#FF006E' :
                                frameStyle.accent === 'neon-cyan' ? '#00D9FF' :
                                frameStyle.accent === 'neon-purple' ? '#B537F2' : '#39FF14',
                  }}
                >
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 border-2 pointer-events-none"
                    style={{
                      borderColor: frameStyle.accent === 'neon-pink' ? 'rgba(255, 0, 110, 0.3)' :
                                  frameStyle.accent === 'neon-cyan' ? 'rgba(0, 217, 255, 0.3)' :
                                  frameStyle.accent === 'neon-purple' ? 'rgba(181, 55, 242, 0.3)' : 'rgba(57, 255, 20, 0.3)',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center border-t-3 border-dark-border pt-4">
              <p className="text-xs text-gray-400 font-mono">
                ✦ Virtual Photobox ✦
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Frame Selection */}
      <div className="neo-box p-6">
        <h3 className="text-lg font-bold mb-4 text-neon-lime">SELECT FRAME</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FRAMES.map((frame) => (
            <button
              key={frame.id}
              onClick={() => setSelectedFrame(frame.id)}
              className={`neo-box p-3 text-center text-sm font-bold transition-all ${
                selectedFrame === frame.id
                  ? 'border-neon-lime ring-2 ring-neon-lime'
                  : 'border-dark-border'
              }`}
            >
              {frame.name}
            </button>
          ))}
        </div>
      </div>

      {/* Individual Photos Download */}
      <div className="neo-box p-6 bg-dark-surface">
        <h3 className="text-lg font-bold mb-4 text-neon-cyan">INDIVIDUAL PHOTOS</h3>
        <div className="grid grid-cols-3 gap-3">
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => downloadIndividual(photo, index)}
              className="neo-box p-2 text-xs font-bold hover:border-neon-cyan transition-all"
            >
              📥 Photo {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Actions */}
      <div className="flex gap-4 justify-center flex-wrap">
        <button
          onClick={downloadCard}
          disabled={downloading}
          className="neo-button flex-1 min-w-fit disabled:opacity-50"
        >
          {downloading ? '⏳ GENERATING...' : '⬇️ DOWNLOAD CARD'}
        </button>

        <button
          onClick={onRetake}
          className="neo-button secondary flex-1 min-w-fit"
        >
          🔄 RETAKE
        </button>

        <button
          onClick={() => setShowPreview(!showPreview)}
          className="neo-button text-sm"
        >
          {showPreview ? '👁️ HIDE' : '👁️ SHOW'}
        </button>
      </div>

      {/* Info */}
      <div className="text-center text-xs text-gray-400 space-y-2 font-mono">
        <p>💾 Download as PNG or share individual photos</p>
        <p>🎨 Perfect for printing or social media</p>
      </div>
    </div>
  );
}
