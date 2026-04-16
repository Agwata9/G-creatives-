import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WHATSAPP_LINK } from '@/src/constants';

export default function ProjectInquiryCTA() {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-5xl mx-auto bg-[#0A0A0A] rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
            Have a project in mind?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            We're always excited to hear about new ideas and how we can help bring them to life. Let's start a conversation.
          </p>
          <Button asChild size="lg" className="rounded-full px-10 h-16 text-xl bg-primary hover:bg-primary/90">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <MessageCircle className="w-6 h-6 mr-3" />
              Start Inquiry
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
