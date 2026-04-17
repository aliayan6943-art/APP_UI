import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";

export default function OTP() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const { user } = useAppContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
    inputRefs.current[0]?.focus();
  }, [user, navigate]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    } else if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (code: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/home");
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="mt-8 flex flex-col gap-6">
        <button 
          onClick={() => navigate(-1)} 
          className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50 text-foreground transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Verify OTP</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We've sent a 4-digit code to <span className="font-medium text-foreground">{user?.phone}</span>
          </p>
        </div>

        <div className="mt-8 flex justify-between gap-4">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="h-16 w-16 rounded-2xl border-2 border-input bg-background text-center text-2xl font-semibold shadow-sm transition-all focus:border-zinc-900 focus:outline-none focus:ring-0 dark:focus:border-zinc-100"
            />
          ))}
        </div>

        {loading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400"
          >
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Verifying your code...
          </motion.div>
        )}
      </div>

      <div className="mb-6 flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">
          Didn't receive code? <button className="font-medium text-foreground underline decoration-zinc-400 underline-offset-4">Resend</button>
        </p>
      </div>
    </div>
  );
}
