import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LayoutDashboard, Loader2, LogOut, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();

  const isAuthenticated = !!identity;
  const principal = identity?.getPrincipal().toString();
  const principalShort = principal ? `${principal.slice(0, 5)}...` : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleDashboardClick = () => {
    setMobileOpen(false);
    const el = document.querySelector("#dashboard");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0.015_240/0.92)] backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-ocid="nav.link"
          >
            <img
              src="/assets/generated/buildai-logo-transparent.dim_600x180.png"
              alt="BuildAI"
              className="h-8 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Builder Quick Launch */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("buildai:open-website-builder"),
                )
              }
              className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all text-muted-foreground hover:text-foreground"
              style={{ borderColor: "oklch(0.55 0.22 255 / 0.3)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.55 0.22 255 / 0.8)";
                (e.currentTarget as HTMLButtonElement).style.color =
                  "oklch(0.82 0.18 195)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.55 0.22 255 / 0.3)";
                (e.currentTarget as HTMLButtonElement).style.color = "";
              }}
              data-ocid="nav.primary_button"
            >
              🌐 Website Builder
            </button>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("buildai:open-app-builder"),
                )
              }
              className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all text-muted-foreground hover:text-foreground"
              style={{ borderColor: "oklch(0.52 0.28 285 / 0.3)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.52 0.28 285 / 0.8)";
                (e.currentTarget as HTMLButtonElement).style.color =
                  "oklch(0.72 0.2 285)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.52 0.28 285 / 0.3)";
                (e.currentTarget as HTMLButtonElement).style.color = "";
              }}
              data-ocid="nav.secondary_button"
            >
              📱 App Builder
            </button>
          </div>

          {/* Desktop Auth CTA */}
          <div className="hidden md:flex items-center gap-3">
            {isInitializing ? (
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 group"
                    data-ocid="nav.toggle"
                  >
                    <Avatar className="w-8 h-8 border border-[oklch(0.55_0.22_255/0.4)] group-hover:border-[oklch(0.55_0.22_255/0.8)] transition-colors">
                      <AvatarFallback className="bg-[oklch(0.14_0.04_255)] text-[oklch(0.82_0.18_195)] text-xs font-bold">
                        U
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground font-mono">
                      {principalShort}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="card-surface border-border min-w-[180px]"
                  data-ocid="nav.dropdown_menu"
                >
                  <DropdownMenuItem
                    onClick={handleDashboardClick}
                    className="cursor-pointer text-foreground hover:text-neon-cyan focus:text-neon-cyan"
                    data-ocid="nav.link"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    My Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={clear}
                    className="cursor-pointer text-destructive hover:text-destructive focus:text-destructive"
                    data-ocid="nav.link"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium px-3 py-1.5"
                  onClick={login}
                  disabled={isLoggingIn}
                  data-ocid="nav.link"
                >
                  {isLoggingIn ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Login"
                  )}
                </button>
                <Button
                  type="button"
                  className="neon-cyan-glow gradient-btn text-white rounded-full px-5 py-2 text-sm font-semibold border-0 hover:opacity-90 transition-opacity"
                  data-ocid="nav.primary_button"
                  onClick={() => handleNavClick("#waitlist")}
                >
                  Get Started Free
                </Button>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[oklch(0.09_0.015_240/0.97)] backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium text-left"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(
                    new CustomEvent("buildai:open-website-builder"),
                  );
                }}
                className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium text-left"
                data-ocid="nav.link"
              >
                🌐 Website Builder
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(
                    new CustomEvent("buildai:open-app-builder"),
                  );
                }}
                className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium text-left"
                data-ocid="nav.link"
              >
                📱 App Builder
              </button>
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={handleDashboardClick}
                    className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium text-left flex items-center gap-2"
                    data-ocid="nav.link"
                  >
                    <LayoutDashboard className="w-4 h-4" /> My Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={clear}
                    className="text-destructive hover:opacity-80 transition-opacity text-base font-medium text-left flex items-center gap-2"
                    data-ocid="nav.link"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium text-left"
                    onClick={login}
                    disabled={isLoggingIn}
                    data-ocid="nav.link"
                  >
                    {isLoggingIn ? "Logging in..." : "Login"}
                  </button>
                  <Button
                    type="button"
                    className="gradient-btn text-white rounded-full px-5 py-2 text-sm font-semibold border-0 w-full"
                    data-ocid="nav.primary_button"
                    onClick={() => handleNavClick("#waitlist")}
                  >
                    Get Started Free
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
