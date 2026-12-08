import portfolioData from '@/data/portfolio.json';
import { useLanguage } from './LanguageContext';

export type Profile = typeof portfolioData.profile;
export type Social = typeof portfolioData.social;
export type Technology = typeof portfolioData.technologies[0];
export type CodeSymbol = typeof portfolioData.codeSymbols[0];
export type About = typeof portfolioData.about;
export type JourneyItem = typeof portfolioData.journey[0];
export type SkillCategory = typeof portfolioData.skills.categories[0];
export type SkillStat = typeof portfolioData.skills.stats[0];
export type Project = typeof portfolioData.projects[0];

// Multi-language text type
export type MultiLangText = string | { en?: string; hi?: string; ur?: string; ar?: string };

// Helper to get text in current language
export const getLocalizedText = (text: MultiLangText, lang: string): string => {
  if (typeof text === 'string') return text;
  return text[lang as keyof typeof text] || text.en || '';
};

export const data = portfolioData;

// Hook-based getters that use current language
export const useProfile = () => {
  const { language } = useLanguage();
  const p = data.profile;
  return {
    ...p,
    name: getLocalizedText(p.name as MultiLangText, language),
    title: getLocalizedText(p.title as MultiLangText, language),
    description: getLocalizedText(p.description as MultiLangText, language),
    location: getLocalizedText(p.location as MultiLangText, language),
  };
};

export const useAbout = () => {
  const { language } = useLanguage();
  const a = data.about;
  return {
    ...a,
    subtitle: getLocalizedText(a.subtitle as MultiLangText, language),
    journeyTitle: getLocalizedText(a.journeyTitle as MultiLangText, language),
    descriptions: a.descriptions.map(d => getLocalizedText(d as MultiLangText, language)),
    coreQualities: a.coreQualities.map(q =>
      getLocalizedText(q as MultiLangText, language)
    ),
    highlights: a.highlights.map(h => ({
      ...h,
      title: getLocalizedText(h.title as MultiLangText, language),
      description: getLocalizedText(h.description as MultiLangText, language),
    })),
  };
};

export const useJourney = () => {
  const { language } = useLanguage();
  return data.journey.map(item => ({
    ...item,
    title: getLocalizedText(item.title as MultiLangText, language),
    organization: getLocalizedText(item.organization as MultiLangText, language),
    description: getLocalizedText(item.description as MultiLangText, language),
    highlights: item.highlights?.map((h: MultiLangText) => 
      typeof h === 'string' ? h : getLocalizedText(h, language)
    ) || []
  }));
};

export const useHero = () => {
  const { language } = useLanguage();
  const h = data.hero;
  return {
    ...h,
    greeting: getLocalizedText(h.greeting as MultiLangText, language),
    ctaButtons: {
      primary: getLocalizedText(h.ctaButtons.primary as MultiLangText, language),
      secondary: getLocalizedText(h.ctaButtons.secondary as MultiLangText, language),
    }
  };
};

export const useSkills = () => {
  const { language } = useLanguage();
  const s = data.skills;
  return {
    ...s,
    stats: s.stats.map(stat => ({
      ...stat,
      label: getLocalizedText(stat.label as MultiLangText, language),
    })),
    categories: s.categories.map(c => ({
      ...c,
      category: getLocalizedText(c.category as MultiLangText, language),
    })),
  };
};

export const useTestimonials = () => {
  const { language } = useLanguage();
  return data.testimonials.map((testimonial) => ({
    ...testimonial,
    role: getLocalizedText(testimonial.role as MultiLangText, language),
    content: getLocalizedText(testimonial.content as MultiLangText, language),
  }));
};

export const useProjects = () => {
  const { language } = useLanguage();
  return data.projects.map(p => ({
    ...p,
    title: getLocalizedText(p.title as MultiLangText, language),
    platform: getLocalizedText(p.platform as MultiLangText, language),
    description: getLocalizedText(p.description as MultiLangText, language),
    role: getLocalizedText(p.role as MultiLangText, language),
    features: p.features?.map((f: MultiLangText) =>
      typeof f === 'string' ? f : getLocalizedText(f, language)
    ) || [],
  }));
};

// Standard getters (unchanged - fallback for server components)
export const getProfile = () => data.profile;
export const getSocial = () => data.social;
export const getTechnologies = () => data.technologies;
export const getCodeSymbols = () => data.codeSymbols;
export const getAbout = () => data.about;
export const getJourney = () => data.journey;
export const getSkills = () => data.skills;
export const getProjects = () => data.projects;
