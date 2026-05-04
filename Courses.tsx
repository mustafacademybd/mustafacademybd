import { motion } from 'framer-motion';
import { MessageSquare, Send, Sparkles, Lightbulb, BarChart3 } from 'lucide-react';

const AITutor = () => {
  return (
    <section id="ai-tutor" className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full font-bold text-sm mb-6">
              <Sparkles size={16} /> AI INNOVATION
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary mb-6 leading-tight">
              Your Personal <br />
              <span className="text-gradient">AI Teacher</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Experience the power of 1-on-1 personalized tutoring. Our AI understands your weak points, suggests topics, and solves your doubts instantly with step-by-step explanations.
            </p>
            
            <div className="space-y-6">
              {[
                { 
                  icon: <MessageSquare className="text-secondary" />, 
                  title: 'Instant Doubt Solving', 
                  desc: 'Stuck on a math problem? Just ask and get immediate help.' 
                },
                { 
                  icon: <Lightbulb className="text-accent" />, 
                  title: 'Smart Recommendations', 
                  desc: 'Get study paths based on your performance and goals.' 
                },
                { 
                  icon: <BarChart3 className="text-green-500" />, 
                  title: 'Performance Analysis', 
                  desc: 'Detailed insights into your progress and areas to improve.' 
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-white p-3 rounded-2xl shadow-md h-fit">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-secondary/30 to-accent/30 rounded-[2.5rem] blur-2xl" />
            <div className="relative glass rounded-[2.5rem] border border-white overflow-hidden shadow-2xl">
              <div className="bg-primary p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <Sparkles className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Mustafa AI Tutor</h4>
                    <p className="text-secondary text-xs flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full" /> Always Online
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 h-[400px] flex flex-col justify-end gap-4 overflow-y-auto">
                <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-none max-w-[80%] text-sm text-gray-700">
                  Hi! I'm your AI tutor. How can I help you today?
                </div>
                <div className="bg-primary text-white p-4 rounded-2xl rounded-br-none max-w-[80%] ml-auto text-sm">
                  Explain the concept of Photosynthesis in simple terms.
                </div>
                <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-none max-w-[80%] text-sm text-gray-700">
                  Certainly! Photosynthesis is like a plant's way of cooking. They use sunlight, water, and CO2 to make food (glucose) and give us oxygen!
                </div>
                
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 bg-white border border-gray-100 rounded-full px-4 py-3 text-xs text-gray-400 flex justify-between items-center shadow-inner">
                    Type your question here...
                    <Send size={16} className="text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AITutor;
