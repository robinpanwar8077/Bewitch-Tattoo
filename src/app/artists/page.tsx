"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Twitter, ExternalLink, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const artists = [
  {
    id: "marcus-vance",
    name: "Marcus Vance",
    role: "Founder & Master Artist",
    specialty: "Black & Gray Realism",
    bio: "With over 15 years of experience, Marcus specializes in hyper-realistic portraits and intricate black and gray compositions.",
    image: "https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=800",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    role: "Senior Artist",
    specialty: "Fine Line & Minimalist",
    bio: "Elena is known for her delicate touch and precision. She transforms simple concepts into elegant, timeless body art.",
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    id: "jax-thatcher",
    name: "Jax Thatcher",
    role: "Resident Artist",
    specialty: "Neo-Traditional",
    bio: "Jax brings a modern twist to classic tattoo motifs, using bold lines and vibrant, saturated color palettes.",
    image: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    id: "sarah-blaize",
    name: "Sarah Blaize",
    role: "Resident Artist",
    specialty: "Geometric & Dotwork",
    bio: "Specializing in mathematical precision and sacred geometry, Sarah creates complex patterns that flow with the body.",
    image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    id: "kaito-sato",
    name: "Kaito Sato",
    role: "Guest Artist",
    specialty: "Irezumi (Japanese)",
    bio: "Kaito visits from Tokyo twice a year, bringing authentic Japanese tattooing traditions and large-scale storytelling pieces.",
    image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800",
    socials: { instagram: "#", twitter: "#" }
  },
]

export default function ArtistsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-background border-b border-primary/10">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-heading mb-4">
              The <span className="text-primary italic">Collective</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl font-medium uppercase tracking-widest text-sm">
              Our studio is home to some of the industry's most dedicated and innovative artists. 
              Find the perfect match for your next piece.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {artists.map((artist, index) => (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card border-none overflow-hidden group h-full flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    <Image
                      src={artist.image}
                      alt={artist.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                      <h2 className="text-3xl font-black uppercase tracking-tighter italic">{artist.name}</h2>
                      <p className="text-primary text-xs font-black uppercase tracking-[0.2em]">{artist.role}</p>
                    </div>
                  </div>
                  <CardContent className="p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-6">
                        <span className="h-px w-8 bg-primary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{artist.specialty}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                        {artist.bio}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-border pt-6">
                      <div className="flex gap-4">
                        <Link href={artist.socials.instagram} className="text-muted-foreground hover:text-primary transition-colors">
                          <Instagram className="h-5 w-5" />
                        </Link>
                        <Link href={artist.socials.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                          <Twitter className="h-5 w-5" />
                        </Link>
                      </div>
                      <Button asChild variant="link" className="p-0 h-auto text-white hover:text-primary uppercase font-black text-xs tracking-widest italic group/btn">
                        <Link href={`/artists/${artist.id}`} className="flex items-center">
                          Full Portfolio <ChevronRight className="ml-1 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Artist Callout */}
      <section className="py-24 bg-primary/5 border-y border-primary/10">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter font-heading mb-6">
            Interested in a <span className="text-primary italic">Guest Spot?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 italic">
            We're always looking for talented artists to join us for a guest residency. 
            Show us your portfolio and let's create something legendary.
          </p>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10 font-black uppercase tracking-widest px-8">
            <Link href="/contact">Apply Now</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
