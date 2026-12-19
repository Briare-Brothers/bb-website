import AppShell from '@/components/AppShell';
import { apps } from '@/lib/apps';

export default function ParallaxCubeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell app={apps['parallax-cube']}>{children}</AppShell>;
}
