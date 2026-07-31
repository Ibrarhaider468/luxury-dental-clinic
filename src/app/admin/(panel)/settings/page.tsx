'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { AdminPageHeader, AdminPageMotion } from '@/components/admin/ui/PageHeader';
import { GlassCard } from '@/components/admin/ui/Card';
import { Button } from '@/components/admin/ui/Button';
import { Input, Textarea } from '@/components/admin/ui/FormFields';

interface SettingsForm {
  clinic_name: string;
  clinic_phone: string;
  clinic_email: string;
  clinic_address: string;
}

const emptySettings: SettingsForm = {
  clinic_name: '',
  clinic_phone: '',
  clinic_email: '',
  clinic_address: '',
};

export default function SettingsPage() {
  const [form, setForm] = useState<SettingsForm>(emptySettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => setForm({ ...emptySettings, ...data }))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      const data = await res.json();
      setForm({ ...emptySettings, ...data });
      setMessage('Settings saved successfully.');
    } else {
      setMessage('Failed to save settings.');
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <AdminPageMotion>
        <div className="space-y-8">
          <AdminPageHeader title="Settings" description="Manage your clinic's basic information" />
          <div className="h-64 max-w-2xl animate-pulse rounded-2xl border border-slate-100 bg-white" />
        </div>
      </AdminPageMotion>
    );
  }

  return (
    <AdminPageMotion>
      <div className="max-w-2xl space-y-8">
        <AdminPageHeader title="Settings" description="Manage your clinic's basic information" />
        <GlassCard>
          <form onSubmit={handleSave} className="space-y-5">
            <Input label="Clinic Name" value={form.clinic_name} onChange={(e) => setForm({ ...form, clinic_name: e.target.value })} required />
            <Input label="Phone Number" value={form.clinic_phone} onChange={(e) => setForm({ ...form, clinic_phone: e.target.value })} required />
            <Input label="Email Address" type="email" value={form.clinic_email} onChange={(e) => setForm({ ...form, clinic_email: e.target.value })} required />
            <Textarea label="Address" value={form.clinic_address} onChange={(e) => setForm({ ...form, clinic_address: e.target.value })} rows={3} required />
            {message && (
              <p className={`text-sm font-body ${message.includes('success') ? 'text-emerald-600' : 'text-red-600'}`}>{message}</p>
            )}
            <Button type="submit" disabled={saving}>
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          </form>
        </GlassCard>
      </div>
    </AdminPageMotion>
  );
}
