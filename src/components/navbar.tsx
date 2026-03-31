"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Skull } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Artists", href: "/artists" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav 
      className={cn(
        "fixed top-4 inset-x-4 z-50 transition-all duration-700 flex justify-center",
        scrolled ? "top-2" : "top-4"
      )}
    >
      <div 
        className={cn(
          "relative w-full max-w-7xl h-16 px-6 flex items-center justify-between transition-all duration-700 overflow-hidden",
          scrolled 
            ? "glass-dark rounded-full h-14 border-white/5" 
            : "bg-background/40 backdrop-blur-md rounded-2xl border-white/5"
        )}
      >
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        
        <Link href="/" className="relative z-10 flex items-center space-x-2 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Skull className="h-8 w-8 text-primary" />
          </motion.div>
          <span className="text-2xl font-black tracking-tighter uppercase sm:inline-block font-heading">
            Bewitch <span className="text-primary italic">Tattoo</span>
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2 relative z-10">
          {navItems.map((item, index) => (
            <Link 
              key={item.name} 
              href={item.href}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={cn(
                "relative px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] transition-colors duration-500 italic",
                pathname === item.href ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {hoveredIndex === index && (
                <motion.div
                  layoutId="nav-glow"
                  className="absolute inset-0 bg-black/5 rounded-full -z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {item.name}
            </Link>
          ))}
          <Button asChild size="sm" className="ml-4 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest px-8 rounded-full italic transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,0,0,0.3)] border-none">
            <Link href="/booking">Book Now</Link>
          </Button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center relative z-10">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-primary/10 rounded-full" />}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="glass border-l-black/5 w-full sm:w-[400px] p-0 overflow-hidden">
              <div className="absolute inset-0 bg-noise pointer-events-none" />
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full justify-center space-y-10 px-12 relative z-10">
                <AnimatePresence>
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-4xl sm:text-6xl font-black uppercase tracking-tighter hover:text-primary transition-all font-heading italic block",
                          pathname === item.href ? "text-primary translate-x-4" : "text-muted-foreground hover:translate-x-4"
                        )}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button asChild onClick={() => setIsOpen(false)} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest py-8 rounded-full italic mt-8 text-2xl shadow-[0_0_40px_rgba(255,0,0,0.2)]">
                    <Link href="/booking">Book Now</Link>
                  </Button>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}

