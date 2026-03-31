import Link from "next/link"
import { Skull, MoveLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <Skull className="h-24 w-24 text-primary mb-8 animate-pulse" />
      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter font-heading mb-4">
        404 <span className="text-primary italic">Lost</span>
      </h1>
      <p className="text-muted-foreground max-w-md mx-auto text-lg mb-12 uppercase font-bold tracking-widest">
        This path leads to nowhere. Like a tattoo without meaning, it's just empty space.
      </p>
      <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest px-10 h-16 group">
        <Link href="/">
          <MoveLeft className="mr-2 h-5 w-5 group-hover:-translate-x-2 transition-transform" /> 
          Return Home
        </Link>
      </Button>
    </div>
  )
}
