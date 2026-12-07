import { motion, AnimatePresence } from "motion/react";

interface AppLoadingProps {
  show: boolean;
}

export default function AppLoading({ show }: AppLoadingProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#F7F5EE]/95 dark:bg-[#08120C]/95 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-live="polite"
          aria-busy="true"
        >
          {/* Ambient Soft Botanical Halos */}
          <div className="pointer-events-none absolute w-96 h-96 rounded-full bg-[#84CC5C]/20 dark:bg-[#84CC5C]/10 blur-[110px] animate-pulse" />

          <motion.div
            className="relative flex flex-col items-center gap-6"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Spinning Dual Ring + Falcon Herbs Emblem */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#0F381E]/15 dark:border-[#84CC5C]/20 border-t-[#0F381E] dark:border-t-[#84CC5C]"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-transparent border-b-[#5C8D2E] dark:border-b-[#C7E0A8]"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
              />
              <div className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-white shadow-xl flex items-center justify-center p-1.5 ring-1 ring-[#0F381E]/10">
                <img
                  src="/assets/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-serif-editorial text-lg font-extrabold tracking-tight text-[#0F381E] dark:text-white">
                Falcon Herbs
              </span>
              <span className="text-[10px] font-extrabold tracking-[0.26em] text-[#5C8D2E] dark:text-[#84CC5C] uppercase">
                Nile Valley Organic Export
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
