import { motion } from "framer-motion";
import { Users, BookOpen, Award, TrendingUp } from "lucide-react";

const STATS = [
  {
    id: 1,
    title: "Active Students",
    value: "1500+",
    icon: Users,
    color: "bg-primary text-white",
    iconBg: "bg-white/20",
  },
  {
    id: 2,
    title: "Qualified Teachers",
    value: "50+",
    icon: BookOpen,
    color: "bg-accent-orange text-white",
    iconBg: "bg-white/20",
  },
  {
    id: 3,
    title: "Years of Excellence",
    value: "25+",
    icon: Award,
    color: "bg-accent-coral text-white",
    iconBg: "bg-white/20",
  },
  {
    id: 4,
    title: "Academic Success",
    value: "95%",
    icon: TrendingUp,
    color: "bg-soft-purple text-navy",
    iconBg: "bg-white text-primary shadow-sm",
  },
];

export default function Statistics() {
  return (
    <section className="py-12 -mt-10 relative z-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`rounded-[2rem] p-8 shadow-sm flex flex-col justify-between h-48 transition-all ${stat.color} ${stat.id === 3 ? 'bg-[#FF6B6B]' : ''}`} // Specific override for coral if tailwind config missed it
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.iconBg}`}>
                    <Icon size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold mb-1 tracking-tight">{stat.value}</h3>
                  <p className="font-medium opacity-90">{stat.title}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
