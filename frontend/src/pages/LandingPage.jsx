import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Eraser,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

const TOOLS = [
  {
    icon: Eraser,
    title: 'AI Background Remover',
    desc: 'Remove backgrounds in one click and export crisp transparent PNGs.',
    to: '/bg-remover',
  },
  {
    icon: Maximize2,
    title: 'Image Resizer',
    desc: 'Resize to custom dimensions or social media presets with aspect ratio lock.',
    to: '/resizer',
  },
  {
    icon: Minimize2,
    title: 'Image Compressor',
    desc: 'Shrink file sizes up to 80% while preserving visual clarity.',
    to: '/compressor',
  },
  {
    icon: Sliders,
    title: 'Image Filters',
    desc: 'Fine-tune brightness, contrast, saturation, blur, sharpen, and grayscale.',
    to: '/filters',
  },
  {
    icon: RefreshCw,
    title: 'Format Converter',
    desc: 'Convert seamlessly between JPG, PNG, and modern WebP.',
    to: '/converter',
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 text-center">
          <Badge variant="violet" className="mb-6">
            <Sparkles className="h-3.5 w-3.5 text-brand-violet" />
            <span>AI-Powered Creative Workstation</span>
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-tight max-w-4xl mx-auto">
            Create. Edit. Transform.{' '}
            <span className="bg-gradient-to-r from-brand-violet to-brand-indigo bg-clip-text text-transparent">
              In Seconds.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto mt-5">
            Combine AI background removal, smart resizing, lossless compression,
            studio filters, and format conversion in one fast browser workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button variant="primary" size="lg">
                Start Editing Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Everything you need in one studio
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              No desktop bloat. No switching between five different websites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOOLS.map(({ icon: Icon, title, desc, to }) => (
              <Link key={title} to={to}>
                <Card variant="interactive" className="h-full flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-[8px] bg-primary-container/60 border border-brand-violet/30 flex items-center justify-center text-brand-violet mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-on-surface">{title}</h3>
                    <p className="text-sm text-on-surface-variant mt-1.5">{desc}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-brand-violet">
                    <span>Open tool</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Value Props */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <Card variant="low" className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Start with 10 free credits</h3>
              <p className="text-sm text-on-surface-variant mt-1">
                Sign in with Google OAuth and process your first image in under 60 seconds.
              </p>
              <div className="flex flex-wrap gap-4 mt-4 text-xs text-on-surface-variant">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" /> No credit card required
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" /> Cloud image history
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" /> Instant PNG/WebP/JPG export
                </span>
              </div>
            </div>
            <Link to="/login">
              <Button variant="primary" size="lg">
                Sign In with Google
              </Button>
            </Link>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
