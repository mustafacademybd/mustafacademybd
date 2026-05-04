import { GraduationCap, Globe, MessageCircle, Share2, Video, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-secondary w-6 h-6" />
              </div>
              <span className="text-xl font-bold font-poppins tracking-tight">
                Mustafa<span className="text-secondary">Academy</span>
              </span>
            </div>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Shaping Bangladesh’s Future with AI-Powered Education. Empowering students to excel through personalized guidance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all">
                <Video size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Courses', 'AI Tutor', 'Testimonials', 'Pricing'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-secondary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Popular Courses</h4>
            <ul className="space-y-4">
              {['SSC Science', 'HSC ICT', 'Admission Prep', 'AI & Coding', 'English Boost'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-secondary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-primary mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span>Gulshan-2, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone className="text-secondary shrink-0" size={20} />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail className="text-secondary shrink-0" size={20} />
                <span>contact@mustafaacademy.bd</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Mustafa Academy BD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
