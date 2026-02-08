import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Vision = () => {
  const navigate = useNavigate();
  const whoWeAreRef = useRef(null);
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  const scrollToWhoWeAre = () => {
    whoWeAreRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div data-testid="vision-page">
      {/* Space background with stars */}
      <div className="space-bg">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        <div className="cosmic-dust"></div>
      </div>
      
      {/* Our Vision Section */}
      <section className="section" data-testid="vision-section">
        <motion.div
          className="text-center relative z-10"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.h2
            className="section-title text-white mb-12"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            data-testid="vision-title"
          >
            {t('ourVision')}
          </motion.h2>

          <motion.p
            className="vision-text text-lg md:text-xl text-gray-200 mx-auto px-4"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            data-testid="vision-statement"
          >
            {t('visionStatement')}
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator animate-bounce-slow cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={scrollToWhoWeAre}
          data-testid="scroll-indicator"
        >
          <ChevronDown size={40} />
        </motion.div>
      </section>

      {/* Who Are We Section */}
      <section className="section" ref={whoWeAreRef} data-testid="who-we-are-section">
        <motion.div
          className="text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="section-title text-white mb-12"
            data-testid="who-we-are-title"
          >
            {t('whoAreWe')}
          </motion.h2>

          <motion.p
            className="vision-text text-lg md:text-xl text-gray-200 mx-auto px-4 mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="who-we-are-text"
          >
            {t('whoAreWeText')}
          </motion.p>

          {/* The Evolution Button */}
          <motion.button
            className="cta-button text-sm md:text-base"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            viewport={{ once: true }}
            onClick={() => navigate('/evolution')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="evolution-btn"
          >
            {t('theEvolution')}
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Vision;
