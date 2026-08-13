import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const PROGRAMS = [
  {
    title: "Early Years",
    age: "Ages 3-5",
    description: "A nurturing environment focused on play-based learning and foundational skill development.",
    subjects: ["Language", "Motor Skills", "Social Play", "Arts"],
    bgColor: "bg-soft-blue",
    imgUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Primary School",
    age: "Ages 6-10",
    description: "Building strong academic fundamentals while encouraging curiosity and creative expression.",
    subjects: ["Mathematics", "Science", "Languages", "Arts"],
    bgColor: "bg-soft-yellow",
    imgUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Middle School",
    age: "Ages 11-14",
    description: "Fostering independent thinking and deeper understanding across a broad curriculum.",
    subjects: ["STEM", "Humanities", "Technology", "Sports"],
    bgColor: "bg-soft-pink",
    imgUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Secondary School",
    age: "Ages 15-18",
    description: "Rigorous academic preparation for higher education and global citizenship.",
    subjects: ["Advanced Sciences", "Literature", "Leadership", "Career Prep"],
    bgColor: "bg-soft-purple",
    imgUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
];

export default function Academics() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 rounded-full bg-soft-blue text-primary font-semibold text-sm mb-4 uppercase tracking-wider"
            >
              Academic Excellence
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight"
            >
              Educational Programs for Every Stage
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/academics" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors group">
              View All Programs
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROGRAMS.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-[2.5rem] p-8 md:p-10 ${program.bgColor} flex flex-col sm:flex-row gap-8 items-center group`}
            >
              <div className="w-full sm:w-2/5 aspect-square rounded-2xl overflow-hidden relative shadow-sm">
                <img 
                  src={program.imgUrl} 
                  alt={program.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="w-full sm:w-3/5">
                <div className="inline-block px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-navy/70 font-semibold text-sm mb-4">
                  {program.age}
                </div>
                <h3 className="text-2xl font-bold text-navy mb-3">{program.title}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {program.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {program.subjects.map((subject, idx) => (
                    <span key={idx} className="bg-white/50 px-3 py-1 rounded-full text-xs font-semibold text-navy">
                      {subject}
                    </span>
                  ))}
                </div>
                <Link to="/academics" className="inline-flex items-center gap-2 text-navy font-bold hover:text-primary transition-colors group/link">
                  Explore Program
                  <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
