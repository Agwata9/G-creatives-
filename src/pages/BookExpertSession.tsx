import { motion } from 'motion/react';
import { MessageCircle, Calendar, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WHATSAPP_LINK } from '@/src/constants';
import { Card, CardContent } from '@/components/ui/card';

export default function BookExpertSession() {
  const benefits = [
    'Deep dive into your brand goals',
    'Actionable strategy recommendations',
    'Technical feasibility assessment',
    'Personalized project roadmap',
    'Direct access to our lead designer',
  ];

  return (
    <main className="pt-32 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">
              Book an <span className="text-primary italic">Expert</span> Session
            </h1>
            <p className="text-xl text-foreground/60 mb-12 leading-relaxed">
              Ready to take your brand to the next level? Book a 45-minute strategy session with our experts to discuss your vision and how we can bring it to life.
            </p>

            <div className="space-y-6 mb-12">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-4 text-lg">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="rounded-full px-10 py-8 text-xl shadow-2xl shadow-primary/20">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <MessageCircle className="w-6 h-6 mr-3" />
                Book via WhatsApp
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-[#fafafa]">
              <CardContent className="p-12">
                <div className="flex items-center gap-6 mb-10">
                  <img
                    src="https://picsum.photos/seed/expert/200/200"
                    alt="Expert"
                    className="w-24 h-24 rounded-3xl object-cover shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-2xl font-display font-bold">George G.</div>
                    <div className="text-primary font-medium">Lead Creative Director</div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold">Flexible Scheduling</div>
                      <div className="text-sm text-foreground/50">Mon - Fri, 9am - 6pm</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold">45-Minute Session</div>
                      <div className="text-sm text-foreground/50">Focused & Impactful</div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-primary rounded-[2rem] text-white">
                  <div className="text-sm font-bold uppercase tracking-widest mb-2 opacity-80">Next Available</div>
                  <div className="text-2xl font-display font-bold">Tomorrow at 10:00 AM</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
