'use client';

import { useState } from 'react';
import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { GenButton } from '../components/GenButton';
import { VideoPreview } from '../components/VideoPreview';
import { DIDConnect } from '../components/DIDConnect';
import { NFTMint } from '../components/NFTMint';
import { Palette, Check } from 'lucide-react';
import type { Video } from '@/lib/types';

const themes = [
  { id: 'default', name: 'AuthentiVid Pro', description: 'Professional video editing theme' },
  { id: 'celo', name: 'Celo', description: 'Black background with yellow accents' },
  { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase', name: 'Coinbase', description: 'Navy background with Coinbase blue' },
];

const mockVideo: Video = {
  videoId: 'preview-video',
  userId: 'preview-user',
  title: 'Sample AI Generated Video',
  description: 'A beautiful cinematic video created with AI',
  generationParams: {
    prompt: 'A cinematic shot of mountains at sunset',
    style: 'cinematic',
    duration: 30,
    resolution: '1080p',
  },
  createdAt: new Date(),
  isNftMinted: false,
  status: 'completed',
};

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(theme);

  const handleThemeChange = (newTheme: string) => {
    setSelectedTheme(newTheme as any);
    setTheme(newTheme as any);
  };

  return (
    <AppShell>
      <div className="space-y-6 pb-20">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
            <Palette className="w-4 h-4" />
            <span>Theme Preview</span>
          </div>
          <h1 className="text-2xl font-bold text-fg">
            Choose Your Theme
          </h1>
          <p className="text-muted">
            Select a theme that matches your style and blockchain preference.
          </p>
        </div>

        {/* Theme Selector */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-fg">Available Themes</h2>
          {themes.map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => handleThemeChange(themeOption.id)}
              className={`w-full glass-card p-4 text-left transition-all duration-200 ${
                selectedTheme === themeOption.id 
                  ? 'ring-2 ring-accent bg-accent/5' 
                  : 'hover:bg-surface/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-fg">{themeOption.name}</h3>
                  <p className="text-sm text-muted mt-1">{themeOption.description}</p>
                </div>
                {selectedTheme === themeOption.id && (
                  <Check className="w-5 h-5 text-accent" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Component Previews */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-fg">Component Preview</h2>
          
          {/* Buttons */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">Buttons</h3>
            <div className="flex flex-wrap gap-3">
              <GenButton variant="primary">Primary Button</GenButton>
              <GenButton variant="secondary">Secondary Button</GenButton>
              <GenButton variant="icon">
                <Palette className="w-4 h-4" />
              </GenButton>
            </div>
          </div>

          {/* Video Preview */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">Video Preview</h3>
            <VideoPreview video={mockVideo} />
          </div>

          {/* DID Connect */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">DID Connection</h3>
            <DIDConnect variant="status" />
          </div>

          {/* NFT Mint */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">NFT Minting</h3>
            <NFTMint video={mockVideo} variant="status" />
          </div>

          {/* Cards */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">Cards & Surfaces</h3>
            <div className="glass-card p-4">
              <h4 className="font-medium text-fg mb-2">Glass Card</h4>
              <p className="text-muted text-sm">
                This is a glass card component with backdrop blur and border effects.
              </p>
            </div>
          </div>

          {/* Color Palette */}
          <div className="space-y-3">
            <h3 className="font-medium text-fg">Color Palette</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <div className="w-full h-12 bg-bg rounded border border-border flex items-center justify-center">
                  <span className="text-fg text-sm font-medium">Background</span>
                </div>
                <div className="w-full h-12 bg-surface rounded border border-border flex items-center justify-center">
                  <span className="text-fg text-sm font-medium">Surface</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-accent rounded flex items-center justify-center">
                  <span className="text-bg text-sm font-medium">Accent</span>
                </div>
                <div className="w-full h-12 bg-border rounded flex items-center justify-center">
                  <span className="text-fg text-sm font-medium">Border</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Apply Theme Button */}
        <div className="text-center pt-6">
          <GenButton variant="primary" className="w-full">
            <Check className="w-4 h-4 mr-2" />
            Theme Applied Successfully
          </GenButton>
        </div>
      </div>
    </AppShell>
  );
}
