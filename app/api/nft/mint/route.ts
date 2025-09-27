import { NextRequest, NextResponse } from 'next/server';
import { mintNFT } from '@/lib/nft-contract';
import { validateNFTMintRequest } from '@/lib/validation';
import { deductTokens, calculateNFTMintCost } from '@/lib/token-economy';
import { getUserByWallet, getVideoById, saveVideo } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoId, walletAddress } = body;

    // Validate request
    const validation = validateNFTMintRequest(videoId, walletAddress);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.errors },
        { status: 400 }
      );
    }

    // Get user and video
    const user = await getUserByWallet(walletAddress);
    const video = await getVideoById(videoId);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    if (!video) {
      return NextResponse.json(
        { error: 'Video not found' },
        { status: 404 }
      );
    }

    if (video.isNftMinted) {
      return NextResponse.json(
        { error: 'Video already minted as NFT' },
        { status: 400 }
      );
    }

    // Check balance
    const cost = calculateNFTMintCost();
    if (user.tokenBalance < cost) {
      return NextResponse.json(
        { error: 'Insufficient tokens', required: cost, available: user.tokenBalance },
        { status: 402 }
      );
    }

    // Mint NFT
    const mintResult = await mintNFT(video, walletAddress);
    if (!mintResult.success) {
      return NextResponse.json(
        { error: 'NFT minting failed', details: mintResult.error },
        { status: 500 }
      );
    }

    // Deduct tokens
    await deductTokens(walletAddress, cost);

    // Update video record
    const updatedVideo = {
      ...video,
      isNftMinted: true,
      nftContractAddress: mintResult.contractAddress,
      tokenId: mintResult.tokenId,
    };

    await saveVideo(updatedVideo);

    return NextResponse.json({
      success: true,
      nft: {
        contractAddress: mintResult.contractAddress,
        tokenId: mintResult.tokenId,
        transactionHash: mintResult.transactionHash,
      },
      cost,
      newBalance: user.tokenBalance - cost,
    });

  } catch (error) {
    console.error('NFT minting error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

