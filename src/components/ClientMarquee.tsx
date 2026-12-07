import React from 'react';
import { motion } from 'framer-motion';
import { clientLogos } from '../data/companyData';

export const ClientMarquee: React.FC = () => {
  return (
    <section className="py-14 bg-brand-light border-y border-gray-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-muted mb-8"
        >
          Trusted by Industry Leaders & Enterprise Brands
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.1 }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center"
          style={{ perspective: '1000px' }}
        >
          {clientLogos.map((client) => (
            <motion.div
              key={client.name}
              variants={{
                hidden: { opacity: 0, y: 25, rotateX: 15, scale: 0.92, filter: "blur(4px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              whileHover={{ scale: 1.08, y: -4, transition: { duration: 0.25 } }}
              className="w-full flex items-center justify-center p-3.5 rounded-2xl bg-white/70 backdrop-blur-xs border border-gray-200/60 shadow-xs hover:shadow-clean hover:border-primary/30 transition-all duration-300 group cursor-default"
            >
              <img
                src={client.src}
                alt={client.name}
                className="max-h-9 max-w-[125px] w-auto h-auto object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-300"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
