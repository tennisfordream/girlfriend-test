/**
 * Test data for girlfriend.ai continuous testing platform
 * Contains all AI Companions and test configuration
 */

export const TEST_CREDENTIALS = {
  email: process.env.GIRLFRIEND_AI_EMAIL || 'allinplan@oxdh.com',
  password: process.env.GIRLFRIEND_AI_PASSWORD || '@Test001',
};

export const AI_COMPANIONS = [
  {
    id: 'alina-zinchenko',
    name: 'Alina Zinchenko',
    traits: 'Stylish, Witty, Bold',
  },
  {
    id: 'zoe-murphy',
    name: 'Zoe Murphy',
    traits: 'Creative, Spontaneous, Soulful',
  },
  {
    id: 'jung-nari',
    name: 'Jung Nari',
    traits: 'Vibey, Unpredictable, Electric',
  },
  {
    id: 'chloe-oconnor',
    name: 'Chloe O\'Connor',
    traits: 'Motivating, Playful, Loyal',
  },
];

export const TEST_MESSAGES = {
  greeting: 'Hello',
  question: 'How are you?',
  imageRequest: 'Send me an image',
  audioRequest: 'Send me a voice message',
};

export const TEST_CONFIG = {
  baseURL: 'https://girlfriend.ai',
  timeout: 30000,
  navigationTimeout: 30000,
  responseTimeout: 60000, // For AI responses
};
