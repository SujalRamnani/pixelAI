import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export function PaymentSuccessPage() {
  const { state } = useLocation();

  return (
    <AppShell title="Payment Successful">
      <div className="max-w-md mx-auto pt-10">
        <Card className="text-center p-8">
          <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
          <h2 className="text-xl font-bold text-on-surface">Payment Verified!</h2>
          <p className="text-sm text-on-surface-variant mt-2">
            {state?.planName
              ? `Your ${state.planName} plan is now active with +${state.credits} credits.`
              : 'Your subscription has been activated and credits have been added.'}
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link to="/dashboard">
              <Button variant="primary" className="w-full">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/subscription">
              <Button variant="secondary" className="w-full">
                View Subscription
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
