import { getUserByWallet, updateUserBalance } from './database';

export async function deductTokens(walletAddress: string, amount: number): Promise<boolean> {
  try {
    const user = await getUserByWallet(walletAddress);
    if (!user) {
      throw new Error('User not found');
    }

    if (user.tokenBalance < amount) {
      throw new Error('Insufficient balance');
    }

    await updateUserBalance(walletAddress, user.tokenBalance - amount);
    return true;
  } catch (error) {
    console.error('Token deduction failed:', error);
    return false;
  }
}

export async function addTokens(walletAddress: string, amount: number): Promise<boolean> {
  try {
    const user = await getUserByWallet(walletAddress);
    if (!user) {
      throw new Error('User not found');
    }

    await updateUserBalance(walletAddress, user.tokenBalance + amount);
    return true;
  } catch (error) {
    console.error('Token addition failed:', error);
    return false;
  }
}

export async function getTokenBalance(walletAddress: string): Promise<number> {
  try {
    const user = await getUserByWallet(walletAddress);
    return user?.tokenBalance || 0;
  } catch (error) {
    console.error('Failed to get token balance:', error);
    return 0;
  }
}

export function calculateGenerationCost(resolution: string, duration: number): number {
  const costs = {
    '720p': { 15: 1, 30: 2, 60: 4, 120: 8 },
    '1080p': { 15: 2, 30: 4, 60: 8, 120: 16 },
    '4k': { 15: 4, 30: 8, 60: 16, 120: 32 },
  };

  return costs[resolution as keyof typeof costs]?.[duration as keyof typeof costs['720p']] || 1;
}

export function calculateNFTMintCost(): number {
  return 5; // Fixed cost for NFT minting
}

export function calculateRewardTokens(action: 'video_generation' | 'nft_mint' | 'referral'): number {
  const rewards = {
    video_generation: 1, // Reward for generating videos
    nft_mint: 2, // Reward for minting NFTs
    referral: 10, // Reward for referrals
  };

  return rewards[action] || 0;
}

