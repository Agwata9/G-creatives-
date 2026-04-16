import { motion } from 'motion/react';
import { MessageCircle, Send, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WHATSAPP_LINK } from '@/src/constants';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto orange-gradient rounded-[3rem] p-12 md:p-24 text-white text-center relative overflow-hidden shadow-2xl shadow-primary/30"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">
            Let's Work Together
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 leading-relaxed">
            I'm available for both <span className="text-white font-bold">short-term projects</span> and <span className="text-white font-bold">long-term collaborations</span>. Ready to start your project?
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 h-16 text-xl font-bold shadow-xl">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <MessageCircle className="w-6 h-6 mr-3" />
                WhatsApp Us
              </a>
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 rounded-full px-10 h-16 text-xl font-bold">
              <Send className="w-6 h-6 mr-3" />
              Send Email
            </Button>
          </div>

          <div className="pt-12 border-t border-white/20">
            <p className="text-sm font-bold uppercase tracking-widest mb-8 opacity-70">Let's Connect Through</p>
            <div className="flex justify-center gap-6">
              {[
                { icon: Facebook, link: '#' },
                { icon: Twitter, link: '#' },
                { icon: Linkedin, link: '#' },
                { icon: Instagram, link: '#' },
                { icon: Send, link: '#' },
                { icon: MessageCircle, link: WHATSAPP_LINK },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
