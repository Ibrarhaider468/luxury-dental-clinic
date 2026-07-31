'use client';

import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { AdminPageHeader, Modal, EmptyState, AdminPageMotion } from '@/components/admin/ui/PageHeader';
import { adminCardClass } from '@/components/admin/ui/Card';
import { Button } from '@/components/admin/ui/Button';
import { Input } from '@/components/admin/ui/FormFields';
import { cn } from '@/lib/utils';
import type { Doctor } from '@/db/schema';

const emptyForm = {
  name: '',
  specialty: '',
  experience: '',
  education: '',
  rating: '5',
  reviews: '0',
  photoUrl: '',
  color: 'from-sky-400 to-teal-500',
};

const COLOR_OPTIONS = [
  'from-sky-400 to-teal-500',
  'from-cyan-400 to-blue-500',
  'from-teal-400 to-emerald-500',
  'from-primary to-accent',
  'from-slate-400 to-slate-600',
];

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/doctors');
    const data = await res.json();
    setDoctors(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setForm({
      name: doctor.name,
      specialty: doctor.specialty,
      experience: doctor.experience ?? '',
      education: doctor.education ?? '',
      rating: String(doctor.rating ?? 5),
      reviews: String(doctor.reviews ?? 0),
      photoUrl: doctor.photoUrl ?? '',
      color: doctor.color ?? 'from-sky-400 to-teal-500',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      specialty: form.specialty,
      experience: form.experience,
      education: form.education,
      rating: parseFloat(form.rating),
      reviews: parseInt(form.reviews, 10),
      photoUrl: form.photoUrl,
      color: form.color,
    };

    if (editingId) {
      await fetch(`/api/doctors/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch('/api/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    setSaving(false);
    setModalOpen(false);
    fetchDoctors();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this doctor?')) return;
    await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
    fetchDoctors();
  };

  const getInitials = (name: string) =>
    name
      .replace(/^Dr\.\s*/i, '')
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <AdminPageMotion>
      <div className="space-y-8">
        <AdminPageHeader
          title="Doctors"
          description="Manage your clinic's dental specialists and their profiles."
          actions={
            <Button onClick={openCreate}>
              <Plus className="w-4 h-4" />
              Add Doctor
            </Button>
          }
        />

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className={cn(adminCardClass, 'h-64 animate-pulse bg-slate-50')} />
            ))}
          </div>
        ) : doctors.length === 0 ? (
          <div className={adminCardClass}>
            <EmptyState title="No doctors yet" description="Add your first specialist to get started." />
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className={cn(
                  adminCardClass,
                  'group overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(14,165,233,0.08)]'
                )}
              >
                <div className={`h-1 bg-gradient-to-r ${doctor.color}`} />
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${doctor.color} text-lg font-bold text-white shadow-md`}
                    >
                      {getInitials(doctor.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-lg font-bold text-slate-900 truncate">{doctor.name}</h3>
                      <p className="mt-0.5 text-sm font-medium text-primary">{doctor.specialty}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 text-sm text-slate-500">
                    {doctor.experience && <p>{doctor.experience} experience</p>}
                    {doctor.education && <p className="line-clamp-2">{doctor.education}</p>}
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {doctor.rating}
                    </span>
                    <span className="text-slate-400">{doctor.reviews} reviews</span>
                  </div>
                  <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(doctor)}>
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(doctor.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Doctor' : 'Add Doctor'} size="lg">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input label="Specialty" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} required />
              <Input label="Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 15 years" />
              <Input label="Education" value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} />
              <Input label="Rating" type="number" step="0.01" min="0" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
              <Input label="Reviews Count" type="number" min="0" value={form.reviews} onChange={(e) => setForm({ ...form, reviews: e.target.value })} />
              <Input label="Photo URL" value={form.photoUrl} onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} placeholder="https://..." className="sm:col-span-2" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Color Gradient</label>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setForm({ ...form, color })}
                    className={`h-10 w-10 rounded-xl bg-gradient-to-r ${color} transition-transform hover:scale-105 ${form.color === color ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                    aria-label={color}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update Doctor' : 'Add Doctor'}</Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminPageMotion>
  );
}
