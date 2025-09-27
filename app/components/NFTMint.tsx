'use client';

import { useState } from 'react';
import { Coins, ExternalLink, CheckCircle } from 'lucide-react';
import { GenButton } from './GenButton';
import type { Video, NFTMetadata } from '@/lib/types';

interface NFTMintProps {
  video: Video;
  variant?: 'button' | 'status';
  onMintComplete?: (contractAddress: string, tokenId: string) => void;
}

export function NFTMint({ video, variant = 'button', onMintComplete }: NFTMintProps) {
  const [isMinting, setIsMinting] = useState(false);
  const [mintError, setMintError] = useState<string | null>(null);

  const handleMint = async () => {
    setIsMinting(true);
    setMintError(null);

    try {
      // Call the real NFT minting API
      const response = await fetch('/api/nft/mint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoId: video.videoId,
          walletAddress: '0x1234567890123456789012345678901234567890', // Mock wallet address
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'NFT minting failed');
      }

      onMintComplete?.(result.nft.contractAddress, result.nft.tokenId);
    } catch (error) {
      setMintError(error instanceof Error ? error.message : 'Failed to mint NFT. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  if (variant === 'status' && video.isNftMinted) {
    return (
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="font-medium text-fg">NFT Minted</p>
              <p className="text-sm text-muted">
                Token #{video.tokenId}
              </p>
            </div>
          </div>
          <GenButton
            variant="secondary"
            className="text-xs px-3 py-1 flex items-center space-x-1"
          >
            <ExternalLink className="w-3 h-3" />
            <span>View</span>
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
              <Coins className="w-5 h-5 text-muted" />
            </div>
            <div>
              <p className="font-medium text-fg">Ready to Mint</p>
              <p className="text-sm text-muted">Create an NFT of your video</p>
            </div>
          </div>
          <GenButton
            variant="primary"
            onClick={handleMint}
            loading={isMinting}
            className="text-xs px-3 py-1"
          >
            Mint NFT
          </GenButton>
        </div>
        {mintError && (
          <p className="text-red-400 text-sm mt-2">{mintError}</p>
        )}
      </div>
    );
  }

  // Button variant
  if (video.isNftMinted) {
    return (
      <GenButton
        variant="secondary"
        className="flex items-center space-x-2"
      >
        <CheckCircle className="w-4 h-4 text-green-400" />
        <span>NFT Minted</span>
      </GenButton>
    );
  }

  return (
    <GenButton
      variant="primary"
      onClick={handleMint}
      loading={isMinting}
      className="flex items-center space-x-2"
    >
      <Coins className="w-4 h-4" />
      <span>{isMinting ? 'Minting...' : 'Mint NFT'}</span>
    </GenButton>
  );
}
