import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTokenBalance(balance: number): string {
  if (balance >= 1000000) {
    return `${(balance / 1000000).toFixed(1)}M`;
  }
  if (balance >= 1000) {
    return `${(balance / 1000).toFixed(1)}K`;
  }
  return balance.toString();
}

export function calculateGenerationCost(
  resolution: string,
  duration: number
): number {
  const costs = {
    '720p': { 15: 1, 30: 2, 60: 4, 120: 8 },
    '1080p': { 15: 2, 30: 4, 60: 8, 120: 16 },
    '4k': { 15: 4, 30: 8, 60: 16, 120: 32 },
  };

  return costs[resolution as keyof typeof costs]?.[duration as keyof typeof costs['720p']] || 1;
}

export function generateVideoId(): string {
  return `video_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function validatePrompt(prompt: string): boolean {
  return prompt.length >= 10 && prompt.length <= 500;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
}

export function getVideoStatusColor(status: string): string {
  switch (status) {
    case 'generating':
      return 'text-yellow-400';
    case 'completed':
      return 'text-green-400';
    case 'failed':
      return 'text-red-400';
    default:
      return 'text-muted';
  }
}
