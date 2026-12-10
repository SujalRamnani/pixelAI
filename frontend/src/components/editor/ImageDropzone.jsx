import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '../common/Button';
import { uploadImageToCloud } from '../../services/imageService';
import { useToast } from '../../context/ToastContext';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function ImageDropzone({ onImageSelect, className = '' }) {
  const inputRef = useRef(null);
  const { addToast } = useToast();
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const validateAndLoad = async (file) => {
    setError('');
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Unsupported file type. Please upload JPG, PNG, or WebP.');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError('File exceeds 10 MB limit. Please choose a smaller image.');
      return;
    }

    const localUrl = URL.createObjectURL(file);
    let cloudImage = null;

    if (localStorage.getItem('pixelai_token')) {
      try {
        setUploading(true);
        setProgress(0);
        cloudImage = await uploadImageToCloud(file, setProgress);
        addToast('Image uploaded to Cloudinary', 'success');
      } catch (err) {
        const msg = err.response?.data?.message || 'Cloud upload failed; using local preview';
        addToast(msg, 'error');
      } finally {
        setUploading(false);
      }
    }

    const img = new Image();
    img.onload = () => {
      onImageSelect({
        id: cloudImage?._id,
        file,
        url: cloudImage?.originalImageUrl || localUrl,
        name: cloudImage?.originalFilename || file.name,
        size: cloudImage?.fileSize || file.size,
        type: file.type,
        width: cloudImage?.width || img.naturalWidth,
        height: cloudImage?.height || img.naturalHeight,
      });
    };
    img.src = localUrl;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    validateAndLoad(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      className={`rounded-lg border-2 border-dashed transition-colors duration-150 p-8 sm:p-12 flex flex-col items-center justify-center text-center bg-surface-container-low ${
        dragActive
          ? 'border-brand-violet bg-primary-container/20'
          : 'border-outline-variant hover:border-outline'
      } ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => validateAndLoad(e.target.files?.[0])}
      />
      <div className="h-12 w-12 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-brand-violet mb-4">
        {uploading ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <UploadCloud className="h-6 w-6" />
        )}
      </div>
      <h3 className="text-base font-semibold text-on-surface">
        {uploading ? `Uploading... ${progress}%` : 'Drag & drop your image here'}
      </h3>
      <p className="text-xs text-on-surface-variant mt-1 mb-5">
        Supports JPG, PNG, WebP up to 10 MB
      </p>
      <Button
        variant="secondary"
        size="md"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        <ImageIcon className="h-4 w-4" />
        Browse File
      </Button>

      {error && (
        <div className="mt-4 flex items-center gap-2 text-xs text-error bg-error/10 border border-error/30 px-3 py-2 rounded-[8px]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
