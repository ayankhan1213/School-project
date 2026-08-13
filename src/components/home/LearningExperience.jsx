import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function LearningExperience() {
  return (
    <section className="py-20 lg:py-32 bg-navy text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-6"
          >
            Learning Beyond the Classroom
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-300"
          >
            A holistic approach to education equipped with modern facilities and diverse programs.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 h-auto md:h-[600px]">
          
          {/* Large Card (2x2) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 md:row-span-2 rounded-[2rem] overflow-hidden relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Science Lab" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent flex flex-col justify-end p-8">
              <div className="bg-accent-orange text-white text-xs font-bold px-3 py-1 rounded-full w-max mb-3">STEM Education</div>
              <h3 className="text-3xl font-bold mb-2 text-white">Modern Science Labs</h3>
              <p className="text-gray-200 mb-4 line-clamp-2">Equipped with the latest technology for hands-on experiments and discovery-based learning.</p>
              <Link to="/campus-life" className="inline-flex items-center gap-2 text-white font-semibold hover:text-accent-orange transition-colors">
                Discover More <ArrowUpRight size={20} />
              </Link>
            </div>
          </motion.div>

          {/* Medium Card (2x1) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 md:row-span-1 rounded-[2rem] overflow-hidden relative group bg-soft-blue text-navy p-8 flex items-center justify-between"
          >
            <div className="relative z-10 w-2/3">
              <h3 className="text-2xl font-bold mb-3">Smart Classrooms</h3>
              <p className="text-navy/70 mb-4 line-clamp-2">Interactive displays and connected devices to make learning engaging.</p>
              <Link to="/campus-life" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors">
                Explore <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Technology" 
                className="w-full h-full object-cover rounded-l-[4rem] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Small Card 1 (1x1) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 rounded-[2rem] overflow-hidden relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
              alt="Sports" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-xl font-bold text-white mb-1">Athletics</h3>
              <p className="text-sm text-gray-300">Olympic-standard facilities</p>
            </div>
          </motion.div>

          {/* Small Card 2 (1x1) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-1 md:row-span-1 rounded-[2rem] overflow-hidden relative group bg-accent-coral p-6 flex flex-col justify-end"
          >
            <div className="absolute inset-0 opacity-20">
              {/* Decorative pattern could go here */}
            </div>
            <div className="relative z-10 text-white">
              <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-1">Digital Library</h3>
              <p className="text-sm text-white/80">Access to 10,000+ resources</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
