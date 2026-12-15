import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function SnowGlobeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps.snowglobe}>{children}</AppShell>;
}
