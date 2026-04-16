import { motion } from 'motion/react';
import { Wrench, Layout, Megaphone, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/src/constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ServiceCTA from '@/src/components/ServiceCTA';

const iconMap: Record<string, any> = {
  Wrench,
  Layout,
  Megaphone,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">What We Do</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-foreground/60">
            Helping brands connect through thoughtful design and strategy. We provide comprehensive solutions to grow your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                  <CardHeader className="pt-10">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-2xl font-display font-bold mb-3">{service.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mt-4">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm text-foreground/70">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <ServiceCTA />
      </div>
    </section>
  );
}
