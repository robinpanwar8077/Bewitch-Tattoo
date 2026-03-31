"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Send, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success("Message Received!", {
        description: "The Bewitch Collective will contact you shortly.",
      })
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Header */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1590201111048-2616239f1503?auto=format&fit=crop&q=80&w=2000"
            alt="Ink splash"
            fill
            className="object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter font-heading mb-6">
              MANIFEST <span className="text-primary italic">YOURS</span>
            </h1>
            <p className="text-primary max-w-2xl mx-auto font-black uppercase tracking-[0.5em] text-[10px] md:text-xs">
              REACH THE COLLECTIVE • SHAKARPUR • NEW DELHI
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Contact Info */}
            <div className="space-y-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter font-heading italic">
                    THE <span className="text-primary italic">SANCTUARY</span>
                  </h2>
                  <div className="h-1 w-20 bg-primary" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                  <div className="glass-dark p-8 group hover:border-primary/40 transition-all duration-500">
                    <div className="flex items-center gap-4 text-primary mb-6">
                      <MapPin className="h-6 w-6" />
                      <h3 className="font-black uppercase tracking-widest text-xs italic">Address</h3>
                    </div>
                    <p className="text-muted-foreground text-sm uppercase font-black leading-relaxed tracking-tighter italic">
                      A 117, Vikas Marg, <br />Veer Savarkar Block, <br />Block A, Shakarpur, <br />New Delhi, 110092
                    </p>
                  </div>

                  <div className="glass-dark p-8 group hover:border-primary/40 transition-all duration-500">
                    <div className="flex items-center gap-4 text-primary mb-6">
                      <Clock className="h-6 w-6" />
                      <h3 className="font-black uppercase tracking-widest text-xs italic">Hours</h3>
                    </div>
                    <ul className="text-muted-foreground text-xs uppercase font-black tracking-widest space-y-3">
                      <li className="flex justify-between border-b border-white/5 pb-2"><span>MON-FRI</span> <span className="text-foreground">11AM - 8PM</span></li>
                      <li className="flex justify-between border-b border-white/5 pb-2"><span>SAT</span> <span className="text-foreground">10AM - 9PM</span></li>
                      <li className="flex justify-between"><span>SUN</span> <span className="text-foreground">12PM - 6PM</span></li>
                    </ul>
                  </div>

                  <div className="glass-dark p-8 group hover:border-primary/40 transition-all duration-500">
                    <div className="flex items-center gap-4 text-primary mb-6">
                      <Phone className="h-6 w-6" />
                      <h3 className="font-black uppercase tracking-widest text-xs italic">Call</h3>
                    </div>
                    <p className="text-foreground text-xl font-black uppercase tracking-tighter italic group-hover:text-primary transition-colors">
                      +91 82855 75360
                    </p>
                  </div>

                  <div className="glass-dark p-8 group hover:border-primary/40 transition-all duration-500">
                    <div className="flex items-center gap-4 text-primary mb-6">
                      <Mail className="h-6 w-6" />
                      <h3 className="font-black uppercase tracking-widest text-xs italic">Mail</h3>
                    </div>
                    <p className="text-foreground text-sm font-black uppercase tracking-tight italic group-hover:text-primary transition-colors">
                      hello@bewitchtattoo.com
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  <h3 className="font-black uppercase tracking-[0.4em] text-[10px] text-primary">COMMUNITY LEGACY</h3>
                  <div className="flex gap-8">
                    {[
                      { icon: Instagram, href: "https://www.instagram.com/bewitchtattoo/?hl=en" },
                      { icon: Facebook, href: "#" },
                      { icon: Twitter, href: "#" }
                    ].map((item, i) => (
                      <motion.a
                        key={i}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -5, color: "var(--primary)" }}
                        className="text-muted-foreground transition-all duration-300"
                      >
                        <item.icon className="h-10 w-10" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-12 shadow-[0_0_100px_rgba(255,0,0,0.05)] relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
              
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter font-heading italic mb-12">
                SUMMON <br /><span className="text-primary italic">ARTISTRY</span>
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="uppercase font-black tracking-[0.2em] text-[10px] text-primary pl-1">Identity</label>
                    <Input required placeholder="YOUR NAME" className="glass-dark border-white/5 focus:border-primary/50 uppercase text-[10px] tracking-widest font-black h-14 rounded-none px-6" />
                  </div>
                  <div className="space-y-3">
                    <label className="uppercase font-black tracking-[0.2em] text-[10px] text-primary pl-1">Frequency</label>
                    <Input required type="email" placeholder="YOUR EMAIL" className="glass-dark border-white/5 focus:border-primary/50 uppercase text-[10px] tracking-widest font-black h-14 rounded-none px-6" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="uppercase font-black tracking-[0.2em] text-[10px] text-primary pl-1">Vission</label>
                  <Input required placeholder="SUBJECT" className="glass-dark border-white/5 focus:border-primary/50 uppercase text-[10px] tracking-widest font-black h-14 rounded-none px-6" />
                </div>
                <div className="space-y-3">
                  <label className="uppercase font-black tracking-[0.2em] text-[10px] text-primary pl-1">The Ritual</label>
                  <Textarea required placeholder="DESCRIBE YOUR VISION..." className="glass-dark border-white/5 focus:border-primary/50 uppercase text-[10px] tracking-widest font-black min-h-[180px] rounded-none p-6" />
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full h-20 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-xl rounded-none group shadow-[0_15px_40px_rgba(255,0,0,0.2)] transition-all hover:scale-[1.02] active:scale-[0.98]">
                  {isSubmitting ? (
                    "TRANSMITTING..."
                  ) : (
                    <>
                      INITIATE CONTACT <Send className="ml-3 h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
