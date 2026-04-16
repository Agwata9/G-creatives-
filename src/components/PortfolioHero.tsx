import { motion } from 'motion/react';

export default function PortfolioHero() {
  return (
    <section className="pt-40 pb-20 bg-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-7xl md:text-9xl font-display font-bold tracking-tighter mb-8">
            Work<span className="text-primary">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/50 max-w-2xl mx-auto leading-relaxed">
            A collection of our most impactful projects, where strategy meets creativity to deliver exceptional results.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
