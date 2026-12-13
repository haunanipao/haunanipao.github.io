// ============================================
// MyArt.tsx
// A journey I wish I came back to earlier. 
// ============================================
import { motion } from "framer-motion";
import { fadeUp, stagger } from '../styles/animations';
import { myArtIntro } from '../data/portfolioData';
import { ArtGallery } from "../components/ArtGallery";

export const MyArt = () => {
  return (
    <section id="myArt" className="py-24 px-6 lg:px-12 z-10 relative">
      <motion.div {...stagger} className="max-w-7xl mx-auto">
        <motion.div {...fadeUp} className="mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}>
          <p className="text-s font-semibold tracking-widest uppercase mb-3 text-secondary">
            {myArtIntro.sectionLabel}</p>
          <h2 className="max-w-2xl text-4xl md:text-5xl font-black tracking-tight mb-8 font-brand">
            {myArtIntro.heading1}<br />
            <span className="font-brand-italic text-primary">
              {myArtIntro.heading2}<br /></span>
          </h2>
          <div className="grid gap-6 text-2xl text-alt md:grid-cols-2 lg:gap-12">
            <p>{myArtIntro.desc}</p>
            <p>{myArtIntro.descContinued}</p>
          </div>
        </motion.div>

        <motion.div {...fadeUp}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <ArtGallery />
        </motion.div>
      </motion.div>
    </section>
  );
};
