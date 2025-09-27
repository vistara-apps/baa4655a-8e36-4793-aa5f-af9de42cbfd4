export interface User {
  walletAddress: string;
  username?: string;
  didProfileHash?: string;
  tokenBalance: number;
}

export interface Video {
  videoId: string;
  userId: string;
  title: string;
  description: string;
  videoUrl?: string;
  templateUsed?: string;
  generationParams: {
    prompt?: string;
    style?: string;
    duration?: number;
    resolution?: string;
  };
  createdAt: Date;
  isNftMinted: boolean;
  nftContractAddress?: string;
  tokenId?: string;
  status: 'generating' | 'completed' | 'failed';
  progress?: number;
}

export interface Template {
  templateId: string;
  name: string;
  description: string;
  previewUrl: string;
  assetUrls: string[];
  category: string;
}

export interface DIDRecord {
  did: string;
  verificationStatus: 'pending' | 'verified' | 'failed';
  linkedWalletAddress: string;
}

export interface GenerationRequest {
  prompt: string;
  style: string;
  duration: number;
  resolution: string;
  templateId?: string;
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  animation_url: string;
  attributes: Array<{
    trait_type: string;
    value: string;
  }>;
}
