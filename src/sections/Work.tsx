// ============================================
// Work.tsx
// I've done this. 
// ============================================
import { motion } from "framer-motion";
import { fadeUp, stagger } from '../styles/animations';
import { workIntro, caseStudies } from '../data/portfolioData';
import { ArrowUpRight} from "lucide-react";

export const Work = () => {
  return (
  <section id="work" className="py-24 px-6 lg:px-12 z-10 relative">
        <motion.div {...stagger} className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="max-w-1xl lg:max-w-2xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="text-s font-semibold tracking-widest uppercase mb-3 text-secondary">
              {workIntro.sectionLabel}</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-14 font-brand">
              {workIntro.heading1}<br />
              <span className="font-brand-italic text-primary">
                {workIntro.heading2}<br /></span>
            </h2>
          </motion.div>

          <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
          >
            {caseStudies.map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border transition-all duration-300 group bg-card border-card hover-card-dsn">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <img
                    src={item.image.src}
                    alt={item.linkText}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    className="block w-full aspect-[1254/848] rounded-lg object-cover"
                  />
                </a>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 text-secondary">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold mb-3 leading-snug font-brand text-main">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed mb-6 text-alt">
                  {item.desc}
                </p>
                <a href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 text-primary">
                  {item.linkText} <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>
  );
};
