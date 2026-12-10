import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eraser,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  Images,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { getCreditBalance } from '../services/creditService';

const QUICK_TOOLS = [
  { to: '/bg-remover', title: 'Background Remover', desc: 'AI transparent PNG', icon: Eraser },
  { to: '/resizer', title: 'Image Resizer', desc: 'Presets & custom px', icon: Maximize2 },
  { to: '/compressor', title: 'Image Compressor', desc: 'Reduce file size', icon: Minimize2 },
  { to: '/filters', title: 'Image Filters', desc: 'Studio adjustments', icon: Sliders },
  { to: '/converter', title: 'Format Converter', desc: 'JPG, PNG, WebP', icon: RefreshCw },
];

export function DashboardPage() {
  const { user, images, updateProfile } = useAuth();
  const [loadingCredits, setLoadingCredits] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('pixelai_token')) return;
    setLoadingCredits(true);
    getCreditBalance()
      .then((data) => {
        if (typeof data.credits === 'number') {
          updateProfile({ credits: data.credits, plan: data.plan });
        }
      })
      .catch(() => {})
      .finally(() => setLoadingCredits(false));
  }, []);

  return (
    <AppShell title="Overview">
      <div className="space-y-6 max-w-6xl">
        {/* Welcome & Credits Banner */}
        <Card variant="low" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2">
              <Sparkles className="h-3 w-3 text-brand-violet" />
              <span className="capitalize">{user?.plan || 'free'} Plan</span>
            </Badge>
            <h2 className="text-xl font-bold text-on-surface">
              Welcome back, {user?.name || 'Creator'}
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              You have{' '}
              <span className="font-mono text-on-surface font-semibold tabular-nums">
                {user?.credits ?? 0}
              </span>{' '}
              processing credits remaining.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/bg-remover">
              <Button variant="primary">New AI Edit</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary">Upgrade Plan</Button>
            </Link>
          </div>
        </Card>

        {/* Quick Tools */}
        <div>
          <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
            Editing Tools
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_TOOLS.map(({ to, title, desc, icon: Icon }) => (
              <Link key={to} to={to}>
                <Card variant="interactive" className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-10 w-10 rounded-[8px] bg-primary-container/60 border border-brand-violet/30 flex items-center justify-center text-brand-violet shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">{title}</h4>
                      <p className="text-xs text-on-surface-variant">{desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-on-surface-variant shrink-0" />
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Images */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider">
              Recent Edits
            </h3>
            <Link to="/my-images" className="text-xs text-brand-violet hover:underline">
              View all
            </Link>
          </div>

          {images.length === 0 ? (
            <Card className="text-center py-10">
              <Images className="h-8 w-8 text-on-surface-variant mx-auto mb-2" />
              <p className="text-sm font-medium text-on-surface">No processed images yet</p>
              <p className="text-xs text-on-surface-variant mt-1">
                Pick any tool above to upload and edit your first image.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {images.slice(0, 4).map((img) => (
                <Card key={img.id} className="p-2.5">
                  <img
                    src={img.processedUrl}
                    alt={img.name}
                    className="w-full h-32 object-cover rounded-[8px] bg-surface-container-low"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xs text-on-surface truncate">{img.name}</span>
                    <Badge variant="default">{img.operation}</Badge>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
