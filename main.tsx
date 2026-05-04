import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Anika Rahman',
    role: 'SSC Student, Viqarunnisa Noon',
    image: 'https://i.pravatar.cc/150?u=anika',
    text: 'Mustafa Academy BD changed how I study. The AI tutor explains complex physics concepts so clearly!',
  },
  {
    name: 'Tanvir Ahmed',
    role: 'HSC Candidate, Notre Dame College',
    image: 'https://i.pravatar.cc/150?u=tanvir',
    text: 'The ICT course and the AI doubt solver helped me get an A+ in my pre-tests. Highly recommended!',
  },
  {
    name: 'Sumaiya Akter',
    role: 'Admission Seeker, DU Aspirant',
    image: 'https://i.pravatar.cc/150?u=sumaiya',
    text: 'The personalized study plan is a game changer for university admission prep. It knows exactly what I need to review.',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">What Our Students Say</h2>
          <p className="text-gray-500">Success stories from students across Bangladesh.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-6 right-8 text-secondary/10 group-hover:text-secondary/20 transition-colors" size={60} />
              
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-gray-600 italic mb-8 relative z-10 leading-relaxed">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-secondary/20" />
                <div>
                  <h4 className="font-bold text-primary">{t.name}</h4>
                  <p className="text-xs text-gray-400 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
