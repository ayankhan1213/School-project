import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useModal } from "../../context/ModalContext";

const STEPS = [
  { num: "01", title: "Submit Inquiry", desc: "Fill out our online inquiry form to get started." },
  { num: "02", title: "Schedule Visit", desc: "Take a campus tour and meet our admissions team." },
  { num: "03", title: "Assessment", desc: "Student completes a brief academic assessment." },
  { num: "04", title: "Confirmation", desc: "Receive your admission offer and enroll." },
];

export default function AdmissionsCTA() {
  const { openAdmissionModal } = useModal();
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="bg-navy rounded-[3rem] p-10 md:p-16 lg:p-20 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-orange/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3"></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 rounded-full bg-white/10 text-white font-semibold text-sm mb-6 uppercase tracking-wider backdrop-blur-sm"
              >
                Admissions 2026-27
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6"
              >
                Give Your Child a <span className="text-accent-orange">Stronger Start</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-300 mb-10"
              >
                Join a community dedicated to excellence, innovation, and character building. Limited seats available for the upcoming academic year.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button onClick={openAdmissionModal} className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-premium flex items-center justify-center gap-2 group">
                  Start Admission Process
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <a href="#contact" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all backdrop-blur-sm text-center">
                  Talk to Admissions
                </a>
              </motion.div>
            </div>

            <div className="space-y-6">
              {STEPS.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="text-3xl font-extrabold text-white/20 mt-1">{step.num}</div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-gray-300 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
