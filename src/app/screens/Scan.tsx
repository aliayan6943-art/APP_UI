import { useState } from "react";
import { useNavigate } from "react-router";
import { X, Flashlight, Keyboard, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Scan() {
  const navigate = useNavigate();
  const { addToCart, cart } = useAppContext();
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const simulateScan = () => {
    setShowSuccess(true);
    addToCart({
      id: Math.random().toString(),
      name: "Organic Honeycrisp Apple",
      price: 2.99,
      barcode: "847291039",
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=200&h=200&fit=crop"
    });
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 1500);
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-black overflow-hidden font-sans">
      {/* Simulated Camera Feed */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1582401656474-b65e06392a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwc3RvcmUlMjBhaXNsZSUyMGJsdXJyZWR8ZW58MXx8fHwxNzc2NDAzNDQwfDA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Camera View" 
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex h-20 items-center justify-between px-6 pt-4">
        <button 
          onClick={() => navigate("/home")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/60"
        >
          <X size={24} />
        </button>

        <button 
          onClick={() => navigate("/cart")}
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform active:scale-95"
        >
          <ShoppingCart size={24} />
          {cartItemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[11px] font-bold text-destructive-foreground">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      {/* Scanning Viewfinder */}
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <div className="relative h-64 w-64">
          {/* Corner Brackets */}
          <div className="absolute left-0 top-0 h-10 w-10 border-l-4 border-t-4 border-white rounded-tl-xl" />
          <div className="absolute right-0 top-0 h-10 w-10 border-r-4 border-t-4 border-white rounded-tr-xl" />
          <div className="absolute bottom-0 left-0 h-10 w-10 border-b-4 border-l-4 border-white rounded-bl-xl" />
          <div className="absolute bottom-0 right-0 h-10 w-10 border-b-4 border-r-4 border-white rounded-br-xl" />
          
          {/* Scanning Line Animation */}
          <motion.div 
            animate={{ y: [0, 250, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 h-0.5 w-full bg-destructive shadow-[0_0_15px_rgba(212,24,61,0.8)]"
          />

          {/* Interactive Tap Area to Simulate Scan */}
          <button 
            onClick={simulateScan}
            className="absolute inset-0 h-full w-full opacity-0"
            aria-label="Tap to simulate scan"
          />
        </div>

        <p className="mt-8 text-center text-sm font-medium text-white drop-shadow-md">
          Align barcode within frame to scan
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 flex flex-col items-center justify-center pb-12 pt-8 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex gap-12">
          <button 
            onClick={() => setFlashlightOn(!flashlightOn)}
            className="flex flex-col items-center gap-2"
          >
            <div className={`flex h-14 w-14 items-center justify-center rounded-full backdrop-blur-md transition-colors ${flashlightOn ? 'bg-yellow-400 text-black' : 'bg-white/20 text-white'}`}>
              <Flashlight size={24} />
            </div>
            <span className="text-xs font-semibold text-white">Flashlight</span>
          </button>
          
          <button className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/30">
              <Keyboard size={24} />
            </div>
            <span className="text-xs font-semibold text-white">Enter Barcode</span>
          </button>
        </div>
      </div>

      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-zinc-900">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Added to Cart!</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Organic Honeycrisp Apple</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
