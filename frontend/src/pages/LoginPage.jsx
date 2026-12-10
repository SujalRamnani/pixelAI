import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
import { Card } from '../components/common/Card';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function LoginPage() {
  const { loginWithGoogle } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const clientIdConfigured = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

  const handleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      await loginWithGoogle(credentialResponse.credential);
      addToast('Signed in with Google successfully', 'success');
      navigate('/dashboard');
    } catch (err) {
      addToast(err.response?.data?.message || 'Google authentication failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <PublicNavbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="h-12 w-12 rounded-[12px] bg-gradient-to-br from-brand-violet to-brand-indigo flex items-center justify-center text-white mx-auto mb-5">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-on-surface">Welcome to PixelAI</h1>
          <p className="text-sm text-on-surface-variant mt-2 mb-6">
            Sign in with your Google account to access your AI image workspace and cloud history.
          </p>

          {!clientIdConfigured ? (
            <div className="p-3 rounded-[8px] bg-warning/10 border border-warning/30 text-xs text-warning flex items-center gap-2 text-left">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>
                VITE_GOOGLE_CLIENT_ID is not set in frontend/.env. Add your Google OAuth Client ID to enable sign-in.
              </span>
            </div>
          ) : (
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleSuccess}
                onError={() => addToast('Google Sign-In was cancelled or failed', 'error')}
                theme="filled_black"
                size="large"
                shape="rectangular"
              />
            </div>
          )}

          {loading && (
            <p className="text-xs text-on-surface-variant mt-3">Verifying with PixelAI server...</p>
          )}

          <div className="mt-6 pt-5 border-t border-outline-variant flex items-center justify-center gap-2 text-xs text-on-surface-variant">
            <ShieldCheck className="h-4 w-4 text-success" />
            <span>Secured with Google OAuth 2.0 & JWT</span>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
