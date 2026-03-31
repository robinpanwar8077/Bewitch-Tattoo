"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Plus, X, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const categories = ["All", "Blackwork", "Color", "Minimalist", "Realism", "Sleeve"]

const galleryImages = [
  { id: 1, category: "Blackwork", src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800", title: "Geometric Sleeve" },
  { id: 2, category: "Realism", src: "https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=800", title: "Lion Portrait" },
  { id: 3, category: "Minimalist", src: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800", title: "Fine Line Rose" },
  { id: 4, category: "Blackwork", src: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800", title: "Abstract Flow" },
  { id: 5, category: "Color", src: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800", title: "Traditional Eagle" },
  { id: 6, category: "Sleeve", src: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800", title: "Neo-Traditional Sleeve" },
  { id: 7, category: "Realism", src: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800", title: "Pocket Watch" },
  { id: 8, category: "Minimalist", src: "https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=800", title: "Lunar Phases" },
  { id: 9, category: "Blackwork", src: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800", title: "Mandala Chest" },
]

export default function GalleryPage() {
  const [filter, setFilter] = React.useState("All")
  const [selectedImage, setSelectedImage] = React.useState<typeof galleryImages[0] | null>(null)

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <section className="py-20 bg-background border-b border-primary/10">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-heading mb-4">
              Visual <span className="text-primary italic">Legacy</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium uppercase tracking-[0.2em] text-xs">
              A curated collection of our finest work. Every piece is a unique collaboration between artist and soul.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-40 bg-background/80 backdrop-blur-md py-6 border-b border-border/50">
        <div className="container px-4">
          <Tabs defaultValue="All" onValueChange={setFilter} className="w-full flex justify-center">
            <TabsList className="bg-muted/50 p-1 h-auto flex flex-wrap justify-center gap-2 border border-primary/20">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="px-6 py-2 uppercase font-black text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground italic transition-all duration-300"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mt-12">
        <div className="container px-4">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative cursor-pointer group"
                >
                  <Dialog>
                    <DialogTrigger render={<div className="relative aspect-square overflow-hidden bg-card border border-border/50 shadow-2xl group" />}>
                        <>
                        <Image
                          src={image.src}
                          alt={image.title}
                          fill
                          className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                          <Maximize2 className="h-10 w-10 text-primary mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                          <h3 className="text-xl font-black uppercase tracking-tighter italic">{image.title}</h3>
                          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mt-2">{image.category}</p>
                        </div>
                        </>
                    </DialogTrigger>
                    <DialogContent className="max-w-[90vw] md:max-w-4xl bg-black/90 border-primary/20 p-0 overflow-hidden">
                      <div className="relative aspect-square md:aspect-video w-full">
                        <Image
                          src={image.src}
                          alt={image.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="p-6 bg-background">
                        <DialogTitle className="text-2xl font-black uppercase tracking-tighter italic mb-1">{image.title}</DialogTitle>
                        <DialogDescription className="text-primary font-black uppercase tracking-widest text-[10px]">{image.category}</DialogDescription>
                      </div>
                    </DialogContent>
                  </Dialog>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-24">
              <p className="text-muted-foreground uppercase font-black tracking-widest italic">No pieces found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Infinity CTA */}
      <section className="mt-24 py-16 border-t border-primary/10">
        <div className="container px-4 text-center">
          <p className="text-muted-foreground uppercase font-black tracking-[0.3em] text-[10px] mb-6">See something you like?</p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest px-10 italic">
            <Link href="/booking">Reserve Your Artist</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
