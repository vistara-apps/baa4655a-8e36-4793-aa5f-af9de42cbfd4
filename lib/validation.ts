interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateVideoGenerationRequest(
  prompt: string,
  style: string,
  duration: number,
  resolution: string,
  walletAddress: string
): ValidationResult {
  const errors: string[] = [];

  if (!prompt || prompt.trim().length < 10) {
    errors.push('Prompt must be at least 10 characters long');
  }

  if (!style || !['realistic', 'animated', 'cinematic', 'minimalist'].includes(style)) {
    errors.push('Invalid style selected');
  }

  if (!duration || ![15, 30, 60, 120].includes(duration)) {
    errors.push('Invalid duration selected');
  }

  if (!resolution || !['720p', '1080p', '4k'].includes(resolution)) {
    errors.push('Invalid resolution selected');
  }

  if (!walletAddress || !walletAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
    errors.push('Invalid wallet address');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateDIDRequest(did: string, walletAddress: string): ValidationResult {
  const errors: string[] = [];

  if (did && !did.startsWith('did:')) {
    errors.push('Invalid DID format');
  }

  if (!walletAddress || !walletAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
    errors.push('Invalid wallet address');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateNFTMintRequest(videoId: string, walletAddress: string): ValidationResult {
  const errors: string[] = [];

  if (!videoId || videoId.length < 10) {
    errors.push('Invalid video ID');
  }

  if (!walletAddress || !walletAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
    errors.push('Invalid wallet address');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateFarcasterShareRequest(
  videoId: string,
  walletAddress: string,
  message: string
): ValidationResult {
  const errors: string[] = [];

  if (!videoId || videoId.length < 10) {
    errors.push('Invalid video ID');
  }

  if (!walletAddress || !walletAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
    errors.push('Invalid wallet address');
  }

  if (!message || message.trim().length < 5) {
    errors.push('Message must be at least 5 characters long');
  }

  if (message.length > 280) {
    errors.push('Message must be less than 280 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

