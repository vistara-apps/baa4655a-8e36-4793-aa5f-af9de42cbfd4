'use client';

import { useState, useEffect } from 'react';
import { Shield, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { GenButton } from './GenButton';
import { cn } from '@/lib/utils';
import type { DIDRecord } from '@/lib/types';

interface DIDConnectProps {
  variant?: 'button' | 'status';
  onConnect?: (did: string) => void;
}

export function DIDConnect({ variant = 'button', onConnect }: DIDConnectProps) {
  const [didRecord, setDidRecord] = useState<DIDRecord | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing DID connection
    const savedDID = localStorage.getItem('did_record');
    if (savedDID) {
      try {
        setDidRecord(JSON.parse(savedDID));
      } catch (e) {
        console.error('Failed to parse saved DID:', e);
      }
    }
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Call the real DID API
      const response = await fetch('/api/did/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          walletAddress: '0x1234567890123456789012345678901234567890', // Mock wallet address
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'DID connection failed');
      }

      setDidRecord(result.did);
      localStorage.setItem('did_record', JSON.stringify(result.did));
      onConnect?.(result.did.did);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect DID. Please try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setDidRecord(null);
    localStorage.removeItem('did_record');
  };

  if (variant === 'status' && didRecord) {
    return (
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center',
              didRecord.verificationStatus === 'verified' 
                ? 'bg-green-500/20 text-green-400'
                : didRecord.verificationStatus === 'pending'
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-red-500/20 text-red-400'
            )}>
              {didRecord.verificationStatus === 'verified' && <CheckCircle className="w-5 h-5" />}
              {didRecord.verificationStatus === 'pending' && <Loader2 className="w-5 h-5 animate-spin" />}
              {didRecord.verificationStatus === 'failed' && <AlertCircle className="w-5 h-5" />}
            </div>
            <div>
              <p className="font-medium text-fg">DID Connected</p>
              <p className="text-sm text-muted">
                {didRecord.did.slice(0, 20)}...
              </p>
            </div>
          </div>
          <GenButton
            variant="secondary"
            onClick={handleDisconnect}
            className="text-xs px-3 py-1"
          >
            Disconnect
          </GenButton>
        </div>
      </div>
    );
  }

  if (variant === 'status') {
    return (
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center border-2 border-dashed border-border">
              <Shield className="w-5 h-5 text-muted" />
            </div>
            <div>
              <p className="font-medium text-fg">DID Not Connected</p>
              <p className="text-sm text-muted">Connect to verify your identity</p>
            </div>
          </div>
          <GenButton
            variant="primary"
            onClick={handleConnect}
            loading={isConnecting}
            className="text-xs px-3 py-1"
          >
            Connect
          </GenButton>
        </div>
      </div>
    );
  }

  // Button variant
  if (didRecord) {
    return (
      <GenButton
        variant="secondary"
        className="flex items-center space-x-2"
      >
        <CheckCircle className="w-4 h-4 text-green-400" />
        <span>DID Verified</span>
      </GenButton>
    );
  }

  return (
    <GenButton
      variant="primary"
      onClick={handleConnect}
      loading={isConnecting}
      className="flex items-center space-x-2"
    >
      <Shield className="w-4 h-4" />
      <span>Connect DID</span>
    </GenButton>
  );
}
