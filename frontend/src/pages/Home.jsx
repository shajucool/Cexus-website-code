import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="page-wrapper" data-testid="home-page">
      {/* Subtle ambient particles */}
      <div className="ambient-particles" />
      
      <motion.div
        className="flex flex-col items-center justify-center text-center relative z-10"
        initial="initial"
        animate="animate"
        transition={{ staggerChildren: 0.2 }}
      >
        {/* Logo - SVG version for clean rendering */}
        <motion.div
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="logo-container mb-8"
        >
          <svg 
            viewBox="0 0 200 200" 
            className="w-48 h-48 md:w-64 md:h-64"
            data-testid="cexus-logo"
          >
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E5E7EB" />
                <stop offset="100%" stopColor="#9CA3AF" />
              </linearGradient>
            </defs>
            {/* Large C */}
            <text 
              x="50" 
              y="140" 
              fontSize="160" 
              fontFamily="Georgia, serif" 
              fill="url(#logoGradient)"
              opacity="0.9"
            >
              C
            </text>
            {/* CEXUS text */}
            <text 
              x="95" 
              y="105" 
              fontSize="16" 
              fontFamily="Questrial, sans-serif" 
              fill="#FFFFFF" 
              letterSpacing="4"
            >
              CEXUS
            </text>
            {/* UMBRA text */}
            <text 
              x="105" 
              y="122" 
              fontSize="10" 
              fontFamily="Questrial, sans-serif" 
              fill="#9CA3AF" 
              letterSpacing="2"
            >
              UMBRA
            </text>
          </svg>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          className="cta-button text-sm md:text-base mt-8"
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          onClick={() => navigate('/vision')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="enter-umbra-btn"
        >
          {t('enterUmbra')}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Home;
