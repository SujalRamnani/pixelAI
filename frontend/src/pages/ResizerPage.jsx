import React, { useState } from 'react';
import { Maximize2, Download, Lock, Unlock, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ImageDropzone } from '../components/editor/ImageDropzone';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const PRESETS = [
  { label: 'Instagram Square', w: 1080, h: 1080 },
  { label: 'YouTube Thumbnail', w: 1280, h: 720 },
  { label: 'Story / Reel', w: 1080, h: 1920 },
];

export function ResizerPage() {
  const { deductCredit, addHistoryImage } = useAuth();
  const { addToast } = useToast();
  const [image, setImage] = useState(null);
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [lockAspect, setLockAspect] = useState(true);
  const [processedUrl, setProcessedUrl] = useState(null);

  const handleSelect = (img) => {
    setImage(img);
    setWidth(img.width);
    setHeight(img.height);
    setProcessedUrl(null);
  };

  const handleWidthChange = (val) => {
    const w = Math.max(1, Number(val) || 1);
    setWidth(w);
    if (lockAspect && image) {
      setHeight(Math.round((w / image.width) * image.height));
    }
  };

  const handleHeightChange = (val) => {
    const h = Math.max(1, Number(val) || 1);
    setHeight(h);
    if (lockAspect && image) {
      setWidth(Math.round((h / image.height) * image.width));
    }
  };

  const handleResize = () => {
    if (!image) return;
    if (!deductCredit(1)) {
      addToast('Insufficient credits. Please upgrade your plan.', 'error');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const el = new Image();
    el.onload = () => {
      ctx.drawImage(el, 0, 0, width, height);
      const url = canvas.toDataURL(image.type);
      setProcessedUrl(url);
      addHistoryImage({
        name: `resized-${width}x${height}-${image.name}`,
        processedUrl: url,
        operation: 'resize',
      });
      addToast(`Resized to ${width}×${height} px`, 'success');
    };
    el.src = image.url;
  };

  return (
    <AppShell title="Image Resizer">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 max-w-7xl">
        <Card className="flex flex-col items-center justify-center min-h-[420px]">
          {!image ? (
            <ImageDropzone onImageSelect={handleSelect} />
          ) : (
            <img
              src={processedUrl || image.url}
              alt={image.name}
              className="max-h-[420px] rounded-[8px] object-contain"
            />
          )}
        </Card>

        <Card className="space-y-5 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-on-surface">Dimensions</h2>
            <Badge variant="violet">1 Credit</Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-on-surface-variant mb-1">Width (px)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(e.target.value)}
                className="w-full h-9 px-3 rounded-[8px] bg-surface-container-low border border-outline-variant text-sm font-mono tabular-nums text-on-surface focus:outline-none focus:border-brand-violet"
              />
            </div>
            <div>
              <label className="block text-xs text-on-surface-variant mb-1">Height (px)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => handleHeightChange(e.target.value)}
                className="w-full h-9 px-3 rounded-[8px] bg-surface-container-low border border-outline-variant text-sm font-mono tabular-nums text-on-surface focus:outline-none focus:border-brand-violet"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLockAspect(!lockAspect)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-[8px] bg-surface-container-low border border-outline-variant text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            {lockAspect ? <Lock className="h-3.5 w-3.5 text-brand-violet" /> : <Unlock className="h-3.5 w-3.5" />}
            <span>{lockAspect ? 'Aspect Ratio Locked' : 'Aspect Ratio Unlocked'}</span>
          </button>

          <div className="space-y-2">
            <span className="text-xs font-medium text-on-surface-variant">Presets</span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => { setWidth(p.w); setHeight(p.h); }}
                  className="px-2.5 py-1.5 rounded-[6px] bg-surface-container-low border border-outline-variant text-xs text-on-surface-variant hover:text-on-surface hover:border-brand-violet/50 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <Button variant="primary" className="w-full" disabled={!image} onClick={handleResize}>
              <Maximize2 className="h-4 w-4" />
              Resize Image
            </Button>
            {processedUrl && (
              <a href={processedUrl} download={`resized-${width}x${height}-${image.name}`} className="block">
                <Button variant="secondary" className="w-full">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </a>
            )}
            {image && (
              <Button variant="ghost" className="w-full" onClick={() => { setImage(null); setProcessedUrl(null); }}>
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
