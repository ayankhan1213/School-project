import { motion } from "framer-motion";
import { Trophy, Medal, Star, Award } from "lucide-react";

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: "National Champions",
    desc: "1st Place in the National Science Olympiad 2025",
    color: "bg-accent-orange",
  },
  {
    icon: Star,
    title: "Top 100 Schools",
    desc: "Ranked among the top 100 international schools globally",
    color: "bg-primary",
  },
  {
    icon: Medal,
    title: "Sports Excellence",
    desc: "Gold medalists in inter-school athletics championship",
    color: "bg-accent-coral",
  },
  {
    icon: Award,
    title: "100% Graduation",
    desc: "Consistent 100% graduation and university placement rate",
    color: "bg-navy",
  },
];

export default function Achievements() {
  return (
    <section className="py-20 bg-background-main overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-4"
          >
            Celebrating Student Success
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`rounded-[2rem] p-8 text-white ${item.color} shadow-premium relative overflow-hidden group`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                  <Icon size={120} />
                </div>
                <div className="relative z-10">
                  <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/90 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
