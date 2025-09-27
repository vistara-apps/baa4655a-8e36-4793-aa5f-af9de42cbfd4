'use client';

import { useState, useEffect } from 'react';
import { Coins, Plus, Minus } from 'lucide-react';
import { GenButton } from './GenButton';
import { formatTokenBalance } from '@/lib/utils';

interface TokenBalanceProps {
  walletAddress?: string;
  balance?: number;
  onBalanceChange?: (newBalance: number) => void;
}

export function TokenBalance({ walletAddress, balance = 0, onBalanceChange }: TokenBalanceProps) {
  const [currentBalance, setCurrentBalance] = useState(balance);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setCurrentBalance(balance);
  }, [balance]);

  const handleAddTokens = async () => {
    setIsUpdating(true);
    try {
      // Mock token addition - in production, this would call an API
      const newBalance = currentBalance + 10;
      setCurrentBalance(newBalance);
      onBalanceChange?.(newBalance);
    } catch (error) {
      console.error('Failed to add tokens:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemoveTokens = async () => {
    setIsUpdating(true);
    try {
      // Mock token removal - in production, this would call an API
      const newBalance = Math.max(0, currentBalance - 5);
      setCurrentBalance(newBalance);
      onBalanceChange?.(newBalance);
    } catch (error) {
      console.error('Failed to remove tokens:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
            <Coins className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-fg">Token Balance</p>
            <p className="text-sm text-muted">
              {formatTokenBalance(currentBalance)} tokens
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <GenButton
            variant="secondary"
            size="sm"
            onClick={handleAddTokens}
            loading={isUpdating}
            className="text-xs px-2 py-1"
          >
            <Plus className="w-3 h-3" />
          </GenButton>
          <GenButton
            variant="secondary"
            size="sm"
            onClick={handleRemoveTokens}
            loading={isUpdating}
            disabled={currentBalance < 5}
            className="text-xs px-2 py-1"
          >
            <Minus className="w-3 h-3" />
          </GenButton>
        </div>
      </div>
    </div>
  );
}

