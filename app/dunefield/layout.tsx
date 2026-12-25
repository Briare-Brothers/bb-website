import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function DunefieldLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps.dunefield}>{children}</AppShell>;
}
