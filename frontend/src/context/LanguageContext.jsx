import { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    enterUmbra: 'ENTER UMBRA',
    ourVision: 'Our Vision',
    visionStatement: 'A unified, resilient network where individuals and communities evolve through contribution, alignment, and shared infrastructure.',
    whoAreWe: 'Who Are We',
    whoAreWeText: 'CEXUS is an independent infrastructure system that powers platforms and communities by connecting people, skills, and ideas into a structured network.',
    theEvolution: 'The Evolution',
    evolutionText: 'To enable collaboration and opportunity beyond traditional systems by providing the framework that allows independent ecosystems to grow and function.',
    discoverPersonalities: 'Discover Cexus Personalities',
    mtlNetwork: 'MTL MUSIC NETWORK',
    enterNetwork: 'Enter Network',
    streetzIndeed: 'STREETZ INDEED',
    explorePlatform: 'Explore Platform',
    beyondReality: 'Beyond Reality',
  },
  fr: {
    enterUmbra: 'ENTRER UMBRA',
    ourVision: 'Notre Vision',
    visionStatement: 'Un réseau unifié et résilient où les individus et les communautés évoluent grâce à la contribution, l\'alignement et l\'infrastructure partagée.',
    whoAreWe: 'Qui Sommes-Nous',
    whoAreWeText: 'CEXUS est un système d\'infrastructure indépendant qui alimente les plateformes et les communautés en connectant les personnes, les compétences et les idées dans un réseau structuré.',
    theEvolution: 'L\'Évolution',
    evolutionText: 'Permettre la collaboration et les opportunités au-delà des systèmes traditionnels en fournissant le cadre qui permet aux écosystèmes indépendants de croître et de fonctionner.',
    discoverPersonalities: 'Découvrir les Personnalités Cexus',
    mtlNetwork: 'MTL MUSIC NETWORK',
    enterNetwork: 'Entrer dans le Réseau',
    streetzIndeed: 'STREETZ INDEED',
    explorePlatform: 'Explorer la Plateforme',
    beyondReality: 'Au-delà de la Réalité',
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('cexus-language');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('cexus-language', language);
  }, [language]);

  const t = (key) => translations[language][key] || key;

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
