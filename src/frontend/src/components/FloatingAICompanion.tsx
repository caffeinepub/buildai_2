import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

const MESSAGES = [
  "Hey! Need help building something? 👋",
  "Describe your app idea and I'll build it!",
  "Ask me anything — I'm your AI buddy 🤖",
  "Try the Pipeline Builder — it's awesome!",
  "One prompt = full website. For real! 🚀",
  "No code needed. Just tell me what you want.",
  "I run 24/7. Never tired. Always building! ⚡",
  "ICP-powered = lightning fast deploys 🌐",
];

export function FloatingAICompanion() {
  const [visible, setVisible] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const startX = typeof window !== "undefined" ? window.innerWidth - 110 : 900;
  const startY = typeof window !== "undefined" ? window.innerHeight - 180 : 600;

  const rawX = useMotionValue(startX);
  const rawY = useMotionValue(startY);
  const x = useSpring(rawX, { stiffness: 160, damping: 22 });
  const y = useSpring(rawY, { stiffness: 160, damping: 22 });

  // Show after delay
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Show speech bubble periodically
  useEffect(() => {
    if (!visible) return;
    const show = () => {
      setShowBubble(true);
      setTimeout(() => setShowBubble(false), 3800);
    };
    show();
    const id = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
      show();
    }, 9000);
    return () => clearInterval(id);
  }, [visible]);

  // Wander around the screen
  useEffect(() => {
    if (!visible) return;
    let baseX = rawX.get();
    let baseY = rawY.get();
    const id = setInterval(() => {
      if (isDragging) return;
      const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
      const vh = typeof window !== "undefined" ? window.innerHeight : 800;
      baseX = Math.min(
        vw - 90,
        Math.max(16, baseX + (Math.random() - 0.5) * 90),
      );
      baseY = Math.min(
        vh - 110,
        Math.max(80, baseY + (Math.random() - 0.5) * 90),
      );
      rawX.set(baseX);
      rawY.set(baseY);
    }, 3500);
    return () => clearInterval(id);
  }, [visible, isDragging, rawX, rawY]);

  const showMessage = () => {
    setMsgIndex((i) => (i + 1) % MESSAGES.length);
    setShowBubble(true);
    setTimeout(() => setShowBubble(false), 3800);
  };

  if (!visible) return null;

  return (
    <motion.div
      ref={containerRef}
      drag
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      style={{
        x,
        y,
        position: "fixed",
        zIndex: 9999,
        cursor: isDragging ? "grabbing" : "grab",
        touchAction: "none",
        top: 0,
        left: 0,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className="select-none"
      aria-hidden="true"
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.22 }}
            className="absolute -top-14 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ whiteSpace: "nowrap" }}
          >
            <div
              className="relative px-3 py-2 rounded-xl text-xs font-semibold text-white"
              style={{
                background: "oklch(0.14 0.04 255)",
                border: "1px solid oklch(0.55 0.22 255 / 0.55)",
                boxShadow: "0 4px 20px oklch(0.52 0.28 285 / 0.35)",
              }}
            >
              {MESSAGES[msgIndex]}
              <span
                className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderTop: "7px solid oklch(0.55 0.22 255 / 0.55)",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clickable robot */}
      <button
        type="button"
        onClick={showMessage}
        className="relative w-20 h-24 focus:outline-none"
        style={{ cursor: isDragging ? "grabbing" : "pointer" }}
        aria-label="AI companion"
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-40 animate-glow-pulse"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.22 255 / 0.8) 0%, oklch(0.52 0.28 285 / 0.5) 60%, transparent 100%)",
          }}
        />

        {/* Robot image — swap from SVG to actual generated image */}
        <img
          src="/assets/generated/ai-robot-hero-transparent.dim_800x900.png"
          alt="AI Robot Companion"
          className="w-20 h-24 object-contain relative z-10"
          style={{
            filter:
              "drop-shadow(0 0 8px oklch(0.55 0.22 255 / 0.6)) drop-shadow(0 0 16px oklch(0.52 0.28 285 / 0.4))",
          }}
        />
      </button>
    </motion.div>
  );
}
