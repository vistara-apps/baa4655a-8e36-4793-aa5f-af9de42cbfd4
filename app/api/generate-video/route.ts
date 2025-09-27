import { NextRequest, NextResponse } from 'next/server';
import { generateVideo } from '@/lib/video-service';
import { validateVideoGenerationRequest } from '@/lib/validation';
import { deductTokens, calculateGenerationCost } from '@/lib/token-economy';
import { getUserByWallet, saveVideo, createUser } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, style, duration, resolution, templateId, walletAddress } = body;

    // Validate request
    const validation = validateVideoGenerationRequest(prompt, style, duration, resolution, walletAddress);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.errors },
        { status: 400 }
      );
    }

    // Get or create user
    let user = await getUserByWallet(walletAddress);
    if (!user) {
      user = await createUser(walletAddress);
    }

    // Calculate cost
    const cost = calculateGenerationCost(resolution, duration);
    if (user.tokenBalance < cost) {
      return NextResponse.json(
        { error: 'Insufficient tokens', required: cost, available: user.tokenBalance },
        { status: 402 }
      );
    }

    // Deduct tokens
    await deductTokens(walletAddress, cost);

    // Generate video
    const videoResult = await generateVideo({
      prompt,
      style,
      duration,
      resolution,
      templateId,
      walletAddress,
    });

    if (!videoResult.success) {
      // Refund tokens on failure
      await deductTokens(walletAddress, -cost);
      return NextResponse.json(
        { error: 'Video generation failed', details: videoResult.error },
        { status: 500 }
      );
    }

    // Save video to database
    await saveVideo(videoResult.video!);

    return NextResponse.json({
      success: true,
      video: videoResult.video,
      cost,
      newBalance: user.tokenBalance - cost,
    });

  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

