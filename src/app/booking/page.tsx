"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import { CalendarIcon, Loader2, Send } from "lucide-react"
import { format } from "date-fns"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  artist: z.string().min(1, {
    message: "Please select an artist.",
  }),
  date: z.date({
    message: "A date of appointment is required.",
  }),
  placement: z.string().min(1, {
    message: "Please describe the placement.",
  }),
  size: z.string().min(1, {
    message: "Please indicate the approximate size.",
  }),
  description: z.string().min(10, {
    message: "Please provide a brief description of your idea (min 10 chars).",
  }),
})

export default function BookingPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      artist: "",
      placement: "",
      size: "",
      description: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      console.log(values)
      setIsSubmitting(false)
      toast.success("Booking Request Sent!", {
        description: "We'll review your idea and get back to you within 24-48 hours.",
      })
      form.reset()
    }, 2000)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-background border-b border-primary/10">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-heading mb-4">
              Secure Your <span className="text-primary italic">Session</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium uppercase tracking-[0.2em] text-xs">
              Take the first step toward your next masterpiece. Fill out the form below to initiate your consultation at Bewitch Tattoo.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Form Column */}
            <div className="md:col-span-2">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-card border-primary/20 focus:border-primary uppercase text-xs" />
                          </FormControl>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" {...field} className="bg-card border-primary/20 focus:border-primary uppercase text-xs" />
                          </FormControl>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" {...field} className="bg-card border-primary/20 focus:border-primary uppercase text-xs" />
                          </FormControl>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="artist"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Select Artist</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card border-primary/20 focus:border-primary uppercase text-xs">
                                <SelectValue placeholder="CHOOSE YOUR ARTIST" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-primary/20">
                              <SelectItem value="marcus">MARCUS VANCE (REALISM)</SelectItem>
                              <SelectItem value="elena">ELENA ROSSI (FINE LINE)</SelectItem>
                              <SelectItem value="jax">JAX THATCHER (NEO-TRAD)</SelectItem>
                              <SelectItem value="sarah">SARAH BLAIZE (GEOMETRIC)</SelectItem>
                              <SelectItem value="kaito">KAITO SATO (JAPANESE)</SelectItem>
                              <SelectItem value="any">ANY AVAILABLE ARTIST</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Preferred Date</FormLabel>
                          <Popover>
                            <PopoverTrigger 
                              render={
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal bg-card border-primary/20 uppercase text-xs",
                                    !field.value && "text-muted-foreground"
                                  )}
                                  type="button"
                                />
                              }
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-card border-primary/20" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                                className="bg-card"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="size"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase font-black tracking-widest text-[10px]">Approx. Size</FormLabel>
                          <FormControl>
                            <Input placeholder="E.G. 4X4 INCHES" {...field} className="bg-card border-primary/20 focus:border-primary uppercase text-xs" />
                          </FormControl>
                          <FormMessage className="text-[10px] uppercase font-bold italic" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="placement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase font-black tracking-widest text-[10px]">Placement</FormLabel>
                        <FormControl>
                          <Input placeholder="E.G. FOREARM, SHOULDER, BACK" {...field} className="bg-card border-primary/20 focus:border-primary uppercase text-xs" />
                        </FormControl>
                        <FormDescription className="text-[10px] uppercase italic">Where on your body do you want this tattoo?</FormDescription>
                        <FormMessage className="text-[10px] uppercase font-bold italic" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase font-black tracking-widest text-[10px]">Tattoo Idea Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="DESCRIBE YOUR VISION IN DETAIL..." 
                            className="bg-card border-primary/20 focus:border-primary min-h-[150px] uppercase text-xs"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] uppercase font-bold italic" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" disabled={isSubmitting} className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-lg group">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        Submit Booking Request <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Info Column */}
            <div className="space-y-12">
              <div className="bg-primary/5 border border-primary/20 p-8">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-4 italic">Booking Policy</h3>
                <ul className="space-y-4 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                  <li className="flex gap-2">
                    <span className="text-primary font-black">01.</span>
                    <span>Consultations are required for all custom work.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-black">02.</span>
                    <span>A non-refundable deposit is required to secure your appointment date.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-black">03.</span>
                    <span>Must be 18+ with valid photo ID. No exceptions.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-black">04.</span>
                    <span>24-hour notice required for rescheduling.</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-tighter italic">FAQ</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-2">How much do you charge?</h4>
                    <p className="text-xs text-muted-foreground">Each artist has their own rate (either hourly or per piece). Estimates are provided after a consultation.</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-2">Do you do walk-ins?</h4>
                    <p className="text-xs text-muted-foreground">We are primarily an appointment-based studio, but occasionally have same-day openings. Call the studio to check.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
