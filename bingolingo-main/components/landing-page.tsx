import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface LandingPageProps {
  onStart: () => void
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center text-sm">T</div>
            TechLingo
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#paths" className="hover:text-foreground transition-colors">Paths</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:flex" onClick={onStart}>Log in</Button>
            <Button onClick={onStart}>Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance max-w-4xl mb-6">
            Master Technology, Faster.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 text-balance">
            TechLingo is the premium platform for software engineers, data scientists, and AI practitioners. Elevate your career with interactive lessons and AI-driven mentorship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="h-12 px-8 text-base" onClick={onStart}>
              Start Learning Now
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base">
              View Curriculums
            </Button>
          </div>
          
          {/* Mock Dashboard Preview */}
          <div className="mt-16 w-full max-w-5xl rounded-xl border bg-card p-2 shadow-2xl overflow-hidden hidden md:block">
            <div className="rounded-lg border bg-background overflow-hidden flex h-[400px]">
              <div className="w-48 border-r bg-muted/30 p-4 flex flex-col gap-2">
                <div className="h-4 w-24 bg-muted rounded mb-6" />
                <div className="h-8 bg-muted rounded" />
                <div className="h-8 bg-muted rounded" />
                <div className="h-8 bg-muted rounded" />
              </div>
              <div className="flex-1 p-8 flex flex-col gap-6">
                <div className="h-8 w-48 bg-muted rounded" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-32 bg-muted/50 rounded-lg border" />
                  <div className="h-32 bg-muted/50 rounded-lg border" />
                  <div className="h-32 bg-muted/50 rounded-lg border" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-muted/30 py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Built for the Modern Engineer</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to go from beginner to senior engineer in one unified platform.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="p-6 bg-background rounded-xl border shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl mb-4">🤖</div>
                <h3 className="font-semibold text-lg mb-2">AI Mentor</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Stuck on a problem? Our AI tutor helps you debug your code and explains complex concepts in real-time.</p>
              </div>
              <div className="p-6 bg-background rounded-xl border shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl mb-4">⚡</div>
                <h3 className="font-semibold text-lg mb-2">Interactive Practice</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">No more passive video watching. Write real code, solve algorithmic puzzles, and get immediate feedback.</p>
              </div>
              <div className="p-6 bg-background rounded-xl border shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl mb-4">🚀</div>
                <h3 className="font-semibold text-lg mb-2">Portfolio Projects</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Build production-ready applications. From neural networks to Web3 dApps, prove your skills with code.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Invest in your career with our flexible plans.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <div className="p-8 rounded-2xl border bg-card flex flex-col">
                <h3 className="text-xl font-bold mb-2">Community</h3>
                <div className="text-3xl font-bold mb-6">$0<span className="text-base font-normal text-muted-foreground">/month</span></div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Access to basic paths</li>
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Community forums</li>
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Standard coding sandbox</li>
                </ul>
                <Button variant="outline" className="w-full" onClick={onStart}>Get Started</Button>
              </div>

              {/* Pro Plan */}
              <div className="p-8 rounded-2xl border-2 border-primary bg-card relative flex flex-col shadow-lg">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <div className="text-3xl font-bold mb-6">$29<span className="text-base font-normal text-muted-foreground">/month</span></div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Everything in Community</li>
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Unlimited AI Mentor chats</li>
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Advanced Portfolio Projects</li>
                  <li className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-4 h-4 text-primary" /> Official Certificates</li>
                </ul>
                <Button className="w-full" onClick={onStart}>Subscribe Now</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/20 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold tracking-tight">
            <div className="w-5 h-5 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs">T</div>
            TechLingo
          </div>
          <p className="text-sm text-muted-foreground">© 2026 TechLingo Inc. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
