"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, ChevronRight, Star, Quote, Skull } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const tattooStyles = [
  { name: "Minimalist", image: "https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=800", description: "Clean lines, simple geometric shapes, and massive impact." },
  { name: "Blackwork", image: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800", description: "Bold black ink used to create striking illustrations and patterns." },
  { name: "Realism", image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800", description: "Hyper-realistic portraits and nature scenes with incredible detail." },
  { name: "Traditional", image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800", description: "Classic bold outlines and a limited, vibrant color palette." },
  { name: "Japanese", image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800", description: "Large-scale storytelling pieces inspired by ancient Japanese art." },
]

const testimonials = [
  { name: "Alex Rivera", role: "Collector", text: "The attention to detail at Ink & Iron is unmatched. My sleeve turned out better than I could have ever imagined." },
  { name: "Sarah Chen", role: "First-timer", text: "I was nervous for my first tattoo, but the artists here made me feel so comfortable. The process was professional and clean." },
  { name: "Marcus Thorne", role: "Regular Client", text: "Best studio in the city. The edgy vibe combined with top-tier hygiene and skill makes it my go-to spot." },
]

export default function HomePage() {
  return (
    <div className="flex flex-col relative bg-background">
      <div className="fixed inset-0 bg-noise pointer-events-none z-50" />
      
      {/* Hero Section: Modern Asymmetric */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
        <div className="container px-4 relative z-20">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full lg:w-1/2 space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <p className="text-primary font-bold uppercase tracking-[0.6em] text-xs mb-6">
                  Established MMXXIV • New Delhi
                </p>
                <h1 className="text-6xl md:text-8xl xl:text-[9rem] font-black editorial-text mb-8 text-foreground leading-[0.85]">
                  BE<span className="text-primary italic">WITCH</span> <br />
                  TATTOO
                </h1>
                <p className="max-w-md text-xl md:text-2xl text-muted-foreground font-medium italic leading-relaxed mb-12">
                  "Where ancient soul meets modern skin."
                </p>
                <div className="flex flex-wrap gap-6">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest px-10 h-16 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_15px_40px_rgba(197,160,89,0.2)]">
                    <Link href="/booking">Book Now</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-border hover:bg-black/5 text-foreground font-black uppercase tracking-widest px-10 h-16 rounded-full transition-all">
                    <Link href="/gallery">Gallery</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
            
            <div className="w-full lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] w-full max-w-lg mx-auto rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] group"
              >
                <Image
                  src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2000"
                  alt="Tattoo artistry"
                  fill
                  className="object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-8 right-8 w-24 h-24 border-t-2 border-r-2 border-primary/40 rounded-tr-3xl" />
                <div className="absolute bottom-8 left-8 w-24 h-24 border-b-2 border-l-2 border-primary/40 rounded-bl-3xl" />
              </motion.div>
              
              {/* Floating Decorative Stats */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -right-8 top-1/4 glass p-6 rounded-2xl hidden xl:block border border-border"
              >
                <p className="text-3xl font-black editorial-text text-primary">12+</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Expert Artists</p>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/[0.03] -z-10 skew-x-12 translate-x-20 blur-3xl" />
      </section>

      {/* Featured Styles: Modern Bento Grid */}
      <section className="py-32 relative">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-6">
            <div>
              <h2 className="text-5xl md:text-7xl font-black editorial-text mb-4">
                Studio <span className="text-primary italic transition-all hover:tracking-widest cursor-default">Identity</span>
              </h2>
              <p className="text-muted-foreground uppercase font-black tracking-[0.3em] text-[10px]">
                Mastering the craft across diverse aesthetics.
              </p>
            </div>
            <Link href="/gallery" className="text-xs font-black uppercase tracking-widest text-primary hover:underline underline-offset-8">
              View All Styles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[800px]">
            {/* Bento Card 1: Large Featured */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-2 md:row-span-2 bento-card p-0 group"
            >
              <Image src={tattooStyles[2].image} alt={tattooStyles[2].name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-4xl font-black text-white editorial-text mb-2">{tattooStyles[2].name}</h3>
                <p className="text-white/60 text-sm max-w-xs">{tattooStyles[2].description}</p>
              </div>
            </motion.div>

            {/* Bento Card 2: Minimalist */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-2 bento-card p-0 group bg-secondary"
            >
              <div className="flex h-full">
                <div className="w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-black editorial-text mb-4">{tattooStyles[0].name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tattooStyles[0].description}</p>
                </div>
                <div className="w-1/2 relative h-full">
                  <Image src={tattooStyles[0].image} alt={tattooStyles[0].name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
              </div>
            </motion.div>

            {/* Bento Card 3: Traditional */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bento-card group p-0"
            >
              <Image src={tattooStyles[3].image} alt={tattooStyles[3].name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-xl font-black text-white editorial-text tracking-widest">{tattooStyles[3].name}</h3>
              </div>
            </motion.div>

            {/* Bento Card 4: Blackwork */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bento-card p-0 group bg-primary"
            >
              <div className="p-8 h-full flex flex-col justify-between text-primary-foreground">
                <Skull className="h-10 w-10 opacity-50" />
                <div>
                  <h3 className="text-2xl font-black editorial-text mb-2">{tattooStyles[1].name}</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Explore Blackwork →</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Artists Section: Modern Cards */}
      <section className="py-32 bg-black/[0.02]">
        <div className="container px-4">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black editorial-text mb-6">
              The <span className="text-primary italic">Masters</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-muted-foreground font-bold uppercase tracking-[0.4em] text-[10px] max-w-xl mx-auto">
              A collective of world-class artists redefining modern ink.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] mb-8 bg-muted">
                  <Image
                    src={`https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=600&p=${i}`}
                    alt="Artist portrait"
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] group-hover:scale-110"
                  />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" />
                  <div className="absolute bottom-6 left-6 right-6 p-6 glass rounded-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Senior Artist</p>
                    <h3 className="text-2xl font-black editorial-text text-foreground">Artist {i}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials: Minimal & Modern */}
      <section className="py-32 border-y border-black/5">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <Quote className="h-16 w-16 text-primary/20 mb-12" />
              <h2 className="text-5xl md:text-7xl font-black editorial-text mb-8 leading-[0.9]">
                WHAT OUR <br />
                <span className="text-primary italic">COLLECTORS</span> <br />
                SAY
              </h2>
            </div>
            <div className="space-y-16">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-12 border-l-2 border-primary/20 hover:border-primary transition-colors"
                >
                  <p className="text-xl font-medium italic text-foreground/80 mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-px bg-primary/40" />
                    <p className="text-xs font-black uppercase tracking-widest text-foreground">{t.name}</p>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">• {t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA: Bold & Modern */}
      <section className="py-48 relative bg-background">
        <div className="absolute inset-0 bg-noise opacity-[0.05]" />
        <div className="absolute inset-0 bg-radial-gradient(circle at center, oklch(0.75 0.12 85 / 10%) 0%, transparent 70%)" />
        
        <div className="container px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-6xl md:text-[12rem] font-black editorial-text mb-12 text-foreground leading-[0.8]">
              WRITE YOUR <br />
              <span className="text-primary italic">LEGACY</span>
            </h2>
            <div className="flex flex-col items-center gap-12">
              <p className="max-w-2xl text-xl text-muted-foreground font-medium italic translate-x-4">
                Book a consultation with our masters and bring your vision to life today.
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.3em] px-20 h-24 text-3xl rounded-full group transition-all hover:scale-105 active:scale-95 shadow-[0_30px_100px_rgba(197,160,89,0.3)]">
                <Link href="/booking" className="flex items-center gap-6">
                  Book A Date <ArrowRight className="h-8 w-8 group-hover:translate-x-4 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

// Helper for scroll progress
function useScrollProgress(multiplier: number) {
  const [offset, setOffset] = React.useState(0)
  
  React.useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * multiplier)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [multiplier])
  
  return offset
}

