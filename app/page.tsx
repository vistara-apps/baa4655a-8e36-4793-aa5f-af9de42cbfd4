'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { VideoGenerator } from './components/VideoGenerator';
import { DIDConnect } from './components/DIDConnect';
import { NFTMint } from './components/NFTMint';
import { TokenBalance } from './components/TokenBalance';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Shield, Coins, Video as VideoIcon, Users } from 'lucide-react';
import type { Video, User } from '@/lib/types';

export default function HomePage() {
  const [currentUser, setCurrentUser] = useState<User>({
    walletAddress: '',
    tokenBalance: 150,
  });
  const [generatedVideos, setGeneratedVideos] = useState<Video[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    // Load user data and videos from localStorage
    const savedVideos = localStorage.getItem('generated_videos');
    if (savedVideos) {
      try {
        setGeneratedVideos(JSON.parse(savedVideos));
      } catch (e) {
        console.error('Failed to parse saved videos:', e);
      }
    }
  }, []);

  const handleVideoGenerated = (video: Video) => {
    const updatedVideos = [video, ...generatedVideos];
    setGeneratedVideos(updatedVideos);
    setSelectedVideo(video);
    localStorage.setItem('generated_videos', JSON.stringify(updatedVideos));
    
    // Deduct tokens
    setCurrentUser(prev => ({
      ...prev,
      tokenBalance: prev.tokenBalance - 4, // Mock cost
    }));
  };

  const handleNFTMinted = (contractAddress: string, tokenId: string) => {
    if (selectedVideo) {
      const updatedVideo = {
        ...selectedVideo,
        isNftMinted: true,
        nftContractAddress: contractAddress,
        tokenId,
      };
      
      const updatedVideos = generatedVideos.map(v => 
        v.videoId === selectedVideo.videoId ? updatedVideo : v
      );
      
      setGeneratedVideos(updatedVideos);
      setSelectedVideo(updatedVideo);
      localStorage.setItem('generated_videos', JSON.stringify(updatedVideos));
    }
  };

  return (
    <ErrorBoundary>
      <AppShell variant="glass">
        <div className="space-y-6 pb-20">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
              <VideoIcon className="w-4 h-4" />
              <span>AI-Powered Video Creation</span>
            </div>
            <h1 className="text-2xl font-bold text-fg">
              Create Verified, Engaging Videos
            </h1>
            <p className="text-muted max-w-md mx-auto">
              Generate professional videos with AI, verify authenticity with DID, and monetize as NFTs on Base.
            </p>
          </div>

          {/* Token Balance */}
          <TokenBalance
            walletAddress={currentUser.walletAddress}
            balance={currentUser.tokenBalance}
            onBalanceChange={(newBalance) => setCurrentUser(prev => ({ ...prev, tokenBalance: newBalance }))}
          />

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-3 text-center">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <VideoIcon className="w-4 h-4 text-accent" />
              </div>
              <p className="text-lg font-bold text-fg">{generatedVideos.length}</p>
              <p className="text-xs text-muted">Videos</p>
            </div>
            <div className="glass-card p-3 text-center">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Users className="w-4 h-4 text-accent" />
              </div>
              <p className="text-lg font-bold text-fg">{generatedVideos.filter(v => v.isNftMinted).length}</p>
              <p className="text-xs text-muted">NFTs</p>
            </div>
          </div>

          {/* DID Connection Status */}
          <DIDConnect variant="status" />

          {/* Video Generator */}
          <VideoGenerator
            onVideoGenerated={handleVideoGenerated}
            userTokenBalance={currentUser.tokenBalance}
          />

          {/* NFT Minting Section */}
          {selectedVideo && selectedVideo.status === 'completed' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-fg flex items-center">
                <Shield className="w-5 h-5 mr-2 text-accent" />
                Monetize Your Creation
              </h2>
              <NFTMint
                video={selectedVideo}
                variant="status"
                onMintComplete={handleNFTMinted}
              />
            </div>
          )}

          {/* Recent Videos */}
          {generatedVideos.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-fg">Recent Videos</h2>
              <div className="space-y-3">
                {generatedVideos.slice(0, 3).map((video) => (
                  <button
                    key={video.videoId}
                    onClick={() => setSelectedVideo(video)}
                    className="w-full glass-card p-4 text-left hover:bg-surface/60 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-fg truncate">{video.title}</h3>
                        <p className="text-sm text-muted mt-1">
                          {new Date(video.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        {video.isNftMinted && (
                          <div className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
                            NFT
                          </div>
                        )}
                        <div className={`w-2 h-2 rounded-full ${
                          video.status === 'completed' ? 'bg-green-400' :
                          video.status === 'generating' ? 'bg-yellow-400' :
                          'bg-red-400'
                        }`}></div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Getting Started Guide */}
          {generatedVideos.length === 0 && (
            <div className="glass-card p-6 text-center space-y-4">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <VideoIcon className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-fg mb-2">Ready to Create?</h3>
                <p className="text-muted text-sm">
                  Start by describing your video idea or choosing a template above.
                  Your first video costs just 4 tokens!
                </p>
              </div>
            </div>
          )}
        </div>
      </AppShell>
    </ErrorBoundary>
  );
}
