import { Button } from "@/components/ui/button";
import { Check, Copy, QrCode } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const UPI_ID = "aman808@fam";

const UPI_APPS = [
  { name: "GPay", emoji: "🟢" },
  { name: "PhonePe", emoji: "🟣" },
  { name: "Paytm", emoji: "🔵" },
  { name: "BHIM", emoji: "⚡" },
  { name: "Amazon Pay", emoji: "🟡" },
];

export function PaymentSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      toast.success("UPI ID copied!", {
        description: `${UPI_ID} is ready to paste.`,
        duration: 2500,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy. Please copy manually.");
    }
  };

  return (
    <section id="payment" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-neon-cyan uppercase tracking-widest mb-3">
            Payments
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Pay via <span className="gradient-text">UPI</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Fast, secure payments directly to our UPI account
          </p>
        </motion.div>

        {/* QR Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex justify-center"
          data-ocid="payment.card"
        >
          <div className="card-surface rounded-2xl p-8 flex flex-col items-center gap-6 w-full max-w-md neon-border-cyan">
            {/* QR Icon badge */}
            <div className="flex items-center gap-2 text-sm font-semibold text-neon-cyan">
              <QrCode className="w-4 h-4" />
              Scan to Pay
            </div>

            {/* QR Code image */}
            <div className="bg-white rounded-xl p-3 neon-cyan-glow">
              <img
                src="/assets/generated/upi-qr-aman808.dim_300x300.png"
                alt="UPI QR Code for aman808@fam"
                width={220}
                height={220}
                className="block rounded-lg"
                data-ocid="payment.canvas_target"
              />
            </div>

            {/* UPI ID row */}
            <div className="flex flex-col items-center gap-2 w-full">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                UPI ID
              </p>
              <div className="flex items-center gap-2 w-full justify-center">
                <span className="font-display font-bold text-xl text-foreground neon-cyan-text">
                  {UPI_ID}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-neon-cyan hover:bg-[oklch(0.82_0.18_195/0.12)] hover:text-neon-cyan shrink-0"
                  onClick={handleCopy}
                  title="Copy UPI ID"
                  data-ocid="payment.primary_button"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-border" />

            {/* Instruction */}
            <p className="text-center text-sm text-muted-foreground leading-relaxed">
              Open any UPI app (GPay, PhonePe, Paytm, etc.) and scan the QR code
              or enter the UPI ID manually.
            </p>

            {/* Supported apps row */}
            <div
              className="flex flex-wrap justify-center gap-2"
              data-ocid="payment.row"
            >
              {UPI_APPS.map((app) => (
                <span
                  key={app.name}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-[oklch(0.14_0.018_240)] border border-border rounded-lg px-3 py-1.5"
                >
                  <span role="img" aria-label={app.name}>
                    {app.emoji}
                  </span>
                  {app.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
