"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Instagram, Twitter, ArrowLeft, Star, Clock, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const artists = {
  "marcus-vance": {
    name: "Marcus Vance",
    role: "Founder & Master Artist",
    specialty: "Black & Gray Realism",
    bio: "With over 15 years of experience, Marcus specializes in hyper-realistic portraits and intricate black and gray compositions. His work is known for its depth, contrast, and longevity.",
    image: "https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=800",
    stats: { years: "15+", style: "Realism", rating: "5.0" },
    socials: { instagram: "#", twitter: "#" }
  },
  "elena-rossi": {
    name: "Elena Rossi",
    role: "Senior Artist",
    specialty: "Fine Line & Minimalist",
    bio: "Elena is known for her delicate touch and precision. She transforms simple concepts into elegant, timeless body art. Her clean lines and subtle shading have won her multiple industry awards.",
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800",
    stats: { years: "8", style: "Fine Line", rating: "4.9" },
    socials: { instagram: "#", twitter: "#" }
  },
}

export default function ArtistDetailPage() {
  const params = useParams()
  const id = params.id as string
  const artist = artists[id as keyof typeof artists] || artists["marcus-vance"]

  return (
    <div className="flex flex-col min-h-screen">
      <div className="container px-4 py-12">
        <Link href="/artists" className="mb-8 block">
          <Button variant="ghost" className="hover:text-primary uppercase font-black text-xs tracking-widest pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Collective
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative -rotate-3 hover:rotate-0 transition-transform duration-500"
          >
            <div className="relative aspect-[4/5] overflow-hidden border-4 border-primary/20 shadow-[30px_30px_0_0_rgba(139,0,0,0.15)]">
              <Image
                src={artist.image}
                alt={artist.name}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </motion.div>

          {/* Info Column */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-heading mb-4">
                {artist.name.split(' ')[0]} <span className="text-primary italic">{artist.name.split(' ')[1]}</span>
              </h1>
              <p className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-6">{artist.role}</p>
              
              <div className="flex flex-wrap gap-8 py-8 border-y border-primary/10 mb-10">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Experience</p>
                    <p className="font-black uppercase italic">{artist.stats.years} Years</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Mastery</p>
                    <p className="font-black uppercase italic">{artist.stats.style}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Rating</p>
                    <p className="font-black uppercase italic">{artist.stats.rating}/5.0</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed italic">
                <p>{artist.bio}</p>
                <p>
                  Marcus believes that every tattoo is a journey. He works closely with each client to ensure the placement, 
                  size, and flow of the piece perfectly complements their anatomy and vision.
                </p>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row gap-6">
                <Link href="/booking">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest px-10 h-16 text-lg italic">
                    Book with {artist.name.split(' ')[0]}
                  </Button>
                </Link>
                <div className="flex items-center gap-6">
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Instagram className="h-8 w-8" />
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="h-8 w-8" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Mini Portfolio */}
            <div className="grid grid-cols-3 gap-4 pt-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square relative overflow-hidden bg-card border border-primary/20 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                   <Image
                    src={`https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=400&p=${i}`}
                    alt="Work example"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
