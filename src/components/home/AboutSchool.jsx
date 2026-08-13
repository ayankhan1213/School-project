import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const FEATURES = [
  "Modern teaching methodologies",
  "Focus on character building",
  "Technology-enabled classrooms",
  "Comprehensive student development"
];

export default function AboutSchool() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Composition */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="space-y-4 pt-12">
                <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-premium">
                  <img 
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Students in library" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-premium">
                  <img 
                    src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Campus building" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -left-8 -top-8 w-64 h-64 bg-soft-pink rounded-full blur-3xl -z-10"></div>
            <div className="absolute -right-8 -bottom-8 w-64 h-64 bg-soft-blue rounded-full blur-3xl -z-10"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-soft-purple text-navy font-semibold text-sm mb-6 uppercase tracking-wider">
              About Our School
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-navy leading-[1.1] tracking-tight mb-6">
              Building Confident Learners for a <span className="text-primary">Changing World</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Allied School, we believe that education goes beyond textbooks. Our mission is to nurture intellectual curiosity, foster creativity, and develop leadership qualities in every student.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With a perfect blend of modern technology and traditional values, we create an environment where young minds feel safe to explore, question, and grow.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {FEATURES.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-accent-coral shrink-0 mt-0.5" size={20} />
                  <span className="text-navy font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            
            <a href="#about" className="inline-flex w-max bg-navy hover:bg-navy-light text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-premium hover:-translate-y-1 items-center gap-2 group">
              Learn More About Us
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
