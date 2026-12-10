import React, { useState } from 'react';
import { User, Save, Sparkles } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name || '');

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      addToast('Display name cannot be empty', 'error');
      return;
    }
    updateProfile({ name: name.trim() });
    addToast('Profile updated successfully', 'success');
  };

  return (
    <AppShell title="Profile & Account Settings">
      <div className="max-w-2xl space-y-6">
        <Card className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-primary-container border border-brand-violet/40 flex items-center justify-center text-brand-violet">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-on-surface">{user?.name}</h2>
            <p className="text-xs text-on-surface-variant">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="violet" className="capitalize">
                {user?.plan || 'free'} Plan
              </Badge>
              <Badge variant="default">
                <Sparkles className="h-3 w-3 text-brand-violet" />
                {user?.credits ?? 0} credits
              </Badge>
            </div>
          </div>
        </Card>

        <Card>
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-semibold text-on-surface">Account Details</h3>
            <div>
              <label className="block text-xs text-on-surface-variant mb-1">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3 rounded-[8px] bg-surface-container-low border border-outline-variant text-sm text-on-surface focus:outline-none focus:border-brand-violet"
              />
            </div>
            <div>
              <label className="block text-xs text-on-surface-variant mb-1">Email Address</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full h-10 px-3 rounded-[8px] bg-surface-container-low/50 border border-outline-variant text-sm text-on-surface-variant cursor-not-allowed"
              />
            </div>
            <Button type="submit" variant="primary">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}
