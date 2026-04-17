import { useNavigate } from "react-router";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, totalAmount } = useAppContext();

  return (
    <div className="flex h-full flex-col bg-background font-sans">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-border/50 bg-background/80 px-6 pt-4 backdrop-blur-md">
        <button 
          onClick={() => navigate("/home")} 
          className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 text-foreground transition-colors hover:bg-muted"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold text-foreground">My Cart</h1>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 text-primary relative">
          <ShoppingBag size={20} />
          {cart.length > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {cart.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted/50 text-muted-foreground">
              <ShoppingBag size={48} />
            </div>
            <h2 className="text-2xl font-semibold text-foreground">Your cart is empty</h2>
            <p className="mt-2 max-w-[250px] text-sm text-muted-foreground">Scan items in-store to add them to your cart.</p>
            <button 
              onClick={() => navigate("/scan")}
              className="mt-8 rounded-xl bg-zinc-900 px-6 py-3 font-medium text-white transition-colors dark:bg-zinc-100 dark:text-zinc-900 shadow-md active:scale-95"
            >
              Start Scanning
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 overflow-hidden rounded-xl bg-muted">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground line-clamp-1">{item.name}</span>
                      <span className="text-xs text-muted-foreground">{item.barcode}</span>
                      <span className="mt-1 text-sm font-bold text-primary">₹{item.price.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end justify-between self-stretch">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground transition-colors hover:text-destructive active:scale-95"
                    >
                      <Trash2 size={16} />
                    </button>
                    <div className="flex items-center gap-3 rounded-full bg-muted/50 px-2 py-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-background text-foreground shadow-sm active:scale-95"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-background text-foreground shadow-sm active:scale-95"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="rounded-t-3xl border-t border-border bg-card px-6 pb-8 pt-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-none">
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax (8%)</span>
              <span>₹{(totalAmount * 0.08).toFixed(2)}</span>
            </div>
            <div className="my-2 border-t border-border/50" />
            <div className="flex justify-between text-xl font-bold text-foreground">
              <span>Total</span>
              <span>₹{(totalAmount * 1.08).toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            onClick={() => navigate("/exit")}
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 font-bold text-white shadow-lg transition-transform active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-900"
          >
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
}
