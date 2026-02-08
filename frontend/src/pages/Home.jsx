import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="page-wrapper" data-testid="home-page">
      <motion.div
        className="flex flex-col items-center justify-center text-center"
        initial="initial"
        animate="animate"
        transition={{ staggerChildren: 0.2 }}
      >
        {/* Logo */}
        <motion.div
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img
            src="https://customer-assets.emergentagent.com/job_e86ceccd-5e82-4cdc-81be-a8ff7d2f37fc/artifacts/5b5fny42_1.png"
            alt="CEXUS Logo"
            className="logo-image w-48 h-48 md:w-64 md:h-64 mb-8"
            data-testid="cexus-logo"
          />
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          className="brand-text text-4xl md:text-6xl text-white mb-2"
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          data-testid="brand-name"
        >
          C E X U S
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="brand-subtext text-sm md:text-base text-gray-300 mb-16 tracking-widest"
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          data-testid="brand-subtext"
        >
          UMBRA
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className="cta-button text-sm md:text-base"
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.6 }}
          onClick={() => navigate('/vision')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="discover-tnw-btn"
        >
          DISCOVER TNW
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Home;
