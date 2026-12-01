'use client';

import { SidebarInset, SidebarProvider } from '@/shared/ui';
import { AppSidebar } from '@/widgets/sidebar';
import { AppHeader } from '@/widgets/header';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <SidebarProvider
      className="h-full min-h-0 max-h-full overflow-hidden"
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 72)',
          '--header-height': 'calc(var(--spacing) * 12)',
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset className="flex flex-col h-full min-h-0 overflow-hidden">
        <AppHeader />
        <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
          <div className="@container/main flex flex-1 flex-col gap-2 min-h-0 overflow-hidden">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
