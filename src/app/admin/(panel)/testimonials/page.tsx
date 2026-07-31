'use client';

import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Star, Quote } from 'lucide-react';
import { AdminPageHeader, Modal, EmptyState, AdminPageMotion } from '@/components/admin/ui/PageHeader';
import { adminCardClass } from '@/components/admin/ui/Card';
import { Button } from '@/components/admin/ui/Button';
import { Input, Textarea } from '@/components/admin/ui/FormFields';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/db/schema';

const emptyForm = {
  name: '',
  role: '',
  avatar: '',
  rating: '5',
  text: '',
  treatment: '',
  sortOrder: '0',
};

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/testimonials');
    const data = await res.json();
    setTestimonials(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      role: item.role ?? '',
      avatar: item.avatar ?? '',
      rating: String(item.rating ?? 5),
      text: item.text,
      treatment: item.treatment ?? '',
      sortOrder: String(item.sortOrder ?? 0),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      role: form.role,
      avatar: form.avatar || form.name.slice(0, 2).toUpperCase(),
      rating: parseInt(form.rating, 10),
      text: form.text,
      treatment: form.treatment,
      sortOrder: parseInt(form.sortOrder, 10),
    };

    if (editingId) {
      await fetch(`/api/testimonials/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    setSaving(false);
    setModalOpen(false);
    fetchTestimonials();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this testimonial?')) return;
    await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
    fetchTestimonials();
  };

  return (
    <AdminPageMotion>
      <div className="space-y-8">
        <AdminPageHeader
          title="Testimonials"
          description="Manage patient reviews displayed on the public website."
          actions={
            <Button onClick={openCreate}>
              <Plus className="w-4 h-4" />
              Add Testimonial
            </Button>
          }
        />

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className={cn(adminCardClass, 'h-36 animate-pulse bg-slate-50')} />
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div className={adminCardClass}>
            <EmptyState title="No testimonials yet" description="Add patient reviews to showcase on your website." />
          </div>
        ) : (
          <div className="space-y-4">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className={cn(
                  adminCardClass,
                  'transition-all duration-300 hover:shadow-[0_8px_24px_rgba(14,165,233,0.08)]'
                )}
              >
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl gradient-primary text-sm font-bold text-white shadow-md shadow-primary/20">
                    {item.avatar ?? item.name.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading font-bold text-slate-900">{item.name}</h3>
                      {item.role && <span className="text-sm text-slate-400">· {item.role}</span>}
                      <span className="inline-flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: item.rating ?? 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </span>
                    </div>
                    {item.treatment && (
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">{item.treatment}</p>
                    )}
                    <div className="relative mt-3">
                      <Quote className="absolute -left-1 -top-1 h-4 w-4 text-primary/20" />
                      <p className="pl-5 text-sm leading-relaxed text-slate-600">{item.text}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 sm:flex-col">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(item)}>
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Testimonial' : 'Add Testimonial'} size="lg">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Patient Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input label="Role / Title" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Business Executive" />
              <Input label="Avatar Initials" value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} placeholder="AT" maxLength={3} />
              <Input label="Rating (1-5)" type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
              <Input label="Treatment" value={form.treatment} onChange={(e) => setForm({ ...form, treatment: e.target.value })} className="sm:col-span-2" />
              <Input label="Sort Order" type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
            </div>
            <Textarea label="Testimonial Text" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} rows={4} required />
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Add Testimonial'}</Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminPageMotion>
  );
}
