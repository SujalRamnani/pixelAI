import React, { useState } from 'react';
import { Sliders, Download, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { RangeSlider } from '../components/common/RangeSlider';
import { ImageDropzone } from '../components/editor/ImageDropzone';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const DEFAULT_FILTERS = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  blur: 0,
};

export function FiltersPage() {
  const { deductCredit, addHistoryImage } = useAuth();
  const { addToast } = useToast();
  const [image, setImage] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [savedUrl, setSavedUrl] = useState(null);

  const filterCss = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px)`;

  const handleApply = () => {
    if (!image) return;
    if (!deductCredit(1)) {
      addToast('Insufficient credits. Please upgrade your plan.', 'error');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    ctx.filter = filterCss;
    const el = new Image();
    el.onload = () => {
      ctx.drawImage(el, 0, 0);
      const url = canvas.toDataURL(image.type);
      setSavedUrl(url);
      addHistoryImage({
        name: `filtered-${image.name}`,
        processedUrl: url,
        operation: 'filter',
      });
      addToast('Filters applied & saved to history!', 'success');
    };
    el.src = image.url;
  };

  return (
    <AppShell title="Image Filters">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 max-w-7xl">
        <Card className="flex flex-col items-center justify-center min-h-[420px]">
          {!image ? (
            <ImageDropzone onImageSelect={(img) => { setImage(img); setSavedUrl(null); }} />
          ) : (
            <img
              src={image.url}
              alt={image.name}
              style={{ filter: filterCss }}
              className="max-h-[420px] rounded-[8px] object-contain transition-all duration-100"
            />
          )}
        </Card>

        <Card className="space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-on-surface">Adjustments</h2>
            <Badge variant="violet">1 Credit</Badge>
          </div>

          <RangeSlider
            label="Brightness"
            value={filters.brightness}
            min={20}
            max={200}
            unit="%"
            onChange={(v) => setFilters((f) => ({ ...f, brightness: v }))}
          />
          <RangeSlider
            label="Contrast"
            value={filters.contrast}
            min={20}
            max={200}
            unit="%"
            onChange={(v) => setFilters((f) => ({ ...f, contrast: v }))}
          />
          <RangeSlider
            label="Saturation"
            value={filters.saturate}
            min={0}
            max={200}
            unit="%"
            onChange={(v) => setFilters((f) => ({ ...f, saturate: v }))}
          />
          <RangeSlider
            label="Grayscale"
            value={filters.grayscale}
            min={0}
            max={100}
            unit="%"
            onChange={(v) => setFilters((f) => ({ ...f, grayscale: v }))}
          />
          <RangeSlider
            label="Blur"
            value={filters.blur}
            min={0}
            max={10}
            unit="px"
            onChange={(v) => setFilters((f) => ({ ...f, blur: v }))}
          />

          <div className="space-y-2.5 pt-2">
            <Button variant="primary" className="w-full" disabled={!image} onClick={handleApply}>
              <Sliders className="h-4 w-4" />
              Apply & Save
            </Button>
            {savedUrl && (
              <a href={savedUrl} download={`filtered-${image.name}`} className="block">
                <Button variant="secondary" className="w-full">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </a>
            )}
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              <RotateCcw className="h-4 w-4" />
              Reset Sliders
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
