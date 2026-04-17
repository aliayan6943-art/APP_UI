import { Outlet, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen w-full items-center justify-center bg-zinc-100 dark:bg-zinc-950 font-sans">
      {/* Mobile constraint container */}
      <div className="relative flex h-full w-full max-w-md flex-col overflow-hidden bg-background text-foreground shadow-2xl dark:shadow-none sm:h-[850px] sm:max-h-[95vh] sm:rounded-3xl sm:border sm:border-border">
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex h-full w-full flex-col overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
