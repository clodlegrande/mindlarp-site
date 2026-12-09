export type PageRoute = 'home' | 'models' | 'docs' | 'pricing' | 'changelog';

export const CHAT_URL = 'https://chat.mindlarp.com';

export const SOCIAL_LINKS = {
  github: 'https://github.com/ClodLeGrande',
  huggingface: 'https://huggingface.co/mindlarp',
  telegram: 'https://t.me/ClodLeGrande',
} as const;

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  models: '/models',
  docs: '/docs',
  pricing: '/pricing',
  changelog: '/changelog',
};

export const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'MindLarp — Larp 1 & Larp 1 Coder',
  models: 'Models — Larp 1 & Larp 1 Coder | MindLarp',
  docs: 'Documentation — MindLarp API & SDKs',
  pricing: 'Pricing & Subscriptions — MindLarp',
  changelog: 'Changelog — Larp 1 & Larp 1 Coder | MindLarp',
};
