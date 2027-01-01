import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function SpaceBattleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps['space-battle']}>{children}</AppShell>;
}
