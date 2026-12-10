import React, { useState } from 'react';
import { RefreshCw, Download, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ImageDropzone } from '../components/editor/ImageDropzone';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const FORMATS = [
  { id: 'image/png', ext: 'png', label: 'PNG' },
  { id: 'image/jpeg', ext: 'jpg', label: 'JPG' },
  { id: 'image/webp', ext: 'webp', label: 'WebP' },
];

export function ConverterPage() {
  const { deductCredit, addHistoryImage } = useAuth();
  const { addToast } = useToast();
  const [image, setImage] = useState(null);
  const [target, setTarget] = useState(FORMATS[2]); // Default WebP
  const [convertedUrl, setConvertedUrl] = useState(null);

  const handleConvert = () => {
    if (!image) return;
    if (!deductCredit(1)) {
      addToast('Insufficient credits. Please upgrade your plan.', 'error');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    const el = new Image();
    el.onload = () => {
      ctx.drawImage(el, 0, 0);
      const url = canvas.toDataURL(target.id, 0.92);
      setConvertedUrl(url);
      addHistoryImage({
        name: image.name.replace(/\.[^.]+$/, `.${target.ext}`),
        processedUrl: url,
        operation: 'convert',
      });
      addToast(`Converted to ${target.label}!`, 'success');
    };
    el.src = image.url;
  };

  return (
    <AppShell title="Format Converter">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 max-w-7xl">
        <Card className="flex flex-col items-center justify-center min-h-[420px]">
          {!image ? (
            <ImageDropzone onImageSelect={(img) => { setImage(img); setConvertedUrl(null); }} />
          ) : (
            <img
              src={convertedUrl || image.url}
              alt={image.name}
              className="max-h-[420px] rounded-[8px] object-contain"
            />
          )}
        </Card>

        <Card className="space-y-5 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-on-surface">Target Format</h2>
            <Badge variant="violet">1 Credit</Badge>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {FORMATS.map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setTarget(fmt)}
                className={`py-2.5 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer ${
                  target.id === fmt.id
                    ? 'bg-primary-container/60 text-on-primary-container border-brand-violet'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            <Button variant="primary" className="w-full" disabled={!image} onClick={handleConvert}>
              <RefreshCw className="h-4 w-4" />
              Convert to {target.label}
            </Button>
            {convertedUrl && (
              <a
                href={convertedUrl}
                download={image.name.replace(/\.[^.]+$/, `.${target.ext}`)}
                className="block"
              >
                <Button variant="secondary" className="w-full">
                  <Download className="h-4 w-4" />
                  Download {target.label}
                </Button>
              </a>
            )}
            {image && (
              <Button variant="ghost" className="w-full" onClick={() => { setImage(null); setConvertedUrl(null); }}>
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
