import { motion } from "framer-motion";

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center flex-col overflow-hidden"
      style={{ background: "linear-gradient(135deg, #102044 0%, #1a3a6e 100%)" }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ delay: 2.8, duration: 0.7, ease: "easeInOut" }}
    >
      {/* Background decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-orange/15 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Book / Logo animation */}
        <div className="relative flex items-center justify-center">
          {/* Outer pulsing glow ring */}
          <motion.div
            className="absolute w-40 h-40 rounded-full bg-primary/20"
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          />
          {/* Spinning gradient ring */}
          <motion.div
            className="absolute w-36 h-36 rounded-full"
            style={{
              background: "conic-gradient(from 0deg, #2457FF, #F6A623, #2457FF)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))"
            }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />

          {/* Logo box */}
          <motion.div
            className="w-24 h-24 rounded-2xl flex items-center justify-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #2457FF, #1B41CC)" }}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
          >
            {/* Sheen sweep */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
            />
            <motion.span
              className="text-5xl font-extrabold text-white select-none"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5, type: "spring", stiffness: 200 }}
            >
              A
            </motion.span>
          </motion.div>
        </div>

        {/* Text block */}
        <div className="text-center space-y-3">
          <motion.h1
            className="text-3xl font-extrabold text-white tracking-[0.2em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            Allied School (AGS)
          </motion.h1>

          <motion.p
            className="text-gray-400 text-sm tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            Where Minds Learn, Grow & Lead
          </motion.p>

          {/* Progress bar */}
          <motion.div
            className="mx-auto h-[3px] rounded-full mt-4 overflow-hidden bg-white/10"
            style={{ width: 200 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #2457FF, #F6A623)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.4, duration: 1.2, ease: "easeOut" }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
