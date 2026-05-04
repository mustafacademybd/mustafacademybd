import { motion } from 'framer-motion';
import { Users, Star, ArrowRight } from 'lucide-react';

const courses = [
  {
    title: 'SSC Science Mastery',
    category: 'SSC Academic',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
    students: '2.5k+',
    rating: 4.9,
    price: '৳1,499',
  },
  {
    title: 'HSC ICT Excellence',
    category: 'HSC Academic',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    students: '3.1k+',
    rating: 4.8,
    price: '৳999',
  },
  {
    title: 'University Admission Prep',
    category: 'Admission',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    students: '5k+',
    rating: 5.0,
    price: '৳2,999',
  },
  {
    title: 'AI & Coding for Beginners',
    category: 'Skill Dev',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
    students: '1.2k+',
    rating: 4.7,
    price: '৳1,999',
  },
  {
    title: 'English Skill Boost',
    category: 'Language',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    students: '4k+',
    rating: 4.9,
    price: '৳799',
  },
  {
    title: 'Competitive Job Exam Prep',
    category: 'BCS & Job',
    image: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=800',
    students: '2k+',
    rating: 4.6,
    price: '৳2,499',
  },
];

const Courses = () => {
  return (
    <section id="courses" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-bold text-primary mb-4"
            >
              Explore Our Featured Courses
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-500"
            >
              Master any subject with our curriculum-aligned courses, enhanced with AI learning materials.
            </motion.p>
          </div>
          <button className="flex items-center gap-2 text-secondary font-bold hover:gap-3 transition-all">
            View All Courses <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    {course.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3 text-sm text-gray-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Users size={16} />
                    <span>{course.students} Students</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-primary">{course.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                  {course.title}
                </h3>
                
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-50">
                  <div className="text-2xl font-black text-primary">{course.price}</div>
                  <button className="bg-primary text-white p-3 rounded-2xl group-hover:bg-secondary transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
