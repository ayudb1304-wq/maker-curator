import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Users, Sparkles, Zap, Check, X, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useUsernameCheck } from "@/hooks/useUsernameCheck";
import { cn } from "@/lib/utils";
import HeroSlideshow from "@/components/HeroSlideshow";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{display}+</span>;
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Hero = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const usernameCheck = useUsernameCheck(username, 300);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameCheck.available && username.trim()) {
      navigate(`/auth?username=${encodeURIComponent(username.trim().toLowerCase())}&tab=signup`);
    }
  };

  const getInputIcon = () => {
    if (usernameCheck.isChecking) {
      return <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />;
    }
    if (username.length >= 3) {
      return usernameCheck.available ?
        <Check className="w-4 h-4 text-primary" /> :
        <X className="w-4 h-4 text-destructive" />;
    }
    return null;
  };

  const getInputStatus = () => {
    if (!username.trim()) return "";
    if (username.length < 3) return "border-border";
    if (usernameCheck.isChecking) return "border-border";
    return usernameCheck.available ? "border-primary" : "border-destructive";
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-4 lg:py-0">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 animate-mesh-move"
          style={{
            background: `
              radial-gradient(at 20% 20%, hsl(93 60% 47% / 0.3) 0%, transparent 50%),
              radial-gradient(at 80% 20%, hsl(6 100% 69% / 0.2) 0%, transparent 50%),
              radial-gradient(at 50% 80%, hsl(93 55% 55% / 0.2) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="w-full px-4 lg:px-6 relative z-10 max-w-7xl mx-auto">
        {/* Mobile: Stack vertically, Desktop: Side by side */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 lg:items-center lg:min-h-screen">

          {/* Main Content Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col justify-center pt-16 lg:pt-0 space-y-6 lg:space-y-8 text-center lg:text-left"
          >

            {/* Header Section */}
            <motion.div variants={staggerItem} className="space-y-4 lg:space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-medium">
                <Sparkles className="w-3 h-3 lg:w-4 lg:h-4" />
                Transform your recommendations
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-hero bg-clip-text text-transparent leading-tight">
                Curately — Your Beautiful Recommendation Page
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Replace boring link-in-bio pages with stunning product recommendations.
                Share what you love, earn what you deserve, all from your unique curately page.
              </p>
            </motion.div>

            {/* Username Claiming Section */}
            <motion.div variants={staggerItem} className="space-y-4 lg:space-y-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto lg:mx-0">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                    thecurately.com/
                  </div>
                  <Input
                    type="text"
                    inputMode="text"
                    autoComplete="username"
                    placeholder="yourname"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                    className={cn(
                      "pl-[130px] pr-12 h-14 bg-white border-2 border-primary text-foreground placeholder:text-muted-foreground focus:border-primary ring-2 ring-primary/20 text-base min-h-[56px]",
                      getInputStatus()
                    )}
                    maxLength={20}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {getInputIcon()}
                  </div>
                </div>
                <Button
                  type="submit"
                  size="mobile"
                  variant="default"
                  className="h-14 px-8 group bg-primary text-primary-foreground hover:bg-primary/90 min-h-[56px]"
                  disabled={!usernameCheck.available || username.length < 3 || usernameCheck.isChecking}
                >
                  Claim It
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>

              {usernameCheck.message && (
                <p className={cn(
                  "text-sm text-center lg:text-left",
                  usernameCheck.available ? "text-primary" : "text-destructive"
                )}>
                  {usernameCheck.message}
                </p>
              )}

              <Button variant="secondary" size="mobile" className="bg-white/90 text-foreground hover:bg-white border-0 mx-auto lg:mx-0 min-h-[56px]" asChild>
                <Link to="/demo">
                  View Example
                </Link>
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={staggerItem} className="flex items-center gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span><AnimatedCounter target={500} /> creators</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>100% Free MVP</span>
              </div>
            </motion.div>

            {/* Mobile Slideshow Section */}
            <motion.div variants={staggerItem} className="block lg:hidden mt-8">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant max-w-lg mx-auto">
                <HeroSlideshow />
              </div>
            </motion.div>
          </motion.div>

          {/* Desktop Slideshow Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex lg:items-center lg:justify-center relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elegant transform hover:scale-105 transition-transform duration-500">
              <HeroSlideshow />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-card">
              <div className="text-sm font-semibold text-primary">thecurately.com/you</div>
              <div className="text-xs text-muted-foreground">Your unique URL</div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-card">
              <div className="text-sm font-semibold text-foreground">Beautiful & Mobile</div>
              <div className="text-xs text-muted-foreground">Optimized for sharing</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
