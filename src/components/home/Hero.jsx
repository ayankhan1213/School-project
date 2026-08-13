import { motion } from "framer-motion";
import { ArrowRight, Play, BookOpen, Star } from "lucide-react";
import { useModal } from "../../context/ModalContext";

export default function Hero() {
  const { openAdmissionModal } = useModal();
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-background-main">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-blue text-primary font-medium text-sm mb-6 border border-primary/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Welcome to a Better Way of Learning
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[64px] font-extrabold text-navy leading-[1.1] tracking-tight mb-6 text-balance">
              Where Young Minds <span className="text-primary relative whitespace-nowrap">Learn, Grow <svg className="absolute -bottom-2 left-0 w-full text-accent-orange" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" /></svg></span> & Lead.
            </h1>
            
            <p className="text-lg md:text-xl text-navy/70 mb-10 text-balance leading-relaxed">
              Empowering the next generation with modern education, character building, 
              and a global perspective. Join our community of future leaders today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#about" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-premium hover:-translate-y-1 flex items-center justify-center gap-2 group">
                Explore Our School
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <button onClick={openAdmissionModal} className="bg-white hover:bg-gray-50 text-navy px-8 py-4 rounded-full font-semibold transition-all border border-gray-200 hover:border-gray-300 flex items-center justify-center gap-2">
                <Play className="fill-primary text-primary" size={20} />
                Apply Now
              </button>
            </div>
          </motion.div>

          {/* Right Content - Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Main Image Container */}
            <div className="relative w-full max-w-md lg:max-w-full aspect-[4/5] lg:aspect-auto lg:h-full rounded-[2.5rem] overflow-hidden bg-soft-blue shadow-premium border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Students collaborating" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent"></div>
            </div>

            {/* Floating Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 md:-left-12 top-20 bg-white p-4 rounded-2xl shadow-premium border border-gray-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-accent-orange/10 flex items-center justify-center">
                <Star className="text-accent-orange fill-accent-orange" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Academic Success</p>
                <p className="text-xl font-bold text-navy">95% Rate</p>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -right-6 md:-right-8 bottom-24 bg-white p-4 rounded-2xl shadow-premium border border-gray-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Active Students</p>
                <p className="text-xl font-bold text-navy">1500+</p>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-orange/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
