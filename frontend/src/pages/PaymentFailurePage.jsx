import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, RotateCcw } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export function PaymentFailurePage() {
  return (
    <AppShell title="Payment Failed">
      <div className="max-w-md mx-auto pt-10">
        <Card className="text-center p-8">
          <XCircle className="h-12 w-12 text-error mx-auto mb-4" />
          <h2 className="text-xl font-bold text-on-surface">Payment Unsuccessful</h2>
          <p className="text-sm text-on-surface-variant mt-2">
            Your Razorpay transaction could not be completed. No charges were made.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link to="/pricing">
              <Button variant="primary" className="w-full">
                <RotateCcw className="h-4 w-4" />
                Retry Payment
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" className="w-full">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
