import React, { useState, useEffect, useCallback } from 'react';
import { Download, Trash2, Search, Images, Loader2 } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { fetchImageHistory, deleteImageById } from '../services/imageService';
import { useToast } from '../context/ToastContext';

export function MyImagesPage() {
  const { addToast } = useToast();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadImages = useCallback(async () => {
    if (!localStorage.getItem('pixelai_token')) {
      setImages([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await fetchImageHistory(1, 24);
      setImages(data.images || []);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to load image history', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const handleDelete = async (id) => {
    try {
      await deleteImageById(id);
      setImages((prev) => prev.filter((img) => img._id !== id));
      addToast('Image deleted from Cloudinary & history', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to delete image', 'error');
    }
  };

  const filtered = images.filter((img) =>
    img.originalFilename?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell title="My Images">
      <div className="space-y-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-on-surface-variant">
            {images.length} {images.length === 1 ? 'image' : 'images'} stored in Cloudinary
          </p>

          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search images..."
              className="w-full h-9 pl-9 pr-3 rounded-[8px] bg-surface-container border border-outline-variant text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-brand-violet"
            />
          </div>
        </div>

        {loading ? (
          <Card className="text-center py-16">
            <Loader2 className="h-8 w-8 text-brand-violet animate-spin mx-auto mb-3" />
            <p className="text-sm text-on-surface-variant">Loading your images...</p>
          </Card>
        ) : filtered.length === 0 ? (
          <Card className="text-center py-16">
            <Images className="h-10 w-10 text-on-surface-variant mx-auto mb-3" />
            <h3 className="text-base font-semibold text-on-surface">No images found</h3>
            <p className="text-xs text-on-surface-variant mt-1">
              {images.length === 0
                ? 'Upload an image in any tool to see it saved here.'
                : 'Try clearing your search.'}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((img) => (
              <Card key={img._id} className="p-3 flex flex-col justify-between gap-3">
                <img
                  src={img.originalImageUrl}
                  alt={img.originalFilename}
                  className="w-full h-44 object-contain rounded-[8px] bg-surface-container-low"
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-on-surface truncate">
                      {img.originalFilename}
                    </p>
                    <Badge variant="violet" className="mt-1 uppercase">
                      {img.format}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a href={img.originalImageUrl} download={img.originalFilename} target="_blank" rel="noreferrer">
                      <Button variant="secondary" size="icon" title="Download">
                        <Download className="h-4 w-4" />
                      </Button>
                    </a>
                    <Button
                      variant="danger"
                      size="icon"
                      title="Delete"
                      onClick={() => handleDelete(img._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
