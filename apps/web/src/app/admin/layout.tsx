'use client';
import { useRequireAuth } from '@/components/useRequireAuth';
import { Loading } from '@/components/ui';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { allowed } = useRequireAuth(['ADMIN', 'TEACHER']);
  return allowed ? <>{children}</> : <Loading />;
}