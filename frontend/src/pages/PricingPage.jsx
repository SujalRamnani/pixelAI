import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { createRazorpayOrder, verifyRazorpayPayment } from '../services/paymentService';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    credits: '10 credits',
    features: ['Access to all 5 tools', 'Standard processing', 'Cloud image history'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹499',
    credits: '200 credits / mo',
    popular: true,
    features: ['200 monthly credits', 'Priority ClearBackdrop queue', 'All export formats'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹1,499',
    credits: '1,000 credits / mo',
    features: ['1,000 monthly credits', 'High-volume processing', 'Priority support'],
  },
];

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PricingPage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [processingId, setProcessingId] = useState(null);

  const handleSelectPlan = async (plan) => {
    if (plan.id === 'free') return;

    try {
      setProcessingId(plan.id);
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        addToast('Razorpay Checkout script failed to load. Check your network.', 'error');
        setProcessingId(null);
        return;
      }

      const orderData = await createRazorpayOrder(plan.id);

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'PixelAI Studio',
        description: `${plan.name} Plan (${plan.credits})`,
        order_id: orderData.orderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: { color: '#8B5CF6' },
        handler: async (response) => {
          try {
            const verifyRes = await verifyRazorpayPayment(response);
            if (verifyRes.success) {
              updateProfile({
                plan: verifyRes.plan,
                credits: verifyRes.credits,
              });
              addToast('Payment verified! Credits added.', 'success');
              navigate('/payment-success', {
                state: { planName: plan.name, credits: verifyRes.addedCredits },
              });
            }
          } catch (err) {
            addToast(err.response?.data?.message || 'Payment verification failed', 'error');
            navigate('/payment-failure');
          } finally {
            setProcessingId(null);
          }
        },
        modal: {
          ondismiss: () => {
            setProcessingId(null);
            addToast('Payment cancelled', 'info');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => {
        setProcessingId(null);
        navigate('/payment-failure');
      });
      rzp.open();
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) {
        addToast('Session expired or not signed in. Please sign in with Google.', 'error');
        navigate('/login');
      } else {
        addToast(err.response?.data?.message || 'Could not initiate payment', 'error');
      }
      setProcessingId(null);
    }
  };

  return (
    <AppShell title="Pricing Plans">
      <div className="max-w-5xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-on-surface">Simple, credit-based pricing</h2>
          <p className="text-sm text-on-surface-variant mt-1">
            Upgrade anytime via Razorpay Test Mode. 1 credit = 1 image operation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => {
            const isCurrent = user?.plan === plan.id;
            return (
              <Card
                key={plan.id}
                className={`flex flex-col justify-between ${
                  plan.popular ? 'border-brand-violet/60 bg-surface-container-high' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-on-surface">{plan.name}</h3>
                    {plan.popular && (
                      <Badge variant="violet">
                        <Sparkles className="h-3 w-3" /> Popular
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold font-mono tabular-nums text-on-surface">
                      {plan.price}
                    </span>
                    <span className="text-xs text-on-surface-variant">/ month</span>
                  </div>
                  <p className="text-xs font-medium text-brand-violet mt-1">{plan.credits}</p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-on-surface-variant">
                        <Check className="h-4 w-4 text-success shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  className="w-full mt-6"
                  disabled={isCurrent || processingId === plan.id}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isCurrent
                    ? 'Current Plan'
                    : processingId === plan.id
                    ? 'Opening Razorpay...'
                    : `Upgrade to ${plan.name}`}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
