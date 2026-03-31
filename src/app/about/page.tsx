"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Skull, Shield, Zap, Heart } from "lucide-react"

export default function AboutPage() {
  const values = [
    { icon: <Shield className="h-8 w-8" />, title: "Safety First", text: "Highest medical-grade sterilization standards. Your health is our sacred priority." },
    { icon: <Zap className="h-8 w-8" />, title: "Bold Artistry", text: "Merging classic techniques with avant-garde vision for pieces that transcend time." },
    { icon: <Skull className="h-8 w-8" />, title: "Authenticity", text: "Zero flash. Zero copies. Only custom masterpieces designed exclusively for your soul." },
    { icon: <Heart className="h-8 w-8" />, title: "Collective", text: "A hub for self-expression and the elite creative community of New Delhi." },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-48 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=2000"
            alt="Studio atmosphere"
            fill
            className="object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter font-heading mb-6">
              LEGACY <span className="text-primary italic">&</span> <span className="text-primary italic">ART</span>
            </h1>
            <p className="text-primary max-w-2xl mx-auto font-black uppercase tracking-[0.5em] text-[10px] md:text-xs">
              EST. 2024 | SHAKARPUR • NEW DELHI
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 relative">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-32 bg-primary" />
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-heading mb-8">
                THE <span className="text-primary italic underline decoration-white/10">ORIGIN</span>
              </h2>
              <div className="space-y-8 text-muted-foreground leading-relaxed text-lg font-medium italic uppercase tracking-tight">
                <p>
                  Bewitch Tattoo was forged with a radical obsession: 
                  to create an sanctuary where fine art meets the raw edge of body modification.
                </p>
                <p>
                  Our journey is a relentless pursuit of technical perfection and a deep, archaic respect for the alchemy of ink and skin.
                </p>
                <p>
                  Today, we set the global standard for custom tattoo work in an environment that is as professional as it is lethal to mediocrity.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square md:aspect-[4/5] overflow-hidden shadow-[30px_30px_60px_-15px_rgba(255,0,0,0.1)]"
            >
              <Image
                src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200"
                alt="Vintage tattoo shop"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-card/10 glass border-y border-white/5">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-dark p-10 hover:border-primary/40 transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-primary/20 flex items-center justify-center text-primary border border-primary/30 mb-8 transition-transform duration-500 group-hover:rotate-12">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-4 font-heading">{v.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed uppercase tracking-[0.2em] font-black">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Mantra */}
      <section className="py-48 bg-black overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <blockquote className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter font-heading italic leading-[0.9]">
              "PAIN IS <span className="text-primary underline decoration-white/20">MOMENTARY</span>,<br />
              ART IS <span className="text-primary italic font-serif">ETERNETY.</span>"
            </blockquote>
            <p className="text-muted-foreground uppercase font-black tracking-[0.8em] text-[10px] md:text-sm">
              — THE BEWITCH COLLECTIVE CREED —
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
