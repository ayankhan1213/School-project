import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "What grades do you offer?",
    a: "We offer comprehensive education starting from Early Years (Age 3) all the way through to Secondary School (Age 18), ensuring a seamless educational journey for your child."
  },
  {
    q: "How can I apply for admission?",
    a: "You can begin the admission process by filling out the online inquiry form on our Admissions page. Our team will then contact you to schedule a campus tour and assessment."
  },
  {
    q: "What documents are required?",
    a: "Required documents typically include birth certificate, previous school records (if applicable), vaccination records, and passport-sized photographs. A complete list will be provided upon inquiry."
  },
  {
    q: "Do you offer extracurricular activities?",
    a: "Yes, we offer a wide range of extracurricular activities including various sports, robotics club, arts and crafts, debate team, and music programs to ensure holistic development."
  },
  {
    q: "How can parents contact the school?",
    a: "Parents can contact us through the Parent Portal, email us at admissions@edupremium.edu, call our main office, or schedule an in-person meeting during school hours."
  },
  {
    q: "What are the school timings?",
    a: "Regular school hours are from 8:00 AM to 2:30 PM, Monday through Friday. Extracurricular activities typically run from 2:45 PM to 4:00 PM."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 lg:py-32 bg-background-secondary">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-bold text-lg text-navy pr-4">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${openIndex === index ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
