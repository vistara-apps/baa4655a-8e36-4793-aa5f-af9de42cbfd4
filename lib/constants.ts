export const VIDEO_STYLES = [
  { id: 'cinematic', name: 'Cinematic', description: 'Professional movie-like quality' },
  { id: 'animated', name: 'Animated', description: 'Cartoon and animation style' },
  { id: 'realistic', name: 'Realistic', description: 'Photorealistic rendering' },
  { id: 'artistic', name: 'Artistic', description: 'Creative and stylized' },
  { id: 'minimal', name: 'Minimal', description: 'Clean and simple design' },
];

export const VIDEO_DURATIONS = [
  { value: 15, label: '15 seconds' },
  { value: 30, label: '30 seconds' },
  { value: 60, label: '1 minute' },
  { value: 120, label: '2 minutes' },
];

export const VIDEO_RESOLUTIONS = [
  { value: '720p', label: '720p HD' },
  { value: '1080p', label: '1080p Full HD' },
  { value: '4k', label: '4K Ultra HD' },
];

export const GENERATION_COST = {
  '720p': { 15: 1, 30: 2, 60: 4, 120: 8 },
  '1080p': { 15: 2, 30: 4, 60: 8, 120: 16 },
  '4k': { 15: 4, 30: 8, 60: 16, 120: 32 },
};

export const SAMPLE_TEMPLATES = [
  {
    templateId: 'template-1',
    name: 'Product Showcase',
    description: 'Perfect for showcasing products with smooth transitions',
    previewUrl: '/templates/product-showcase.jpg',
    assetUrls: [],
    category: 'Business',
  },
  {
    templateId: 'template-2',
    name: 'Social Media Story',
    description: 'Engaging vertical format for social platforms',
    previewUrl: '/templates/social-story.jpg',
    assetUrls: [],
    category: 'Social',
  },
  {
    templateId: 'template-3',
    name: 'Educational Content',
    description: 'Clean layout for tutorials and explanations',
    previewUrl: '/templates/educational.jpg',
    assetUrls: [],
    category: 'Education',
  },
];
