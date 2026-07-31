'use client';

import { useEffect, useState, useCallback } from 'react';
import { Trash2, Filter } from 'lucide-react';
import {
  AdminPageHeader,
  DataTable,
  DataTableHead,
  DataTableHeaderCell,
  DataTableBody,
  DataTableRow,
  DataTableCell,
  EmptyState,
  AdminPageMotion,
} from '@/components/admin/ui/PageHeader';
import { GlassCard } from '@/components/admin/ui/Card';
import { Badge } from '@/components/admin/ui/Badge';
import { Select } from '@/components/admin/ui/FormFields';
import { Button } from '@/components/admin/ui/Button';
import type { Appointment } from '@/db/schema';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const STATUS_CHANGE_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    const params = statusFilter !== 'all' ? `?status=${statusFilter}` : '';
    const res = await fetch(`/api/appointments${params}`);
    const data = await res.json();
    setAppointments(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const updateStatus = async (id: number, status: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    fetchAppointments();
  };

  const deleteAppointment = async (id: number) => {
    if (!confirm('Delete this appointment?')) return;
    await fetch(`/api/appointments/${id}`, { method: "DELETE" });
    fetchAppointments();
  };

  return (
    <AdminPageMotion>
      <div className="space-y-8">
        <AdminPageHeader
          title="Appointments"
          description="Manage all patient appointment requests from the website and admin."
        />

        <GlassCard className="!p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex items-center gap-2 text-sm font-semibold font-body text-dark/50">
              <Filter className="w-4 h-4 text-primary" />
              Filters
            </div>
            <div className="w-full sm:max-w-xs">
              <Select
                label=""
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={STATUS_OPTIONS}
              />
            </div>
            <p className="sm:ml-auto text-sm font-body text-dark/45">
              {appointments.length} appointment{appointments.length !== 1 ? 's' : ''}
            </p>
          </div>
        </GlassCard>

        <GlassCard padding={false} className="overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20 font-body text-dark/45">
              Loading appointments...
            </div>
          ) : appointments.length === 0 ? (
            <EmptyState
              title="No appointments found"
              description="Try changing the filter or wait for new bookings from the website."
            />
          ) : (
            <DataTable>
              <DataTableHead>
                <DataTableHeaderCell>Patient</DataTableHeaderCell>
                <DataTableHeaderCell>Contact</DataTableHeaderCell>
                <DataTableHeaderCell>Treatment</DataTableHeaderCell>
                <DataTableHeaderCell>Schedule</DataTableHeaderCell>
                <DataTableHeaderCell>Status</DataTableHeaderCell>
                <DataTableHeaderCell>Actions</DataTableHeaderCell>
              </DataTableHead>
              <DataTableBody>
                {appointments.map((apt) => (
                  <DataTableRow key={apt.id}>
                    <DataTableCell>
                      <p className="font-heading font-semibold text-dark">{apt.name}</p>
                      {apt.message && (
                        <p className="mt-0.5 max-w-[180px] truncate text-xs font-body text-dark/40">
                          {apt.message}
                        </p>
                      )}
                    </DataTableCell>
                    <DataTableCell>
                      <p className="font-body text-dark/75">{apt.email}</p>
                      <p className="text-xs font-body text-dark/45">{apt.phone}</p>
                    </DataTableCell>
                    <DataTableCell className="font-body text-dark/75">{apt.treatment}</DataTableCell>
                    <DataTableCell className="whitespace-nowrap">
                      <p className="font-body text-dark/75">{apt.date}</p>
                      <p className="text-xs font-body text-dark/45">{apt.time}</p>
                    </DataTableCell>
                    <DataTableCell>
                      <Badge
                        variant={
                          apt.status as 'pending' | 'confirmed' | 'cancelled' | 'completed'
                        }
                      >
                        {apt.status}
                      </Badge>
                    </DataTableCell>
                    <DataTableCell>
                      <div className="flex items-center gap-2">
                        <select
                          value={apt.status}
                          onChange={(e) => updateStatus(apt.id, e.target.value)}
                          className="rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-body transition-all duration-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 hover:border-primary/30"
                        >
                          {STATUS_CHANGE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <Button
                          variant="icon"
                          onClick={() => deleteAppointment(apt.id)}
                          aria-label="Delete appointment"
                          className="!text-red-500 hover:!border-red-200 hover:!bg-red-50 hover:!text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          )}
        </GlassCard>
      </div>
    </AdminPageMotion>
  );
}
