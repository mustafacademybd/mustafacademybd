import { motion } from 'framer-motion';
import { UserPlus, BookOpen, Cpu, Trophy } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus className="w-8 h-8" />,
    title: 'Sign Up',
    desc: 'Create your free account and tell us your goals.',
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: 'Choose Course',
    desc: 'Select from our wide range of academic and skill courses.',
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: 'Learn with AI',
    desc: 'Access materials and chat with your AI tutor 24/7.',
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Achieve Success',
    desc: 'Excel in your exams and build your future career.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">How It Works</h2>
          <p className="text-gray-500">Your journey to excellence in 4 simple steps.</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white border-4 border-gray-50 flex items-center justify-center text-primary group-hover:text-secondary group-hover:border-secondary/20 group-hover:scale-110 transition-all duration-300 shadow-xl mb-6 bg-gradient-to-br from-white to-gray-50">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed px-4">{step.desc}</p>
                <div className="mt-4 lg:hidden w-1 h-12 bg-gray-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
