import { motion } from "framer-motion";

const FACULTY = [
  {
    name: "Dr. Sarah Jenkins",
    position: "Principal",
    subject: "Leadership",
    imgUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    desc: "Ph.D. in Educational Leadership with 20 years of experience."
  },
  {
    name: "Michael Chang",
    position: "Head of Science",
    subject: "Physics",
    imgUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    desc: "Former researcher dedicated to inspiring young scientists."
  },
  {
    name: "Elena Rodriguez",
    position: "Senior Teacher",
    subject: "Mathematics",
    imgUrl: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    desc: "Award-winning educator focused on practical applications."
  },
  {
    name: "David Smith",
    position: "Arts Director",
    subject: "Fine Arts",
    imgUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    desc: "Renowned artist bringing creativity into the classroom."
  }
];

export default function Faculty() {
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
              Our Team
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight"
            >
              Meet Our Dedicated Educators
            </motion.h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FACULTY.map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="rounded-[2rem] overflow-hidden aspect-square mb-6 relative">
                <img 
                  src={person.imgUrl} 
                  alt={person.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <h3 className="text-xl font-bold text-navy mb-1">{person.name}</h3>
              <p className="text-primary font-medium mb-3">{person.position} - {person.subject}</p>
              <p className="text-gray-600 text-sm">{person.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
