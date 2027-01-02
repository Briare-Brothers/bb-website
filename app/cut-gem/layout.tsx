import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function CutGemLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps['cut-gem']}>{children}</AppShell>;
}
