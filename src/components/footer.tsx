import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Skull } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="relative border-t border-black/[0.08] bg-card py-32 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          {/* Logo & About */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="bg-primary/10 p-3 rounded-2xl group-hover:bg-primary transition-colors duration-500">
                <Skull className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="text-3xl font-black tracking-tighter uppercase font-heading">
                Bewitch <span className="text-primary italic">Tattoo</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm uppercase font-medium tracking-tight">
              A luxury sanctuary for revolutionary ink. We transform visions into permanent legacies through technical mastery and artistic soul.
            </p>
            <div className="flex space-x-6">
              {[
                { icon: Instagram, href: "https://www.instagram.com/bewitchtattoo/?hl=en" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all duration-500 border border-black/5"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-primary">Discover</h4>
            <ul className="space-y-4">
              {["Artists", "Gallery", "About Us", "Book Now", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(" ", "-")}`} 
                    className="text-muted-foreground hover:text-foreground text-sm uppercase font-black transition-all tracking-widest flex items-center group italic"
                  >
                    <span className="w-0 group-hover:w-4 h-px bg-primary mr-0 group-hover:mr-2 transition-all duration-300" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-primary">Location</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 text-muted-foreground group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium leading-relaxed uppercase tracking-tight">
                  A 117, Vikas Marg, Veer Savarkar Block, <br />Block A, Shakarpur, New Delhi, 110092
                </span>
              </li>
              <li className="flex items-center space-x-4 text-muted-foreground group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-black italic tracking-widest">+91 82855 75360</span>
              </li>
              <li className="flex items-center space-x-4 text-muted-foreground group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-black italic tracking-widest lowercase">hello@bewitchtattoo.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-primary">Sanctuary Hours</h4>
            <ul className="space-y-4 text-sm font-black uppercase tracking-widest italic">
              <li className="flex justify-between items-center text-muted-foreground hover:text-white transition-colors">
                <span>Mon - Fri</span>
                <span className="text-primary">11:00 - 20:00</span>
              </li>
              <li className="flex justify-between items-center text-muted-foreground hover:text-white transition-colors">
                <span>Saturday</span>
                <span className="text-primary">10:00 - 21:00</span>
              </li>
              <li className="flex justify-between items-center text-muted-foreground hover:text-white transition-colors">
                <span>Sunday</span>
                <span className="text-primary">12:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-32 pt-12 border-t border-black/[0.08] flex flex-col md:flex-row justify-between items-center text-[10px] text-muted-foreground/40 tracking-[0.4em] uppercase font-black italic">
          <p>© {currentYear} Bewitch Tattoo Studio. All rights reserved.</p>
          <p className="mt-6 md:mt-0 opacity-100 text-muted-foreground/60">
            Powered by <span className="text-primary">Antigravity Artistry</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

