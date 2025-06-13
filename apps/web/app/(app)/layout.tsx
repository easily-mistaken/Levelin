import React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background-primary">
      {/* Center container */}
      <div className="flex justify-center">
        <div className="flex w-full max-w-layout">
          {/* Left Sidebar */}
          <header className="w-[275px] flex justify-end">
            <div className="fixed h-screen w-[275px] flex flex-col pr-6">
              {/* Logo */}
              <div className="h-16 flex items-center pl-4">
                <Card variant="outlined" padding="large" className="w-10 h-10 flex items-center justify-center">
                  <span className="text-lg font-bold">D</span>
                </Card>
              </div>

              {/* Navigation */}
              <nav className="mt-2 space-y-1">
                <NavLink href="/home" active>
                  Home
                </NavLink>
                <NavLink href="/search">
                  Search
                </NavLink>
                <NavLink href="/targets">
                  Targets
                </NavLink>
                <NavLink href="/wallet">
                  Wallet
                </NavLink>
                <NavLink href="/profile">
                  Profile
                </NavLink>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="w-[600px] min-h-screen border-x border-border-primary">
            {children}
          </main>

          {/* Right Sidebar */}
          <aside className="flex-1 max-w-[350px]">
            <div className="fixed h-screen w-[350px] pl-8 pr-4">
              <div className="h-16" /> {/* Match header height */}
              <div className="space-y-4">
                <Card variant="default" padding="large">
                  <h2 className="text-xl font-bold mb-2">What's happening</h2>
                  <p className="text-text-secondary">
                    Right sidebar content will go here
                  </p>
                </Card>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

interface NavLinkProps {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}

function NavLink({ href, active, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center px-4 py-3 text-xl font-semibold rounded-full transition-colors',
        'hover:bg-background-secondary',
        active ? 'text-text-primary' : 'text-text-secondary'
      )}
    >
      {children}
    </Link>
  );
} 