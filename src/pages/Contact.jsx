import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-background-main min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-soft-blue text-primary font-semibold text-sm mb-4 uppercase tracking-wider"
          >
            Get In Touch
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-6"
          >
            Contact Our Admissions Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            We're here to answer your questions and help you through the admission process. 
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-navy mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-soft-blue flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Campus Address</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Plot 9, Street No. 13/A, Sector 5G, Chandni Chowk, Saeedabad, Baldia Town, Karachi, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-soft-yellow flex items-center justify-center shrink-0">
                    <Phone className="text-accent-orange" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Phone</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">+92 21 32810560</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-soft-pink flex items-center justify-center shrink-0">
                    <Mail className="text-accent-coral" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Email</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">admissions@edupremium.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-soft-purple flex items-center justify-center shrink-0">
                    <Clock className="text-navy" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">School Timings</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Mon - Fri: 8:00 AM - 2:30 PM</p>
                    <p className="text-gray-600 text-sm leading-relaxed">Saturday: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Google Maps Style Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gray-200 rounded-[2rem] h-64 overflow-hidden relative shadow-sm border border-gray-100 group"
            >
              {/* Note: This is a placeholder for an actual Google Map embed */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Map placeholder" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-navy/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white text-navy font-bold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
                  <MapPin size={20} className="text-primary" />
                  View on Google Maps
                </button>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white p-8 md:p-12 rounded-[2rem] shadow-premium border border-gray-50"
          >
            <h3 className="text-3xl font-extrabold text-navy mb-2">Send us a Message</h3>
            <p className="text-gray-600 mb-8">Please fill out the form below and our team will get back to you within 24 hours.</p>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2" htmlFor="firstName">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2" htmlFor="lastName">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2" htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2" htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700"
                    placeholder="+92 XXX XXXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2" htmlFor="subject">Subject</label>
                <select 
                  id="subject" 
                  className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700 appearance-none"
                >
                  <option value="">Select a subject</option>
                  <option value="admission">Admission Inquiry</option>
                  <option value="visit">Schedule a Campus Visit</option>
                  <option value="general">General Information</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-2" htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  rows="5"
                  className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-lg py-4 rounded-xl transition-all shadow-sm hover:shadow-premium flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
