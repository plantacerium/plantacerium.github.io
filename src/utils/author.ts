/**
 * Author Configuration and Utility Functions
 * Aligned with XenoJungle Starship v2 tokens
 */

export const authorConfig = {
  Humano: {
    aura: 'aura-human',
    auraClass: 'text-caramel',
    color: '#F5B056',
    colorRgb: '245, 176, 86',
    glowOpacity: 0.18,
    icon: '◈',
  },
  LLM: {
    aura: 'aura-llm',
    auraClass: 'text-ai-purple',
    color: '#D8B36A',
    colorRgb: '216, 179, 106',
    glowOpacity: 0.18,
    icon: '⬡',
  },
  SSM: {
    aura: 'aura-ssm',
    auraClass: 'text-ai-cyan',
    color: '#2EE59D',
    colorRgb: '46, 229, 157',
    glowOpacity: 0.18,
    icon: '⚡',
  },
  Híbrido: {
    aura: 'aura-hybrid',
    auraClass: 'text-gradient',
    color: '#2EE59D',
    colorRgb: '46, 229, 157',
    glowOpacity: 0.15,
    icon: '✦',
  },
} as const;

export type AuthorType = keyof typeof authorConfig;

export const getAuthorAura = (author: string): string => {
  return authorConfig[author as AuthorType]?.aura ?? 'aura-neutral';
};

export const getAuthorClass = (author: string): string => {
  return authorConfig[author as AuthorType]?.auraClass ?? 'text-starlight';
};

export const getAuthorColor = (author: string): string => {
  return authorConfig[author as AuthorType]?.color ?? '#F4F4F0';
};

export const getAuthorColorRgb = (author: string): string => {
  return authorConfig[author as AuthorType]?.colorRgb ?? '244, 244, 240';
};

export const getAuthorGlowOpacity = (author: string): number => {
  return authorConfig[author as AuthorType]?.glowOpacity ?? 0.1;
};

export const getAuthorIcon = (author: string): string => {
  return authorConfig[author as AuthorType]?.icon ?? '◎';
};

export const getAuthorConfig = (author: string) => {
  return (
    authorConfig[author as AuthorType] ?? {
      aura: 'aura-neutral',
      auraClass: 'text-starlight',
      color: '#F4F4F0',
      colorRgb: '244, 244, 240',
      glowOpacity: 0.1,
      icon: '◎',
    }
  );
};
