import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Evolution = () => {
  const { t } = useLanguage();
  
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  const projects = [
    {
      id: 'mtl',
      titleKey: 'mtlNetwork',
      buttonKey: 'enterNetwork',
      link: 'https://mtlmusicnetwork.com',
    },
    {
      id: 'streetz',
      titleKey: 'streetzIndeed',
      buttonKey: 'explorePlatform',
      link: 'https://streetzindeed.com',
    },
  ];

  return (
    <div data-testid="evolution-page">
      {/* Space background with stars */}
      <div className="space-bg">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        <div className="nebula-glow"></div>
      </div>
      
      {/* The Evolution Section */}
      <section className="section" data-testid="evolution-section">
        <motion.div
          className="text-center content-container relative z-10"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.2 }}
        >
          {/* Subtle "beyond" hint */}
          <motion.div
            className="beyond-hint mb-8"
            variants={fadeInUp}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <Sparkles className="w-5 h-5 text-white/30 mx-auto" />
          </motion.div>
          
          <motion.p
            className="vision-text text-lg md:text-xl text-gray-200 mx-auto px-4"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            data-testid="evolution-text"
          >
            {t('evolutionText')}
          </motion.p>
        </motion.div>
      </section>

      {/* Discover Cexus Personalities Section */}
      <section className="section pt-0" data-testid="personalities-section">
        <motion.div
          className="text-center content-container relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="section-title text-white mb-16"
            data-testid="personalities-title"
          >
            {t('discoverPersonalities')}
          </motion.h2>

          {/* Personality Buttons - Clean minimal layout */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 px-4">
            {projects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="personality-button group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`personality-btn-${project.id}`}
              >
                <span className="personality-title">{t(project.titleKey)}</span>
                <span className="personality-action">
                  {t(project.buttonKey)}
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.a>
            ))}
          </div>
          
          {/* Subtle revolution hint */}
          <motion.p
            className="text-white/20 text-xs tracking-[0.3em] uppercase mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            viewport={{ once: true }}
          >
            {t('beyondReality')}
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
};

export default Evolution;
