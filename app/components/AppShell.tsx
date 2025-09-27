'use client';

import { ReactNode } from 'react';
import { Video, Wallet, Settings2, User } from 'lucide-react';
import { ConnectWallet, Wallet as OnchainWallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className={cn(
        'sticky top-0 z-50 border-b border-border/50 backdrop-blur-sm',
        variant === 'glass' ? 'bg-surface/80' : 'bg-surface'
      )}>
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-bg" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gradient">AuthentiVid AI</h1>
                <p className="text-xs text-muted">Create Verified Videos</p>
              </div>
            </div>
            
            <OnchainWallet>
              <ConnectWallet>
                <div className="flex items-center space-x-2 bg-surface/50 rounded-lg px-3 py-2 border border-border/50">
                  <Avatar className="w-6 h-6" />
                  <Name className="text-sm font-medium" />
                </div>
              </ConnectWallet>
            </OnchainWallet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-sm border-t border-border/50">
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center space-y-1 text-accent">
              <Video className="w-5 h-5" />
              <span className="text-xs font-medium">Create</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-fg transition-colors">
              <Wallet className="w-5 h-5" />
              <span className="text-xs font-medium">Wallet</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-fg transition-colors">
              <User className="w-5 h-5" />
              <span className="text-xs font-medium">Profile</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-fg transition-colors">
              <Settings2 className="w-5 h-5" />
              <span className="text-xs font-medium">Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
