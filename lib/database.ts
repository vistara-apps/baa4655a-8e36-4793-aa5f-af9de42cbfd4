import { User, Video, DIDRecord } from './types';

// In-memory database for demo purposes
// In production, this would connect to PostgreSQL, MongoDB, or similar
const users: Map<string, User> = new Map();
const videos: Map<string, Video> = new Map();
const didRecords: Map<string, DIDRecord> = new Map();

// Initialize with some demo data
users.set('0x1234567890123456789012345678901234567890', {
  walletAddress: '0x1234567890123456789012345678901234567890',
  username: 'DemoUser',
  tokenBalance: 150,
});

export async function getUserByWallet(walletAddress: string): Promise<User | null> {
  return users.get(walletAddress) || null;
}

export async function createUser(walletAddress: string, initialTokens: number = 100): Promise<User> {
  const user: User = {
    walletAddress,
    tokenBalance: initialTokens,
  };
  users.set(walletAddress, user);
  return user;
}

export async function updateUserBalance(walletAddress: string, newBalance: number): Promise<void> {
  const user = users.get(walletAddress);
  if (user) {
    user.tokenBalance = Math.max(0, newBalance);
    users.set(walletAddress, user);
  }
}

export async function saveVideo(video: Video): Promise<void> {
  videos.set(video.videoId, video);
}

export async function getVideoById(videoId: string): Promise<Video | null> {
  return videos.get(videoId) || null;
}

export async function getVideosByUser(userId: string): Promise<Video[]> {
  return Array.from(videos.values()).filter(video => video.userId === userId);
}

export async function saveDIDRecord(record: DIDRecord): Promise<void> {
  didRecords.set(record.did, record);
}

export async function getDIDRecord(did: string): Promise<DIDRecord | null> {
  return didRecords.get(did) || null;
}

export async function getDIDRecordByWallet(walletAddress: string): Promise<DIDRecord | null> {
  for (const record of didRecords.values()) {
    if (record.linkedWalletAddress === walletAddress) {
      return record;
    }
  }
  return null;
}

