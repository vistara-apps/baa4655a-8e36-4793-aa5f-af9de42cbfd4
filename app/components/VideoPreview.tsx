'use client';

import { useState } from 'react';
import { Play, Download, Share2, Coins } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GenButton } from './GenButton';
import type { Video } from '@/lib/types';

interface VideoPreviewProps {
  video?: Video;
  variant?: 'default' | 'loading' | 'error';
  onMintNFT?: () => void;
  onShare?: () => void;
}

export function VideoPreview({ 
  video, 
  variant = 'default',
  onMintNFT,
  onShare 
}: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (variant === 'loading') {
    return (
      <div className="video-preview">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-accent/30 border-t-accent rounded-full animate-spin mx-auto"></div>
            <div className="space-y-2">
              <p className="text-fg font-medium">Generating your video...</p>
              <p className="text-muted text-sm">This may take a few minutes</p>
            </div>
            {video?.progress && (
              <div className="w-full max-w-xs mx-auto">
                <div className="generation-progress">
                  <div 
                    className="generation-progress-bar"
                    style={{ width: `${video.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-muted mt-1">{video.progress}% complete</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'error') {
    return (
      <div className="video-preview">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-red-400 text-2xl">⚠</span>
            </div>
            <div className="space-y-2">
              <p className="text-fg font-medium">Generation failed</p>
              <p className="text-muted text-sm">Please try again with different settings</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="video-preview">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-surface/50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-border">
              <Play className="w-8 h-8 text-muted" />
            </div>
            <p className="text-muted">Your generated video will appear here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="video-preview group">
      {video.videoUrl ? (
        <video
          className="w-full h-full object-cover"
          poster={video.videoUrl.replace('.mp4', '_thumbnail.jpg')}
          controls={isPlaying}
          onClick={() => setIsPlaying(true)}
        >
          <source src={video.videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
          <div className="text-center">
            <Play className="w-12 h-12 text-accent mx-auto mb-2" />
            <p className="text-fg font-medium">{video.title}</p>
          </div>
        </div>
      )}

      {/* Overlay Controls */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
        <div className="flex space-x-2">
          {!isPlaying && (
            <GenButton
              variant="icon"
              onClick={() => setIsPlaying(true)}
              className="bg-black/50 text-white hover:bg-black/70"
            >
              <Play className="w-5 h-5" />
            </GenButton>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
        <div className="flex space-x-2">
          <GenButton variant="icon" className="bg-black/50 text-white hover:bg-black/70">
            <Download className="w-4 h-4" />
          </GenButton>
          <GenButton
            variant="icon"
            className="bg-black/50 text-white hover:bg-black/70"
            onClick={async () => {
              if (!video) return;

              try {
                const response = await fetch('/api/farcaster/share', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    videoId: video.videoId,
                    walletAddress: '0x1234567890123456789012345678901234567890', // Mock wallet address
                    message: `Check out my AI-generated video: ${video.title}`,
                    isNFT: video.isNftMinted,
                  }),
                });

                const result = await response.json();

                if (!response.ok) {
                  throw new Error(result.error || 'Failed to share to Farcaster');
                }

                console.log('Shared to Farcaster:', result.cast);
                // Could show a success toast here
              } catch (error) {
                console.error('Farcaster sharing failed:', error);
                // Could show an error toast here
              }
            }}
          >
            <Share2 className="w-4 h-4" />
          </GenButton>
        </div>
        
        {!video.isNftMinted && (
          <GenButton
            variant="primary"
            onClick={onMintNFT}
            className="text-xs px-3 py-1"
          >
            <Coins className="w-3 h-3 mr-1" />
            Mint NFT
          </GenButton>
        )}
      </div>

      {/* NFT Badge */}
      {video.isNftMinted && (
        <div className="absolute top-4 right-4">
          <div className="bg-accent text-bg px-2 py-1 rounded-full text-xs font-medium flex items-center">
            <Coins className="w-3 h-3 mr-1" />
            NFT
          </div>
        </div>
      )}
    </div>
  );
}
