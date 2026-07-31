'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Stethoscope,
  MessageSquareQuote,
  Clock,
  Settings,
  ExternalLink,
  UserPlus,
} from 'lucide-react';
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
  SectionHeader,
} from '@/components/admin/ui/PageHeader';
import { StatCard, GlassCard, QuickAction } from '@/components/admin/ui/Card';
import { Badge } from '@/components/admin/ui/Badge';
import { Button } from '@/components/admin/ui/Button';
import type { Appointment } from '@/db/schema';

interface DashboardData {
  stats: {
    totalAppointments: number;
    pendingAppointments: number;
    totalDoctors: number;
    totalTestimonials: number;
  };
  recentAppointments: Appointment[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-10">
        <AdminPageHeader title="Dashboard" description="Overview of your clinic" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-[148px] animate-pulse rounded-2xl bg-white border border-slate-100" />
          ))}
        </div>
      </div>
    );
  }

  const stats = data?.stats ?? {
    totalAppointments: 0,
    pendingAppointments: 0,
    totalDoctors: 0,
    totalTestimonials: 0,
  };

  return (
    <AdminPageMotion>
      <div className="space-y-10">
        <AdminPageHeader
          title="Dashboard"
          description="Welcome back! Here's what's happening at your clinic today."
        />

        {/* Stat cards */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Appointments"
            value={stats.totalAppointments}
            icon={<CalendarCheck className="h-5 w-5" />}
            trend={`${stats.pendingAppointments} pending review`}
            accent="primary"
            index={0}
          />
          <StatCard
            title="Pending Appointments"
            value={stats.pendingAppointments}
            icon={<Clock className="h-5 w-5" />}
            trend="Awaiting confirmation"
            trendUp={stats.pendingAppointments > 0}
            accent="sky"
            index={1}
          />
          <StatCard
            title="Doctors"
            value={stats.totalDoctors}
            icon={<Stethoscope className="h-5 w-5" />}
            trend="Active specialists"
            accent="teal"
            index={2}
          />
          <StatCard
            title="Testimonials"
            value={stats.totalTestimonials}
            icon={<MessageSquareQuote className="h-5 w-5" />}
            trend="Published on website"
            accent="accent"
            index={3}
          />
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="mb-4 font-heading text-base font-bold text-slate-900">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <QuickAction href="/admin/appointments" icon={<CalendarCheck className="h-5 w-5" />} label="Appointments" index={0} />
            <QuickAction href="/admin/doctors" icon={<Stethoscope className="h-5 w-5" />} label="Doctors" index={1} />
            <QuickAction href="/admin/testimonials" icon={<MessageSquareQuote className="h-5 w-5" />} label="Testimonials" index={2} />
            <QuickAction href="/admin/settings" icon={<Settings className="h-5 w-5" />} label="Settings" index={3} />
            <QuickAction href="/admin/doctors" icon={<UserPlus className="h-5 w-5" />} label="Add Doctor" index={4} />
            <QuickAction href="/" icon={<ExternalLink className="h-5 w-5" />} label="View Site" index={5} />
          </div>
        </div>

        {/* Recent appointments */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <GlassCard padding={false} className="overflow-hidden">
            <SectionHeader
              title="Recent Appointments"
              subtitle="Latest booking requests from the website"
              action={
                <Link href="/admin/appointments">
                  <Button size="sm">View all</Button>
                </Link>
              }
            />

            {!data?.recentAppointments?.length ? (
              <EmptyState
                title="No appointments yet"
                description="Bookings from the website will appear here automatically."
              />
            ) : (
              <DataTable>
                <DataTableHead>
                  <DataTableHeaderCell>Patient</DataTableHeaderCell>
                  <DataTableHeaderCell>Treatment</DataTableHeaderCell>
                  <DataTableHeaderCell>Date & Time</DataTableHeaderCell>
                  <DataTableHeaderCell>Status</DataTableHeaderCell>
                </DataTableHead>
                <DataTableBody>
                  {data.recentAppointments.map((apt) => (
                    <DataTableRow key={apt.id}>
                      <DataTableCell>
                        <p className="font-heading text-sm font-semibold text-slate-900">{apt.name}</p>
                        <p className="text-xs text-slate-400">{apt.email}</p>
                      </DataTableCell>
                      <DataTableCell className="text-slate-600">{apt.treatment}</DataTableCell>
                      <DataTableCell className="whitespace-nowrap text-slate-600">
                        {apt.date}
                        <span className="mx-1 text-slate-300">·</span>
                        {apt.time}
                      </DataTableCell>
                      <DataTableCell>
                        <Badge variant={apt.status as 'pending' | 'confirmed' | 'cancelled' | 'completed'}>
                          {apt.status}
                        </Badge>
                      </DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTable>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </AdminPageMotion>
  );
}
