'use client';

import { useState } from 'react';
import { Wand2, Image, Type, Clock, Monitor } from 'lucide-react';
import { GenButton } from './GenButton';
import { VideoPreview } from './VideoPreview';
import { cn, calculateGenerationCost, generateVideoId, validatePrompt } from '@/lib/utils';
import { VIDEO_STYLES, VIDEO_DURATIONS, VIDEO_RESOLUTIONS, SAMPLE_TEMPLATES } from '@/lib/constants';
import type { Video, GenerationRequest, Template } from '@/lib/types';

interface VideoGeneratorProps {
  onVideoGenerated?: (video: Video) => void;
  userTokenBalance?: number;
}

export function VideoGenerator({ onVideoGenerated, userTokenBalance = 100 }: VideoGeneratorProps) {
  const [activeTab, setActiveTab] = useState<'prompt' | 'template'>('prompt');
  const [generationRequest, setGenerationRequest] = useState<GenerationRequest>({
    prompt: '',
    style: 'cinematic',
    duration: 30,
    resolution: '1080p',
  });
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generationCost = calculateGenerationCost(generationRequest.resolution, generationRequest.duration);
  const canGenerate = userTokenBalance >= generationCost && 
    (activeTab === 'template' ? selectedTemplate : validatePrompt(generationRequest.prompt));

  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    
    const newVideo: Video = {
      videoId: generateVideoId(),
      userId: 'current-user',
      title: activeTab === 'template' 
        ? `${selectedTemplate?.name} Video`
        : generationRequest.prompt.slice(0, 50) + '...',
      description: activeTab === 'template'
        ? `Generated using ${selectedTemplate?.name} template`
        : generationRequest.prompt,
      generationParams: {
        ...generationRequest,
        templateId: selectedTemplate?.templateId,
      },
      createdAt: new Date(),
      isNftMinted: false,
      status: 'generating',
      progress: 0,
    };

    setCurrentVideo(newVideo);

    // Simulate generation progress
    const progressInterval = setInterval(() => {
      setCurrentVideo(prev => {
        if (!prev) return null;
        const newProgress = Math.min(prev.progress! + Math.random() * 15, 95);
        return { ...prev, progress: newProgress };
      });
    }, 500);

    try {
      // Simulate generation time
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      const completedVideo: Video = {
        ...newVideo,
        status: 'completed',
        progress: 100,
        videoUrl: `/videos/${newVideo.videoId}.mp4`, // Mock URL
      };

      clearInterval(progressInterval);
      setCurrentVideo(completedVideo);
      onVideoGenerated?.(completedVideo);
    } catch (error) {
      clearInterval(progressInterval);
      setCurrentVideo(prev => prev ? { ...prev, status: 'failed' } : null);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleMintNFT = () => {
    if (currentVideo) {
      setCurrentVideo(prev => prev ? { 
        ...prev, 
        isNftMinted: true,
        nftContractAddress: '0x742d35Cc6634C0532925a3b8D0C9C0E3C5C5C5C5',
        tokenId: Math.floor(Math.random() * 10000).toString()
      } : null);
    }
  };

  const handleShare = () => {
    // Implement Farcaster sharing
    console.log('Sharing to Farcaster:', currentVideo);
  };

  return (
    <div className="space-y-6">
      {/* Video Preview */}
      <VideoPreview
        video={currentVideo}
        variant={isGenerating ? 'loading' : currentVideo?.status === 'failed' ? 'error' : 'default'}
        onMintNFT={handleMintNFT}
        onShare={handleShare}
      />

      {/* Generation Tabs */}
      <div className="glass-card p-1 flex rounded-lg">
        <button
          onClick={() => setActiveTab('prompt')}
          className={cn(
            'flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all duration-200',
            activeTab === 'prompt' 
              ? 'bg-accent text-bg font-medium' 
              : 'text-muted hover:text-fg'
          )}
        >
          <Type className="w-4 h-4" />
          <span>Text Prompt</span>
        </button>
        <button
          onClick={() => setActiveTab('template')}
          className={cn(
            'flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all duration-200',
            activeTab === 'template' 
              ? 'bg-accent text-bg font-medium' 
              : 'text-muted hover:text-fg'
          )}
        >
          <Image className="w-4 h-4" />
          <span>Template</span>
        </button>
      </div>

      {/* Generation Form */}
      <div className="space-y-4">
        {activeTab === 'prompt' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-fg mb-2">
                Describe your video
              </label>
              <textarea
                value={generationRequest.prompt}
                onChange={(e) => setGenerationRequest(prev => ({ ...prev, prompt: e.target.value }))}
                placeholder="A cinematic shot of a sunset over mountains with dramatic clouds..."
                className="w-full h-24 px-3 py-2 bg-surface border border-border rounded-lg text-fg placeholder-muted resize-none focus:outline-none focus:ring-2 focus:ring-accent/50"
                maxLength={500}
              />
              <p className="text-xs text-muted mt-1">
                {generationRequest.prompt.length}/500 characters
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-fg mb-2">
                Choose a template
              </label>
              <div className="grid grid-cols-1 gap-3">
                {SAMPLE_TEMPLATES.map((template) => (
                  <button
                    key={template.templateId}
                    onClick={() => setSelectedTemplate(template)}
                    className={cn(
                      'p-4 rounded-lg border text-left transition-all duration-200',
                      selectedTemplate?.templateId === template.templateId
                        ? 'border-accent bg-accent/10'
                        : 'border-border bg-surface hover:bg-surface/80'
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded border border-border flex-shrink-0"></div>
                      <div className="flex-1">
                        <h3 className="font-medium text-fg">{template.name}</h3>
                        <p className="text-sm text-muted mt-1">{template.description}</p>
                        <span className="inline-block px-2 py-1 bg-surface rounded text-xs text-muted mt-2">
                          {template.category}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Style Selection */}
        <div>
          <label className="block text-sm font-medium text-fg mb-2">
            Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {VIDEO_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setGenerationRequest(prev => ({ ...prev, style: style.id }))}
                className={cn(
                  'p-3 rounded-lg border text-left transition-all duration-200',
                  generationRequest.style === style.id
                    ? 'border-accent bg-accent/10'
                    : 'border-border bg-surface hover:bg-surface/80'
                )}
              >
                <h4 className="font-medium text-fg text-sm">{style.name}</h4>
                <p className="text-xs text-muted mt-1">{style.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Duration and Resolution */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              <Clock className="w-4 h-4 inline mr-1" />
              Duration
            </label>
            <select
              value={generationRequest.duration}
              onChange={(e) => setGenerationRequest(prev => ({ ...prev, duration: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-fg focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {VIDEO_DURATIONS.map((duration) => (
                <option key={duration.value} value={duration.value}>
                  {duration.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              <Monitor className="w-4 h-4 inline mr-1" />
              Resolution
            </label>
            <select
              value={generationRequest.resolution}
              onChange={(e) => setGenerationRequest(prev => ({ ...prev, resolution: e.target.value }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-fg focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {VIDEO_RESOLUTIONS.map((resolution) => (
                <option key={resolution.value} value={resolution.value}>
                  {resolution.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cost and Generate Button */}
        <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-border">
          <div>
            <p className="text-sm text-fg">
              Generation Cost: <span className="font-medium text-accent">{generationCost} tokens</span>
            </p>
            <p className="text-xs text-muted">
              Balance: {userTokenBalance} tokens
            </p>
          </div>
          <GenButton
            variant="primary"
            onClick={handleGenerate}
            loading={isGenerating}
            disabled={!canGenerate}
            className="flex items-center space-x-2"
          >
            <Wand2 className="w-4 h-4" />
            <span>Generate Video</span>
          </GenButton>
        </div>

        {!canGenerate && userTokenBalance < generationCost && (
          <p className="text-red-400 text-sm text-center">
            Insufficient tokens. You need {generationCost - userTokenBalance} more tokens.
          </p>
        )}
      </div>
    </div>
  );
}
