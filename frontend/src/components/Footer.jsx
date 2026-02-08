import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <motion.footer
      className="fixed bottom-0 left-0 right-0 z-50 py-4 px-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 text-white/40 text-xs tracking-wider">
        <span>© {currentYear} CEXUS. All rights reserved.</span>
        <span className="hidden md:inline">|</span>
        <span>
          Founded by{' '}
          <a
            href="https://www.instagram.com/casperthe6ix?igsh=a3A4YTEyNDBycTlk&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors underline-offset-2 hover:underline"
            data-testid="founder-link"
          >
            Casper
          </a>
        </span>
      </div>
    </motion.footer>
  );
};

export default Footer;
