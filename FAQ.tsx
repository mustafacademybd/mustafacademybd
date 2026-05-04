import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden">
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary opacity-10 rounded-full translate-x-1/2 -translate-y-1/2 blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent opacity-10 rounded-full -translate-x-1/2 translate-y-1/2 blur-[80px]" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-tight">
              Start Learning with Bangladesh’s <br />
              <span className="text-secondary">Smartest AI Academy</span>
            </h2>
            <p className="text-gray-300 text-lg lg:text-xl mb-12 max-w-2xl mx-auto">
              Join thousands of students who are already using AI to stay ahead. Get started for free today.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-secondary text-primary px-10 py-5 rounded-full font-bold text-xl flex items-center gap-2 hover:bg-white transition-all shadow-xl shadow-secondary/10 hover:-translate-y-1">
                Join Free Today <ArrowRight />
              </button>
              <button className="bg-white/10 text-white border border-white/20 backdrop-blur-md px-10 py-5 rounded-full font-bold text-xl flex items-center gap-2 hover:bg-white/20 transition-all">
                <PlayCircle /> Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
