import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 'Free',
    desc: 'Perfect for getting started.',
    features: [
      'Access to Free Lessons',
      'Basic AI Chat (5/day)',
      'Community Support',
      'Mobile App Access',
    ],
    button: 'Join Free',
    highlight: false,
  },
  {
    name: 'Pro Student',
    price: '৳499',
    period: '/mo',
    desc: 'Everything you need to excel.',
    features: [
      'All Academic Lessons',
      'Unlimited AI Tutoring',
      'Personalized Study Plan',
      'Mock Tests & Quizzes',
      'Progress Reports',
    ],
    button: 'Start Pro Trial',
    highlight: true,
  },
  {
    name: 'Premium AI Mentor',
    price: '৳999',
    period: '/mo',
    desc: 'Ultimate personalized experience.',
    features: [
      'Pro Student Features',
      '1-on-1 Mentorship Sessions',
      'Career Guidance',
      'Early Access to New Courses',
      'Direct WhatsApp Support',
    ],
    button: 'Go Premium',
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Transparent Pricing</h2>
          <p className="text-gray-500">Choose the plan that fits your learning journey.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-[2.5rem] p-8 ${
                plan.highlight 
                  ? 'bg-primary text-white shadow-2xl scale-105 relative' 
                  : 'bg-white border border-gray-100 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-primary px-4 py-1 rounded-full text-xs font-black flex items-center gap-1">
                  <Sparkles size={12} /> MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className={`${plan.highlight ? 'text-gray-300' : 'text-gray-500'} text-sm`}>
                  {plan.desc}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className={`text-sm ${plan.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`p-1 rounded-full ${plan.highlight ? 'bg-secondary/20 text-secondary' : 'bg-green-100 text-green-600'}`}>
                      <Check size={14} />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                plan.highlight 
                  ? 'bg-secondary text-primary hover:bg-white' 
                  : 'bg-primary text-white hover:bg-secondary'
              }`}>
                {plan.button}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
