import { motion } from 'motion/react';
import { PORTFOLIO } from '@/src/constants';
import { ArrowUpRight } from 'lucide-react';
import PortfolioHero from '@/src/components/PortfolioHero';
import ProjectInquiryCTA from '@/src/components/ProjectInquiryCTA';

export default function Portfoliopage() {
  return (
    <main className="bg-[#fafafa]">
      <PortfolioHero />
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-12">
          {PORTFOLIO.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 shadow-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ArrowUpRight className="w-10 h-10" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
                    {item.category}
                  </div>
                  <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-foreground/60 max-w-lg">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <ProjectInquiryCTA />
    </main>
  );
}
