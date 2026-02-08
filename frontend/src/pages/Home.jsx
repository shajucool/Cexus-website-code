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
      {/* Space background with stars */}
      <div className="space-bg">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        <div className="cosmic-dust"></div>
      </div>
      
      <motion.div
        className="flex flex-col items-center justify-center text-center relative z-10"
        initial="initial"
        animate="animate"
        transition={{ staggerChildren: 0.2 }}
      >
        {/* Logo - User provided image */}
        <motion.div
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="logo-container mb-12"
        >
          <img 
            src="https://customer-assets.emergentagent.com/job_unified-network/artifacts/6wyta6k9_Cexus%20Registry.PNG"
            alt="CEXUS Logo"
            className="w-64 h-64 md:w-80 md:h-80 object-contain logo-blend"
            data-testid="cexus-logo"
          />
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
