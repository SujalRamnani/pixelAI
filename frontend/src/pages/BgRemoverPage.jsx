import React, { useState } from 'react';
import { Eraser, Download, RotateCcw, Sparkles } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ImageDropzone } from '../components/editor/ImageDropzone';
import { ComparisonSlider } from '../components/editor/ComparisonSlider';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { removeBackgroundApi } from '../services/imageService';

export function BgRemoverPage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useToast();
  const [image, setImage] = useState(null);
  const [processedUrl, setProcessedUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRemoveBg = async () => {
    if (!image) return;
    if ((user?.credits ?? 0) < 1) {
      addToast('Insufficient credits. Please upgrade your plan.', 'error');
      return;
    }

    if (!image?.file) {
      addToast('Please upload an image file first.', 'error');
      return;
    }

    try {
      setLoading(true);
      const data = await removeBackgroundApi(image.file, image.url);
      setProcessedUrl(data.processedImageUrl);
      if (typeof data.credits === 'number') {
        updateProfile({ credits: data.credits });
      }
      addToast('Background removed! 1 credit deducted.', 'success');
    } catch (err) {
      const msg = err.response?.data?.message || 'Background removal failed';
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="AI Background Remover">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 max-w-7xl">
        {/* Main Canvas */}
        <Card className="flex flex-col justify-center min-h-[420px]">
          {!image ? (
            <ImageDropzone onImageSelect={(img) => { setImage(img); setProcessedUrl(null); }} />
          ) : processedUrl ? (
            <ComparisonSlider
              beforeSrc={image.url}
              afterSrc={processedUrl}
              beforeLabel="Original"
              afterLabel="Transparent PNG"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <img
                src={image.url}
                alt={image.name}
                className="max-h-[420px] rounded-[8px] object-contain"
              />
            </div>
          )}
        </Card>

        {/* Inspector Panel */}
        <Card className="flex flex-col justify-between gap-6 h-fit">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-on-surface">AI Controls</h2>
              <Badge variant="violet">1 Credit</Badge>
            </div>
            <p className="text-xs text-on-surface-variant">
              Powered by ClearBackdrop API. Automatically isolates the foreground subject and exports a transparent PNG.
            </p>

            {image && (
              <div className="p-3 rounded-[8px] bg-surface-container-low border border-outline-variant text-xs space-y-1">
                <p className="text-on-surface font-medium truncate">{image.name}</p>
                <p className="font-mono text-on-surface-variant tabular-nums">
                  {image.width} × {image.height} px • {(image.size / 1024).toFixed(1)} KB
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <Button
              variant="primary"
              className="w-full"
              disabled={!image || loading}
              onClick={handleRemoveBg}
            >
              {loading ? (
                <>
                  <Sparkles className="h-4 w-4 animate-spin" />
                  Removing Background...
                </>
              ) : (
                <>
                  <Eraser className="h-4 w-4" />
                  Remove Background
                </>
              )}
            </Button>

            {processedUrl && (
              <a
                href={processedUrl}
                download={image.name.replace(/\.[^.]+$/, '-nobg.png')}
                target="_blank"
                rel="noreferrer"
                className="block"
              >
                <Button variant="secondary" className="w-full">
                  <Download className="h-4 w-4" />
                  Download PNG
                </Button>
              </a>
            )}

            {image && (
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => { setImage(null); setProcessedUrl(null); }}
              >
                <RotateCcw className="h-4 w-4" />
                Upload Another
              </Button>
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
