import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, Check, X, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useUsernameCheck } from "@/hooks/useUsernameCheck";
import { cn } from "@/lib/utils";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const CTA = () => {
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
      return <Loader2 className="w-4 h-4 animate-spin text-white/50" />;
    }
    if (username.length >= 3) {
      return usernameCheck.available ?
        <Check className="w-4 h-4 text-white" /> :
        <X className="w-4 h-4 text-red-300" />;
    }
    return null;
  };

  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden" aria-label="Get started">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-10 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <AnimateOnScroll variant="fadeUp">
          <div className="text-center space-y-8 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Join the creator revolution
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight">
              Ready to start curating?
            </h2>

            <p className="text-lg sm:text-xl text-white/90 leading-relaxed px-4">
              Transform your knowledge into a beautiful, shareable recommendation page that your audience will love.
            </p>

            {/* Username claiming form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 text-sm">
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
                    "pl-[130px] pr-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-white/20",
                    username.length >= 3 && !usernameCheck.isChecking && (
                      usernameCheck.available ? "border-white/50" : "border-red-400/50"
                    )
                  )}
                  maxLength={20}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {getInputIcon()}
                </div>
              </div>
              <Button
                type="submit"
                className="bg-white text-primary hover:bg-white/90 shadow-glow group h-12"
                disabled={!usernameCheck.available || username.length < 3 || usernameCheck.isChecking}
              >
                Claim It
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            {usernameCheck.message && username.length >= 3 && (
              <p className={cn(
                "text-sm",
                usernameCheck.available ? "text-white/80" : "text-red-300"
              )}>
                {usernameCheck.message}
              </p>
            )}

            <div className="text-white/70 text-sm">
              100% free during MVP &middot; No credit card required &middot; Get started in 2 minutes
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default CTA;
