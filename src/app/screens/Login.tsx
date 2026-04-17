import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";

type FormData = {
  name: string;
  email: string;
  phone: string;
};

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ defaultValues: { phone: "+91" } });
  const navigate = useNavigate();
  const { setUser } = useAppContext();

  const onSubmit = (data: FormData) => {
    setUser(data);
    navigate("/otp");
  };

  return (
    <div className="flex flex-1 flex-col justify-between p-6">
      <div className="mt-12 flex flex-col gap-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xl"
        >
          <ShoppingBag className="h-8 w-8" />
        </motion.div>
        
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Welcome to<br/><span className="text-primary/70">Scan & Go</span></h1>
          <p className="mt-2 text-sm text-muted-foreground">Enter your details to start your fast checkout journey.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Full Name</label>
            <input 
              {...register("name", { required: "Name is required" })}
              type="text" 
              placeholder="Enter your name"
              className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm transition-colors focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:bg-zinc-900"
            />
            {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Email Address</label>
            <input 
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" }
              })}
              type="email" 
              placeholder="Enter your email"
              className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm transition-colors focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:bg-zinc-900"
            />
            {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Phone Number</label>
            <input 
              {...register("phone", { required: "Phone is required" })}
              type="tel" 
              className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm transition-colors focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:bg-zinc-900"
            />
            {errors.phone && <span className="text-xs text-destructive">{errors.phone.message}</span>}
          </div>

          <button 
            type="submit"
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 font-medium text-white transition-all active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-900 shadow-md"
          >
            Continue
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
