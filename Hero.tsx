import { motion } from 'framer-motion';
import { BrainCircuit, BookOpen, Clock, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const features = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-secondary" />,
    title: 'AI-Powered Learning',
    description: 'Personalized study recommendations tailored to your learning pace and style.',
    color: 'bg-cyan-50',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-accent" />,
    title: 'Bangladesh Curriculum Focused',
    description: 'Aligned perfectly with SSC, HSC, and University Admission test patterns.',
    color: 'bg-purple-50',
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: '24/7 Smart Assistance',
    description: 'Our AI tutor is available anytime to solve your doubts instantly, day or night.',
    color: 'bg-blue-50',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-primary mb-4"
          >
            Why Mustafa Academy BD?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 max-w-2xl mx-auto"
          >
            We combine cutting-edge artificial intelligence with local educational expertise to create the ultimate learning experience.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-xl group"
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center bg-primary rounded-[3rem] p-8 lg:p-16 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-6">Experience the Future of Education</h3>
            <div className="space-y-6">
              {[
                { icon: <ShieldCheck className="text-secondary" />, text: 'Trusted by top educators in Bangladesh' },
                { icon: <Sparkles className="text-secondary" />, text: 'Adaptive algorithms that understand you' },
                { icon: <Zap className="text-secondary" />, text: '10x faster progress than traditional methods' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-white/10 p-2 rounded-full">{item.icon}</div>
                  <span className="text-lg font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative z-10 lg:pl-12">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <div className="w-6 h-6 bg-secondary rounded-full" />
                </div>
                <div>
                  <div className="h-2 w-32 bg-white/20 rounded-full mb-2" />
                  <div className="h-2 w-20 bg-white/10 rounded-full" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-4 w-full bg-white/10 rounded-lg" />
                <div className="h-4 w-3/4 bg-white/10 rounded-lg" />
                <div className="h-4 w-1/2 bg-white/10 rounded-lg" />
              </div>
              <div className="mt-8 flex justify-end">
                <div className="h-10 w-24 bg-secondary rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
