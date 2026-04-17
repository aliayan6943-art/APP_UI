import { useEffect } from "react";
import { useNavigate } from "react-router";
import { CheckCircle2, Home } from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { useAppContext } from "../context/AppContext";

export default function Exit() {
  const navigate = useNavigate();
  const { clearCart, totalAmount } = useAppContext();

  useEffect(() => {
    // Fire confetti on load
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleReturnHome = () => {
    clearCart();
    navigate("/home");
  };

  return (
    <div className="flex h-full flex-col bg-zinc-900 font-sans text-white dark:bg-zinc-950">
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-500/20"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]">
            <CheckCircle2 size={32} />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold tracking-tight"
        >
          Payment Successful
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-sm text-zinc-400"
        >
          Thank you for shopping with us! Please show this QR code at the exit.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 overflow-hidden rounded-3xl bg-white p-6 shadow-2xl"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Exit Pass</span>
            
            {/* Mock QR Code Pattern using SVG */}
            <div className="h-48 w-48 rounded-lg bg-zinc-100 p-2">
              <svg viewBox="0 0 100 100" fill="currentColor" className="text-zinc-900" width="100%" height="100%">
                {/* Top left marker */}
                <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="10" y="10" width="15" height="15" />
                
                {/* Top right marker */}
                <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="75" y="10" width="15" height="15" />
                
                {/* Bottom left marker */}
                <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="10" y="75" width="15" height="15" />
                
                {/* Random blocks to simulate QR data */}
                <path d="M40 5 h5 v5 h-5 z M50 5 h15 v5 h-15 z M45 15 h5 v15 h-5 z M55 15 h10 v5 h-10 z" />
                <path d="M40 35 h20 v5 h-20 z M5 40 h15 v5 h-15 z M25 40 h10 v5 h-10 z" />
                <path d="M60 40 h35 v5 h-35 z M45 45 h15 v5 h-15 z M5 55 h35 v5 h-35 z" />
                <path d="M70 55 h25 v5 h-25 z M40 60 h10 v15 h-10 z M55 65 h10 v10 h-10 z" />
                <path d="M70 70 h25 v5 h-25 z M35 75 h20 v5 h-20 z M80 80 h15 v5 h-15 z" />
                <path d="M40 85 h40 v5 h-40 z M70 90 h25 v5 h-25 z M5 35 h5 v5 h-5 z" />
              </svg>
            </div>
            
            <span className="text-xl font-mono font-bold tracking-widest text-zinc-900">
              {Math.random().toString().slice(2, 8)} - {Math.random().toString().slice(2, 6)}
            </span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex flex-col items-center"
        >
          <span className="text-sm text-zinc-400">Total Paid</span>
          <span className="text-2xl font-bold text-white">₹{(totalAmount * 1.08).toFixed(2)}</span>
        </motion.div>
      </div>

      <div className="p-6">
        <button 
          onClick={handleReturnHome}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white/10 font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 active:scale-[0.98]"
        >
          <Home size={18} />
          Return to Home
        </button>
      </div>
    </div>
  );
}
