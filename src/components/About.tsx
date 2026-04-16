import { motion } from 'motion/react';
import { CLIENTS } from '@/src/constants';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              We are a team of <span className="text-primary italic">passionate</span> creators.
            </h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Founded on the principles of innovation and aesthetic precision, G Creative has been at the forefront of digital transformation for over 5 years.
              </p>
              <p>
                We believe that every brand has a story worth telling. Our mission is to help you tell that story through compelling visual design, intuitive user experiences, and strategic marketing that delivers results.
              </p>
              <p>
                Whether you're a startup looking for your first identity or an established enterprise seeking a digital refresh, we bring the same level of dedication and creative energy to every project.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">5+</div>
                <div className="text-sm font-medium uppercase tracking-wider text-foreground/50">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">150+</div>
                <div className="text-sm font-medium uppercase tracking-wider text-foreground/50">Projects Completed</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-full border-2 border-primary/20 absolute -top-10 -right-10 w-full h-full animate-pulse" />
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <img
                src="https://picsum.photos/seed/team/800/800"
                alt="Our Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        {/* Clients Section */}
        <div className="pt-20 border-t border-border">
          <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-foreground/40 mb-12">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {CLIENTS.map((client) => (
              <img
                key={client.name}
                src={client.logo}
                alt={client.name}
                className="h-8 md:h-12 object-contain"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
