# AuthentiVid AI

A decentralized platform for creators to generate AI-powered videos, ensure content authenticity with DID, and monetize securely on Base.

## Features

- **AI Video Generation**: Create professional videos from text prompts or templates
- **Decentralized Identity (DID)**: Verify creator identity and establish content authenticity
- **NFT Minting**: Mint videos as NFTs for verifiable ownership and trading
- **Social Integration**: Share directly to Farcaster and other social platforms
- **Base Integration**: Built for Base Wallet MiniApps with OnchainKit

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Blockchain**: Base (Ethereum L2)
- **Wallet Integration**: OnchainKit, Wagmi
- **Styling**: Tailwind CSS with custom design system
- **Identity**: Decentralized Identity (DID) integration
- **Storage**: IPFS for decentralized video and metadata storage

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your API keys:
   ```bash
   cp .env.local .env.local
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Core Components

### Video Generation
- Text-to-video AI generation
- Template-based creation
- Multiple styles and resolutions
- Real-time generation progress

### DID Integration
- Decentralized identity verification
- Content authenticity proof
- Creator reputation system

### NFT Minting
- On-chain video ownership
- Metadata storage on IPFS
- Trading and marketplace integration

### Social Features
- Farcaster integration
- Direct sharing from app
- Community engagement tools

## Theme System

The app supports multiple blockchain themes:
- **Default**: Professional video editing theme (dark navy + gold)
- **Celo**: Black background with yellow accents
- **Solana**: Dark purple with magenta accents
- **Base**: Dark blue with Base blue accents
- **Coinbase**: Navy background with Coinbase blue

Visit `/theme-preview` to see all available themes.

## API Integration

### Required APIs
- **Base Client SDK**: Wallet and transaction management
- **AI Video Generation**: Backend video processing service
- **DID Service**: Identity verification and management
- **IPFS/Arweave**: Decentralized storage for videos and metadata
- **Farcaster Protocol**: Social platform integration

### Mock Implementation
This demo includes mock implementations for:
- Video generation (simulated processing)
- DID verification (local storage)
- NFT minting (simulated transactions)

## User Flows

1. **Onboarding**: Connect wallet → Set up DID → Verify identity
2. **Video Creation**: Choose prompt/template → Configure settings → Generate video
3. **Monetization**: Review video → Mint as NFT → Share to social platforms

## Development

### Project Structure
```
app/
├── components/          # Reusable UI components
├── lib/                # Utilities and types
├── theme-preview/      # Theme demonstration page
├── globals.css         # Global styles and theme variables
├── layout.tsx          # Root layout with providers
├── page.tsx            # Main application page
└── providers.tsx       # OnchainKit and other providers

components/
├── AppShell.tsx        # Main app layout and navigation
├── VideoGenerator.tsx  # Video creation interface
├── VideoPreview.tsx    # Video display and controls
├── DIDConnect.tsx      # Identity verification component
├── NFTMint.tsx         # NFT minting interface
├── GenButton.tsx       # Styled button component
└── ThemeProvider.tsx   # Theme management
```

### Key Technologies
- **Next.js 15**: App Router, Server Components, TypeScript
- **OnchainKit**: Base wallet integration and blockchain interactions
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **Lucide React**: Icon library with consistent design
- **TypeScript**: Full type safety throughout the application

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js applications.

## License

MIT License - see LICENSE file for details.
