import { Input } from "@/components/ui/input";
import { useAddSignup } from "@/hooks/useQueries";
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export function WaitlistSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const addSignup = useAddSignup();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await addSignup.mutateAsync({ name: name.trim(), email: email.trim() });
      setSuccess(true);
      toast.success("You're on the list! We'll be in touch soon.");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("already signed up")) {
        toast.error("This email is already registered.");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <section id="waitlist" className="py-24 px-4 relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[oklch(0.55_0.22_255/0.04)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[oklch(0.52_0.28_285/0.07)] blur-3xl pointer-events-none" />
      {/* Pulsing spotlight */}
      <div
        className="absolute inset-0 pointer-events-none animate-energy-pulse"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, oklch(0.55 0.22 255 / 0.12), transparent)",
        }}
      />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-4">
            Early Access
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4 leading-tight">
            Get <span className="gradient-text">Early Access</span>.
            <br />
            Free to start, forever.
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join builders who are already shipping apps with BuildAI. No credit
            card required.
          </p>
        </motion.div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 flex flex-col items-center gap-4"
            data-ocid="waitlist.success_state"
          >
            <CheckCircle
              className="w-12 h-12 text-neon-cyan"
              style={{
                filter: "drop-shadow(0 0 12px oklch(0.82 0.18 195 / 0.6))",
              }}
            />
            <p className="text-xl font-display font-semibold text-foreground">
              You&apos;re on the list!
            </p>
            <p className="text-muted-foreground">
              We&apos;ll notify you as soon as BuildAI is ready for you.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-card border-border text-foreground placeholder:text-muted-foreground h-12 rounded-xl focus-visible:ring-[oklch(0.55_0.22_255/0.5)] focus-visible:border-[oklch(0.55_0.22_255/0.5)]"
              data-ocid="waitlist.input"
            />
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-card border-border text-foreground placeholder:text-muted-foreground h-12 rounded-xl focus-visible:ring-[oklch(0.55_0.22_255/0.5)] focus-visible:border-[oklch(0.55_0.22_255/0.5)]"
              data-ocid="waitlist.input"
            />
            <button
              type="submit"
              disabled={addSignup.isPending}
              className="gradient-btn neon-cyan-glow text-white rounded-xl px-6 h-12 text-sm font-semibold flex items-center justify-center gap-2 shrink-0 transition-opacity hover:opacity-90 disabled:opacity-60"
              data-ocid="waitlist.submit_button"
            >
              {addSignup.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Join Waitlist <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
