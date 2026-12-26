import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function PinpointLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps.pinpoint}>{children}</AppShell>;
}
