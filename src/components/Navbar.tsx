import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/SiteLink";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import logoColored from "@/assets/axioware-logo.webp";
import logoWhite from "@/assets/axioware-logo-white.webp";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { demoLabel, isNavigationActive, primaryLinks, solutionLinks } from "@/data/navigation";
import { useBookCallHref } from "@/lib/booking";
import { cn } from "@/lib/utils";

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
const linkClass = "rounded-lg font-medium transition-colors";
const solutionClass = "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors";
const demoClass = "shrink-0 whitespace-nowrap rounded-lg bg-[#FFB703] px-2.5 py-2 text-xs font-semibold text-[#102A43] transition-colors hover:bg-[#E6A500] sm:px-4 sm:text-sm lg:px-6 lg:py-2.5";

function SolutionLabel({ solution }: { solution: (typeof solutionLinks)[number] }) {
  const { icon: Icon, label, description } = solution;
  return (
    <>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="mt-0.5 block text-xs leading-relaxed opacity-80">{description}</span>
      </span>
    </>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileSolutionsRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const bookingHref = useBookCallHref();
  const solutionsActive = solutionLinks.some((link) => isNavigationActive(location.pathname, link));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSolutionsOpen(false);
    setDesktopOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return;

    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
        setMobileSolutionsOpen(false);
      }
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;

      if (mobileSolutionsOpen) {
        setMobileSolutionsOpen(false);
        mobileSolutionsRef.current?.focus();
      } else {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [mobileOpen, mobileSolutionsOpen]);

  function linkTone(active: boolean) {
    if (scrolled) {
      return active ? "bg-accent/10 text-primary" : "text-foreground/85 hover:bg-accent/10 hover:text-primary";
    }
    return active ? "bg-white/15 text-white" : "text-white/90 hover:bg-white/10 hover:text-white";
  }

  function primaryNavigation(mobile: boolean) {
    return primaryLinks.map((item) => {
      const active = isNavigationActive(location.pathname, item);
      return (
        <Link
          key={item.href}
          to={item.href}
          aria-current={active ? (location.pathname.replace(/\/$/, "") === item.href ? "page" : "location") : undefined}
          className={cn(linkClass, focusClass, linkTone(active), mobile ? "block px-3 py-3" : "px-4 py-2 text-sm")}
        >
          {item.label}
        </Link>
      );
    });
  }

  return (
    <motion.header
      ref={headerRef}
      initial={reducedMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-500",
        mobileOpen && "max-lg:z-[110]",
        scrolled ? "border-b border-border/50 bg-card/95 shadow-medium backdrop-blur-xl" : "bg-primary",
      )}
    >
      <nav className="container-custom" aria-label="Primary">
        <div className="flex h-16 items-center justify-between gap-2 md:h-20">
          <Link
            to="/"
            aria-current={location.pathname === "/" ? "page" : undefined}
            className={cn("group flex shrink-0 items-center gap-1.5 rounded-lg sm:gap-2", focusClass, scrolled ? "text-primary" : "text-white")}
          >
            <motion.img
              src={scrolled ? logoColored : logoWhite}
              alt=""
              className="h-8 w-8 transition-transform group-hover:scale-105 sm:h-10 sm:w-10 md:h-12 md:w-12"
              width={48}
              height={48}
              loading="eager"
            />
            <span className="font-display text-lg font-bold sm:text-xl md:text-2xl">
              Axio<span className={scrolled ? "text-accent" : "text-primary-light"}>ware</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <DropdownMenu modal={false} open={desktopOpen} onOpenChange={setDesktopOpen}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn("group flex items-center gap-1.5 px-4 py-2 text-sm", linkClass, focusClass, linkTone(solutionsActive || desktopOpen))}
                >
                  Solutions
                  <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={12} className="z-[60] w-[22rem] rounded-xl border-border bg-card p-2 text-foreground shadow-medium motion-reduce:animate-none">
                {solutionLinks.map((solution) => {
                  const active = isNavigationActive(location.pathname, solution);
                  return (
                    <DropdownMenuItem key={solution.href} asChild textValue={solution.label} className={cn(solutionClass, "cursor-pointer focus:bg-accent/10 focus:text-primary", active && "bg-accent/10 text-primary")}>
                      <Link to={solution.href} aria-current={active ? "page" : undefined}>
                        <SolutionLabel solution={solution} />
                      </Link>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
            {primaryNavigation(false)}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              to={bookingHref}
              aria-current={isNavigationActive(location.pathname, { href: "/book-demo" }) ? "page" : undefined}
              className={cn(demoClass, focusClass, "aria-[current=page]:underline aria-[current=page]:underline-offset-4")}
            >
              {demoLabel}
            </Link>
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setMobileSolutionsOpen(false);
              }}
              className={cn("rounded-lg p-2 lg:hidden", focusClass, linkTone(mobileOpen))}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          hidden={!mobileOpen}
          className={cn("max-h-[calc(100dvh-8rem)] overflow-y-auto border-t py-3 lg:hidden", scrolled ? "border-border" : "border-white/20")}
        >
          <button
            ref={mobileSolutionsRef}
            type="button"
            aria-expanded={mobileSolutionsOpen}
            aria-controls="mobile-solutions"
            onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
            className={cn("group flex w-full items-center justify-between px-3 py-3", linkClass, focusClass, linkTone(solutionsActive || mobileSolutionsOpen))}
          >
            Solutions
            <ChevronDown className="h-4 w-4 transition-transform group-aria-expanded:rotate-180" aria-hidden="true" />
          </button>
          <ul id="mobile-solutions" hidden={!mobileSolutionsOpen} className="ml-3 space-y-1 py-2">
            {solutionLinks.map((solution) => {
              const active = isNavigationActive(location.pathname, solution);
              return (
                <li key={solution.href}>
                  <Link
                    to={solution.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(solutionClass, focusClass, linkTone(active))}
                  >
                    <SolutionLabel solution={solution} />
                  </Link>
                </li>
              );
            })}
          </ul>
          {primaryNavigation(true)}
        </div>
      </nav>
    </motion.header>
  );
}
