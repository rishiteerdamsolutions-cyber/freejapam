import { Outlet } from 'react-router-dom';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function Layout() {
  return (
    <div className="flex min-h-dvh min-h-screen flex-col bg-gloss-bubblegum">
      <div className="w-full max-w-4xl mx-auto flex flex-col flex-1 min-h-0 px-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]">
        <SiteHeader />
        <main className="flex flex-1 flex-col min-h-0 w-full">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
