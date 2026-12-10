import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Sparkles } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';

export function SubscriptionPage() {
  const { user } = useAuth();

  return (
    <AppShell title="Subscription Management">
      <div className="max-w-3xl space-y-6">
        <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2 capitalize">
              {user?.plan || 'free'} Plan
            </Badge>
            <h2 className="text-lg font-bold text-on-surface">Current Subscription</h2>
            <p className="text-xs text-on-surface-variant mt-1">
              Remaining balance:{' '}
              <span className="font-mono text-on-surface tabular-nums">
                {user?.credits ?? 0} credits
              </span>
            </p>
          </div>
          <Link to="/pricing">
            <Button variant="primary">
              <Sparkles className="h-4 w-4" />
              Change Plan
            </Button>
          </Link>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="h-4 w-4 text-brand-violet" />
            <h3 className="text-base font-semibold text-on-surface">Payment History</h3>
          </div>
          <p className="text-xs text-on-surface-variant">
            No Razorpay transactions recorded yet. Upgrade a plan to view invoices and payment receipts.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
