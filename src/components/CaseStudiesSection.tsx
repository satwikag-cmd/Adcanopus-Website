import React from 'react';
import { motion } from 'framer-motion';
import { caseStudies } from '../data/companyData';
import { ArrowUpRight, TrendingUp, Sparkles } from 'lucide-react';

interface CaseStudiesSectionProps {
  onOpenGetStarted: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenGetStarted }) => {
  return (
    <section id="case-studies" className="py-24 bg-brand-light border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-wider mb-3 bg-primary/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proven Industry Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
              Featured Client Case Studies
            </h2>
            <p className="text-base text-brand-muted mt-3 leading-relaxed">
              Explore how our data-driven multichannel marketing strategies engineered transformative growth for leading digital brands.
            </p>
          </div>

          <div className="mt-6 md:mt-0">
            <button
              onClick={onOpenGetStarted}
              className="text-sm font-bold text-primary hover:text-primary-hover flex items-center space-x-1.5 transition-colors group"
            >
              <span>Discuss Your Campaign Growth</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Case Studies Grid with Staggered 3D Scroll Entrance */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.18 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.14 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ perspective: '1200px' }}
        >
          {caseStudies.map((cs, idx) => (
            <motion.div
              key={cs.title}
              variants={{
                hidden: { 
                  opacity: 0, 
                  y: 40, 
                  rotateY: idx === 0 ? -8 : idx === 2 ? 8 : 0,
                  rotateX: 6,
                  scale: 0.95, 
                  filter: "blur(4px)" 
                },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  rotateY: 0,
                  rotateX: 0,
                  scale: 1, 
                  filter: "blur(0px)",
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
                }
              }}
              whileHover={{ 
                y: -8, 
                rotateY: idx === 0 ? 2 : idx === 2 ? -2 : 0,
                boxShadow: '0 25px 50px -15px rgba(47,85,212,0.15)' 
              }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-clean transition-all duration-300 flex flex-col group will-change-transform"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={cs.image}
                  alt={cs.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm ${cs.badgeColor}`}>
                    {cs.category}
                  </span>
                </div>
              </div>

              <div className="p-7 flex flex-col justify-between flex-1">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-brand-charcoal group-hover:text-primary transition-colors">
                      {cs.title}
                    </h3>
                    <div className="flex items-center text-xs font-extrabold text-brand-green bg-brand-green/10 px-2 py-0.5 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5 mr-1" />
                      <span>{cs.metric}</span>
                    </div>
                  </div>

                  <p className="text-xs font-bold text-primary uppercase tracking-wider">
                    {cs.metricLabel}
                  </p>

                  <p className="text-sm text-brand-muted leading-relaxed font-normal">
                    {cs.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={onOpenGetStarted}
                    className="text-xs font-bold text-primary hover:text-primary-hover flex items-center space-x-1 group/btn"
                  >
                    <span>View Campaign Strategy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
