import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function TiltwaterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps.tiltwater}>{children}</AppShell>;
}
