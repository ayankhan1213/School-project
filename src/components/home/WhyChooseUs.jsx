import { motion } from "framer-motion";
import { Users2, MonitorPlay, Sparkles, Heart, Wifi, Trophy } from "lucide-react";

const REASONS = [
  {
    icon: Users2,
    title: "Experienced Faculty",
    description: "Our educators are highly qualified professionals dedicated to nurturing student potential.",
    bgColor: "bg-soft-blue",
    iconColor: "text-primary",
  },
  {
    icon: MonitorPlay,
    title: "Modern Environment",
    description: "State-of-the-art facilities that provide an optimal atmosphere for interactive learning.",
    bgColor: "bg-soft-yellow",
    iconColor: "text-accent-orange",
  },
  {
    icon: Sparkles,
    title: "Individual Attention",
    description: "Small class sizes ensure personalized guidance tailored to each student's needs.",
    bgColor: "bg-soft-pink",
    iconColor: "text-accent-coral",
  },
  {
    icon: Heart,
    title: "Character Development",
    description: "We focus on ethics, empathy, and leadership alongside academic excellence.",
    bgColor: "bg-soft-purple",
    iconColor: "text-navy",
  },
  {
    icon: Wifi,
    title: "Technology-Enabled",
    description: "Smart classrooms equipped with the latest educational technology and resources.",
    bgColor: "bg-soft-blue",
    iconColor: "text-primary",
  },
  {
    icon: Trophy,
    title: "Sports & Activities",
    description: "Comprehensive extracurricular programs to discover and refine unique talents.",
    bgColor: "bg-soft-yellow",
    iconColor: "text-accent-orange",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-background-main">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-soft-blue text-primary font-semibold text-sm mb-4 uppercase tracking-wider"
          >
            Our Advantages
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-6"
          >
            Why Families Choose Us
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            We provide a holistic educational experience that prepares students for success in higher education and life.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-premium transition-all group border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl ${reason.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={reason.iconColor} size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
