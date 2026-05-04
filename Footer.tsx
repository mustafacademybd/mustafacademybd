import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How does AI teaching work?',
    a: 'Our AI tutor uses advanced language models trained on educational content to understand your questions and provide personalized explanations, much like a human tutor would, but available 24/7.',
  },
  {
    q: 'Is it Bangladesh curriculum based?',
    a: 'Yes, all our academic materials are specifically designed according to the NCTB curriculum for SSC and HSC, as well as the standard admission patterns for top universities in Bangladesh.',
  },
  {
    q: 'Can I use it on mobile?',
    a: 'Absolutely! Mustafa Academy BD is fully responsive and we also have a dedicated mobile app for Android and iOS for learning on the go.',
  },
  {
    q: 'Are live classes included?',
    a: 'While our primary focus is AI-powered self-paced learning, our Premium plan includes weekly live problem-solving sessions with expert mentors.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500">Everything you need to know about Mustafa Academy BD.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between group"
              >
                <span className="font-bold text-primary group-hover:text-secondary transition-colors">
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`text-gray-400 transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-secondary' : ''}`} 
                  size={20} 
                />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
