// Application constants
export const APP_NAME = 'AuthentiVid AI';
export const APP_TAGLINE = 'Create Verified, Engaging Videos Effortlessly';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

// Token economy
export const INITIAL_TOKEN_BALANCE = 100;
export const VIDEO_GENERATION_COSTS = {
  '720p': { 15: 1, 30: 2, 60: 4, 120: 8 },
  '1080p': { 15: 2, 30: 4, 60: 8, 120: 16 },
  '4k': { 15: 4, 30: 8, 60: 16, 120: 32 },
};
export const NFT_MINT_COST = 5;

// Video generation settings
export const SUPPORTED_STYLES = ['realistic', 'animated', 'cinematic', 'minimalist'] as const;
export const SUPPORTED_DURATIONS = [15, 30, 60, 120] as const;
export const SUPPORTED_RESOLUTIONS = ['720p', '1080p', '4k'] as const;

// DID settings
export const DID_METHOD = 'did:example';

// NFT settings
export const NFT_CONTRACT_ADDRESS = '0x742d35Cc6634C0532925a3b8D0C9C0E3C5C5C5C5';
export const NFT_CHAIN_ID = 8453; // Base mainnet

// Farcaster settings
export const FARCASTER_APP_FID = process.env.NEXT_PUBLIC_FARCASTER_APP_FID || '';

// Storage settings
export const DEFAULT_STORAGE_SERVICE = 'ipfs' as const;

// UI constants
export const MAX_PROMPT_LENGTH = 500;
export const MAX_TITLE_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 500;

// Error messages
export const ERROR_MESSAGES = {
  INSUFFICIENT_TOKENS: 'Insufficient token balance',
  INVALID_WALLET: 'Invalid wallet address',
  VIDEO_GENERATION_FAILED: 'Video generation failed',
  DID_VERIFICATION_FAILED: 'DID verification failed',
  NFT_MINT_FAILED: 'NFT minting failed',
  NETWORK_ERROR: 'Network error occurred',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  VIDEO_GENERATED: 'Video generated successfully',
  DID_VERIFIED: 'DID verified successfully',
  NFT_MINTED: 'NFT minted successfully',
  SHARED_TO_FARCASTER: 'Shared to Farcaster successfully',
} as const;

// Feature flags
export const FEATURES = {
  VIDEO_GENERATION: true,
  DID_VERIFICATION: true,
  NFT_MINTING: true,
  FARCASTER_SHARING: true,
  TOKEN_ECONOMY: true,
} as const;

