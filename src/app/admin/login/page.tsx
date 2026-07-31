import { Suspense } from 'react';
import AdminLoginPage from './LoginForm';

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white">
        <div className="text-dark/50">Loading...</div>
      </div>
    }>
      <AdminLoginPage />
    </Suspense>
  );
}
