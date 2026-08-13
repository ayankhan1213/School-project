import { motion } from "framer-motion";

export default function PageHeader({ title, subtitle, breadcrumbs }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-navy">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-orange/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-6 uppercase tracking-wider font-semibold">
            <span>Home</span>
            <span>/</span>
            <span className="text-white">{breadcrumbs}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            {title}
          </h1>
          
          {subtitle && (
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
