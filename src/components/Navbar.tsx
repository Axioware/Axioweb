import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoColored from "@/assets/axioware-logo.webp";
import logoWhite from "@/assets/axioware-logo-white.webp";
import { useBookCallHref } from "@/lib/booking";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Chiropractors", href: "/ai-receptionist-for-chiropractors" },
  { label: "Follow-Ups and Reminders", href: "/follow-ups-and-reminders" },
  { label: "How It Works", href: "/how-it-works" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const bookingHref = useBookCallHref();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`sticky top-0 z-50 w-full transition-all duration-700 ease-in-out ${
        scrolled
          ? "bg-card/95 backdrop-blur-xl shadow-medium border-b border-border/50"
          : "bg-primary backdrop-blur-md"
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.img
              src={scrolled ? logoColored : logoWhite}
              alt="Axioware"
              className="h-10 w-10 md:h-12 md:w-12 transition-all duration-500 ease-in-out group-hover:scale-110"
              whileHover={{ rotate: 5 }}
              width={48}
              height={48}
              loading="eager"
            />
            <span className={`font-display text-xl md:text-2xl font-bold transition-colors duration-500 ${
              scrolled ? "text-primary" : "text-white"
            }`}>
              Axio<span className={scrolled ? "text-accent" : "text-primary-light"}>ware</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <Link
                  to={item.href}
                  className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                    location.pathname === item.href
                      ? "text-accent bg-accent/10"
                      : scrolled
                        ? "text-foreground/80 hover:text-accent hover:bg-accent/5"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="relative">
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 w-full h-0.5 rounded-full transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100 ${
                      scrolled ? "bg-accent" : "bg-white"
                    }`} />
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to={bookingHref}
              className="relative overflow-hidden px-6 py-2.5 bg-[#FFB703] text-[#102A43] font-semibold rounded-lg transition-all duration-300 hover:bg-[#E6A500] group"
            >
              <span className="relative z-10">Book a Free Demo</span>
              <motion.div
                className="absolute inset-0 bg-[#E6A500]"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to={bookingHref}
              className="rounded-lg bg-[#FFB703] px-3 py-2 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#E6A500]"
            >
              Book a Free Demo
            </Link>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? "text-foreground hover:text-accent" : "text-white hover:text-accent"
            }`}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30, opacity: { duration: 0.2 } }}
              className="lg:hidden overflow-hidden"
              id="mobile-navigation"
            >
              <div className={`py-4 space-y-2 border-t ${scrolled ? "border-border/50" : "border-white/20"}`}>
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.href}
                      className={`block px-4 py-3 font-medium rounded-lg transition-colors ${
                        scrolled
                          ? "text-foreground hover:bg-secondary"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="pt-4"
                >
                  <Link
                    to="/book-demo"
                    className="block w-full text-center px-6 py-3 bg-[#FFB703] hover:bg-[#E6A500] text-[#102A43] font-semibold rounded-lg"
                  >
                    Book a Free Demo
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
