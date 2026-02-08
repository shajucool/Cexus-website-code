import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <motion.header
      className="fixed top-0 left-0 z-50 p-4 md:p-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Link 
        to="/" 
        className="flex items-center gap-3 group"
        data-testid="header-logo-link"
      >
        <img 
          src="https://customer-assets.emergentagent.com/job_unified-network/artifacts/6wyta6k9_Cexus%20Registry.PNG"
          alt="CEXUS"
          className="w-10 h-10 md:w-12 md:h-12 object-contain logo-blend-small transition-transform group-hover:scale-110"
        />
        <span className="text-white/80 text-xs md:text-sm tracking-[0.2em] font-light group-hover:text-white transition-colors">
          CEXUS
        </span>
      </Link>
    </motion.header>
  );
};

export default Header;
