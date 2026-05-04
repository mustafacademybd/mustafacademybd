import { motion } from 'framer-motion';
import { ChevronRight, Play, Rocket } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-full text-secondary font-semibold text-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Bangladesh's First AI-Powered Learning Platform
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-primary leading-[1.1] mb-6">
            Learn Smarter with AI. <br />
            <span className="text-gradient">Excel Faster.</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
            Mustafa Academy BD is Bangladesh's next-generation AI learning platform designed to help students master academics with personalized guidance.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-xl hover:-translate-y-1">
              Get Started Free <ChevronRight size={20} />
            </button>
            <button className="bg-white text-primary border-2 border-primary/10 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-gray-50 transition-all">
              <Play size={20} fill="currentColor" /> Explore Courses
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Student"
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">
              Joined by <span className="text-primary font-bold">10,000+</span> students across Bangladesh
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 animate-float">
            <img 
              src="https://img.freepik.com/free-vector/gradient-ai-robot-concept_23-2149018423.jpg?w=1000" 
              alt="AI Tutor Illustration" 
              className="rounded-3xl shadow-2xl border border-white/20"
            />
          </div>
          
          {/* Decorative Floating Cards */}
          <div className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl z-20 animate-bounce transition-all duration-3000 delay-700 max-w-[180px]">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Rocket className="text-green-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Quiz Score</p>
                <p className="font-bold text-sm">98% Correct</p>
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl z-20 animate-pulse transition-all duration-3000 max-w-[200px]">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">AI</div>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">AI Tutor</p>
                <p className="font-bold text-xs italic">"Try focusing on physics today!"</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
