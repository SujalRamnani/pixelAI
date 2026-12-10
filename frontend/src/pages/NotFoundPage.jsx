import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Button } from '../components/common/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <PublicNavbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-mono text-6xl font-bold text-brand-violet">404</span>
        <h1 className="text-2xl font-bold mt-3">Page Not Found</h1>
        <p className="text-sm text-on-surface-variant mt-2 max-w-md">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="mt-6">
          <Button variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </main>
    </div>
  );
}
