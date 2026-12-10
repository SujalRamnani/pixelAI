import React, { useState } from 'react';
import { Minimize2, Download, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { RangeSlider } from '../components/common/RangeSlider';
import { ImageDropzone } from '../components/editor/ImageDropzone';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function CompressorPage() {
  const { deductCredit, addHistoryImage } = useAuth();
  const { addToast } = useToast();
  const [image, setImage] = useState(null);
  const [quality, setQuality] = useState(75);
  const [compressedUrl, setCompressedUrl] = useState(null);
  const [compressedSize, setCompressedSize] = useState(null);

  const handleCompress = () => {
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
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          setCompressedUrl(url);
          setCompressedSize(blob.size);
          addHistoryImage({
            name: `compressed-${image.name}`,
            processedUrl: url,
            operation: 'compress',
          });
          addToast('Image compressed successfully!', 'success');
        },
        'image/jpeg',
        quality / 100
      );
    };
    el.src = image.url;
  };

  return (
    <AppShell title="Image Compressor">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 max-w-7xl">
        <Card className="flex flex-col items-center justify-center min-h-[420px]">
          {!image ? (
            <ImageDropzone onImageSelect={(img) => { setImage(img); setCompressedUrl(null); setCompressedSize(null); }} />
          ) : (
            <img
              src={compressedUrl || image.url}
              alt={image.name}
              className="max-h-[420px] rounded-[8px] object-contain"
            />
          )}
        </Card>

        <Card className="space-y-5 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-on-surface">Compression</h2>
            <Badge variant="violet">1 Credit</Badge>
          </div>

          <RangeSlider
            label="Quality"
            value={quality}
            min={10}
            max={100}
            unit="%"
            onChange={setQuality}
          />

          {image && (
            <div className="p-3 rounded-[8px] bg-surface-container-low border border-outline-variant text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Original Size:</span>
                <span className="font-mono text-on-surface tabular-nums">
                  {(image.size / 1024).toFixed(1)} KB
                </span>
              </div>
              {compressedSize !== null && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Compressed Size:</span>
                  <span className="font-mono text-success tabular-nums">
                    {(compressedSize / 1024).toFixed(1)} KB
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2.5">
            <Button variant="primary" className="w-full" disabled={!image} onClick={handleCompress}>
              <Minimize2 className="h-4 w-4" />
              Compress Image
            </Button>
            {compressedUrl && (
              <a href={compressedUrl} download={`compressed-${image.name}`} className="block">
                <Button variant="secondary" className="w-full">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </a>
            )}
            {image && (
              <Button variant="ghost" className="w-full" onClick={() => { setImage(null); setCompressedUrl(null); }}>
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
