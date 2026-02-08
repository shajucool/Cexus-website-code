import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Evolution = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  const projects = [
    {
      id: 'mtl',
      title: 'MTL MUSIC NETWORK',
      buttonText: 'Enter Network',
      link: 'https://mtlmusicnetwork.com',
      image: 'https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGZ1dHVyaXN0aWMlMjBuZXR3b3JrJTIwbm9kZXMlMjBkYXJrJTIwYmx1ZXxlbnwwfHx8fDE3NzA1NTMyNjN8MA&ixlib=rb-4.1.0&q=85',
    },
    {
      id: 'streetz',
      title: 'STREETZ INDEED',
      buttonText: 'Explore Platform',
      link: 'https://streetzindeed.com',
      image: 'https://images.unsplash.com/photo-1768404859731-2f440e586041?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHx1cmJhbiUyMHN0cmVldCUyMGN1bHR1cmUlMjBhcnRpc3RpYyUyMGFic3RyYWN0JTIwZGFya3xlbnwwfHx8fDE3NzA1NTMyNjd8MA&ixlib=rb-4.1.0&q=85',
    },
  ];

  return (
    <div data-testid="evolution-page">
      {/* The Evolution Section */}
      <section className="section" data-testid="evolution-section">
        <motion.div
          className="text-center content-container"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.p
            className="vision-text text-lg md:text-xl text-gray-200 mx-auto px-4"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            data-testid="evolution-text"
          >
            To enable collaboration and opportunity beyond traditional systems by
            providing the framework that allows independent ecosystems to grow and
            function.
          </motion.p>
        </motion.div>
      </section>

      {/* Join The Movement Section */}
      <section className="section pt-0" data-testid="join-movement-section">
        <motion.div
          className="text-center content-container"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="section-title text-white mb-16"
            data-testid="join-movement-title"
          >
            Join The Movement
          </motion.h2>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-4">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                data-testid={`project-card-${project.id}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card-image"
                />
                <div className="project-card-content">
                  <h3 className="project-card-title" data-testid={`project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-button w-fit"
                    data-testid={`project-btn-${project.id}`}
                  >
                    {project.buttonText}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Evolution;
