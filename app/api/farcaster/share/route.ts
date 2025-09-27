import { NextRequest, NextResponse } from 'next/server';
import { shareToFarcaster } from '@/lib/farcaster-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoId, walletAddress, message, isNFT } = body;

    if (!videoId || !walletAddress) {
      return NextResponse.json(
        { error: 'Video ID and wallet address are required' },
        { status: 400 }
      );
    }

    // Share to Farcaster
    const shareResult = await shareToFarcaster({
      videoId,
      walletAddress,
      message: message || 'Check out my AI-generated video!',
      isNFT: isNFT || false,
    });

    if (!shareResult.success) {
      return NextResponse.json(
        { error: 'Failed to share to Farcaster', details: shareResult.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      cast: shareResult.cast,
    });

  } catch (error) {
    console.error('Farcaster sharing error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

