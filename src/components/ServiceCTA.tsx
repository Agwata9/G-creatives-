import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function ServiceCTA() {
  return (
    <div className="mt-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 bg-[#fafafa] rounded-[2.5rem] border border-border/50"
      >
        <div className="text-left">
          <h3 className="text-2xl font-display font-bold mb-2">Need a custom solution?</h3>
          <p className="text-foreground/50">We offer tailored packages for unique business needs.</p>
        </div>
        <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg">
          <Link to="/book">
            Book a Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
