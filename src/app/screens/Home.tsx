import { useState } from "react";
import { useNavigate } from "react-router";
import { Moon, Sun, ShoppingCart, ScanLine, Clock, HelpCircle, ChevronDown, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { useTheme } from "next-themes";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { user, setUser, cart } = useAppContext();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <div className="flex h-full flex-col bg-background font-sans">
      {/* Top Bar */}
      <header className="z-10 flex h-20 items-center justify-between px-6 pt-4 backdrop-blur-md sticky top-0 bg-background/80 border-b border-border/50">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowProfileModal(true)} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-primary/20 bg-muted transition-transform active:scale-95">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1652549752120-d9beb4c86bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdCUyMGZhY2V8ZW58MXx8fHwxNzc2NDAzMzAxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Profile" 
              className="h-full w-full object-cover"
            />
          </button>
          
          <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 text-foreground transition-colors hover:bg-muted">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button className="flex h-10 items-center justify-center gap-1 rounded-full bg-muted/50 px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
            EN <ChevronDown size={14} className="text-muted-foreground" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center rounded-full bg-zinc-900 px-3 py-1.5 dark:bg-zinc-100">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white dark:text-zinc-900">Scan & Go</span>
          </div>
          
          <button onClick={() => navigate("/cart")} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform active:scale-95">
            <ShoppingCart size={18} />
            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative mt-4 mx-6 flex h-64 flex-col items-center justify-center overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1769674277892-2c46fa0b4216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ0bGUlMjBhYnN0cmFjdCUyMHByZW1pdW0lMjBkYXJrJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzY0MDMzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero Background"
            className="h-full w-full object-cover grayscale"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="mb-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
            Premium Retail Experience
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl drop-shadow-lg">
            Scan & Go
          </h1>
          <p className="mt-3 max-w-[200px] text-sm text-zinc-300 drop-shadow-sm">
            Skip the line. Scan your items, pay, and go.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 flex flex-1 flex-col gap-4 px-6 pb-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
        
        <button 
          onClick={() => navigate("/scan")}
          className="group relative flex h-20 w-full items-center justify-between overflow-hidden rounded-2xl bg-zinc-900 p-5 shadow-lg transition-transform active:scale-[0.98] dark:bg-zinc-100"
        >
          <div className="relative z-10 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm dark:bg-black/5 dark:text-zinc-900">
              <ScanLine size={24} />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-lg font-bold text-white dark:text-zinc-900">Tap to Scan Item</span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">Scan product barcodes instantly</span>
            </div>
          </div>
          <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm dark:bg-black/5 dark:text-zinc-900">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-transform group-hover:scale-110 dark:bg-black/5" />
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-colors hover:bg-muted active:scale-[0.98]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 text-primary">
              <Clock size={24} />
            </div>
            <span className="text-sm font-semibold">Recent Scans</span>
          </button>
          
          <button className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-colors hover:bg-muted active:scale-[0.98]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 text-primary">
              <HelpCircle size={24} />
            </div>
            <span className="text-sm font-semibold">Assistance</span>
          </button>
        </div>
      </div>

      {/* Profile Modal Overlay */}
      <AnimatePresence>
        {showProfileModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfileModal(false)}
              className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="absolute bottom-6 left-6 right-6 z-50 overflow-hidden rounded-3xl bg-background shadow-2xl border border-border sm:top-auto sm:bottom-auto sm:m-auto sm:max-w-[320px]"
            >
              <div className="flex flex-col items-center p-8">
                <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-muted shadow-inner">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1652549752120-d9beb4c86bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdCUyMGZhY2V8ZW58MXx8fHwxNzc2NDAzMzAxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Profile" 
                    className="h-full w-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold text-foreground">{user?.name || "Guest User"}</h2>
                <div className="mt-4 flex w-full flex-col gap-2 rounded-xl bg-muted/30 p-4 text-sm">
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="font-medium">{user?.phone || "+91"}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{user?.email || "user@example.com"}</span>
                  </div>
                </div>
                
                <button 
                  onClick={handleLogout}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-destructive/10 px-4 py-3 font-semibold text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground"
                >
                  <LogOut size={18} />
                  Logout
                </button>
                <button 
                  onClick={() => setShowProfileModal(false)}
                  className="mt-2 w-full px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
