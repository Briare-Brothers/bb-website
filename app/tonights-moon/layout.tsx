import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function TonightsMoonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps['tonights-moon']}>{children}</AppShell>;
}
